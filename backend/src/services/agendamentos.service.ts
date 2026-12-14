import type { Knex } from "knex"
import { agendamentoRepository } from "../repositories/agendamentos.repository"
import {
    Agendamento,
    AtualizarAgendamento,
    ConcluirAgendamento,
    CriarAgendamento,
    IntervaloOcupado,
} from "../types/agendamentos"

// Grade de horários: de 30 em 30 minutos, das 09:00 às 19:30.
// Mantenha em sincronia com HORARIOS_PADRAO no frontend (utils/formatadores.ts).
const INTERVALO_HORARIOS_MIN = 30
const PRIMEIRO_HORARIO_MIN = 9 * 60
const ULTIMO_HORARIO_MIN = 19 * 60 + 30

// Duração usada quando não há serviços (ex.: horário bloqueado manualmente),
// igual ao intervalo da grade.
const DURACAO_PADRAO_MIN = INTERVALO_HORARIOS_MIN

function horarioNaGrade(hora: string): boolean {
    if (!/^\d{2}:\d{2}/.test(hora)) return false
    const minutos = paraMinutos(hora)
    return (
        minutos >= PRIMEIRO_HORARIO_MIN &&
        minutos <= ULTIMO_HORARIO_MIN &&
        (minutos - PRIMEIRO_HORARIO_MIN) % INTERVALO_HORARIOS_MIN === 0
    )
}

function criarErro(nome: string, mensagem: string): Error {
    const err = new Error(mensagem)
    err.name = nome
    return err
}

function paraMinutos(hora: string): number {
    const [h, m] = hora.slice(0, 5).split(":").map(Number)
    return (h ?? 0) * 60 + (m ?? 0)
}

function paraHora(minutos: number): string {
    const h = Math.floor(minutos / 60)
    const m = minutos % 60
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
}

function isPastDateTime(data: string, hora: string): boolean {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, "0")
    const day = String(now.getDate()).padStart(2, "0")
    const today = `${year}-${month}-${day}`
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
    const normalizedHora = hora.slice(0, 5)

    if (data < today) return true
    if (data > today) return false
    return normalizedHora <= currentTime
}

class AgendamentoService {
    async getAll(clienteId?: string): Promise<Agendamento[]> {
        return agendamentoRepository.getAll(clienteId)
    }

    /** Intervalos [inicio, fim) já ocupados na agenda do barbeiro no dia. */
    async getOccupiedIntervals(
        barbeiroId: string,
        data: string,
        trx?: Knex.Transaction
    ): Promise<IntervaloOcupado[]> {
        // Dentro de uma transação as consultas precisam ser sequenciais (mesma conexão)
        const agendados = await agendamentoRepository.getAgendamentosDoDia(barbeiroId, data, trx)
        const bloqueados = await agendamentoRepository.getHorariosBloqueados(barbeiroId, data, trx)

        const intervalos = [
            ...agendados.map((ag) => ({
                inicio: paraMinutos(ag.hora),
                fim: paraMinutos(ag.hora) + (ag.duracao > 0 ? ag.duracao : DURACAO_PADRAO_MIN),
            })),
            ...bloqueados.map((hora) => ({
                inicio: paraMinutos(hora),
                fim: paraMinutos(hora) + DURACAO_PADRAO_MIN,
            })),
        ].sort((a, b) => a.inicio - b.inicio)

        return intervalos.map((intervalo) => ({
            inicio: paraHora(intervalo.inicio),
            fim: paraHora(intervalo.fim),
        }))
    }

    async getById(id: string): Promise<Agendamento> {
        const agendamento = await agendamentoRepository.getById(id)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
    }

    async create(dados: CriarAgendamento): Promise<Agendamento> {
        if (!horarioNaGrade(dados.hora)) {
            throw criarErro(
                "ValidationError",
                "Horário inválido. Escolha um horário entre 09:00 e 19:30, de 30 em 30 minutos."
            )
        }

        if (isPastDateTime(dados.data, dados.hora)) {
            throw criarErro("ValidationError", "Só é possível agendar para horários posteriores ao atual.")
        }

        const servicoIds = Array.from(new Set(dados.servico_ids ?? []))
        if (servicoIds.length === 0) {
            throw criarErro("ValidationError", "Selecione pelo menos um serviço.")
        }

        const servicos = await agendamentoRepository.getServicosAtivos(servicoIds)
        if (servicos.length !== servicoIds.length) {
            throw criarErro("ValidationError", "Um ou mais serviços selecionados não estão disponíveis.")
        }

        // Verifica se [inicio, fim) do novo agendamento sobrepõe algum horário ocupado
        const duracao = servicos.reduce((soma, servico) => soma + Number(servico.duracao), 0)
        const inicio = paraMinutos(dados.hora)
        const fim = inicio + (duracao > 0 ? duracao : DURACAO_PADRAO_MIN)

        // A checagem roda dentro da transação, depois da trava da agenda do barbeiro,
        // para que dois pedidos simultâneos não consigam o mesmo horário.
        return agendamentoRepository.create({ ...dados, servico_ids: servicoIds }, async (trx) => {
            const ocupados = await this.getOccupiedIntervals(dados.barbeiro_id, dados.data, trx)
            const conflito = ocupados.some(
                (intervalo) => inicio < paraMinutos(intervalo.fim) && paraMinutos(intervalo.inicio) < fim
            )
            if (conflito) {
                throw criarErro(
                    "ConflictError",
                    "O barbeiro já tem atendimento nesse período. Escolha outro horário."
                )
            }
        })
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<Agendamento> {
        if (dados.status?.toUpperCase() === "CANCELADO") {
            const existente = await this.getById(id)
            if (existente.status.toUpperCase() !== "AGENDADO") {
                throw criarErro("ValidationError", "Só é possível cancelar agendamentos em aberto.")
            }
        }

        const agendamento = await agendamentoRepository.update(id, dados)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
    }

    async conclude(id: string, dados: ConcluirAgendamento): Promise<Agendamento> {
        return agendamentoRepository.conclude(id, dados)
    }

    async delete(id: string): Promise<Agendamento> {
        const agendamento = await agendamentoRepository.delete(id)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
    }
}

export const agendamentoService = new AgendamentoService()
