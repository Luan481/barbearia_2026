import type { Knex } from "knex"
import { agendamentoRepository } from "../repositories/agendamentos.repository"
import {
    Agendamento,
    AtualizarAgendamento,
    ConcluirAgendamento,
    CriarAgendamento,
    IntervaloOcupado,
} from "../types/agendamentos"
import { criarErro } from "../utils/erros"

const INTERVALO_MIN = 30
const PRIMEIRO_HORARIO_MIN = 9 * 60
const ULTIMO_HORARIO_MIN = 19 * 60 + 30

function paraMinutos(hora: string): number {
    const [h = 0, m = 0] = hora.slice(0, 5).split(":").map(Number)
    return h * 60 + m
}

function paraHora(minutos: number): string {
    const h = String(Math.floor(minutos / 60)).padStart(2, "0")
    const m = String(minutos % 60).padStart(2, "0")
    return `${h}:${m}`
}

function criarIntervalo(hora: string, duracao = 0): IntervaloOcupado {
    const inicio = paraMinutos(hora)
    return { inicio: paraHora(inicio), fim: paraHora(inicio + (duracao > 0 ? duracao : INTERVALO_MIN)) }
}

function horarioNaGrade(hora: string): boolean {
    const minutos = paraMinutos(hora)
    return (
        /^\d{2}:\d{2}/.test(hora) &&
        minutos >= PRIMEIRO_HORARIO_MIN &&
        minutos <= ULTIMO_HORARIO_MIN &&
        minutos % INTERVALO_MIN === 0
    )
}

function horarioNoFuturo(data: string, hora: string): boolean {
    return new Date(`${data}T${hora.slice(0, 5)}`) > new Date()
}

function garantirEncontrado(agendamento: Agendamento | undefined): Agendamento {
    if (!agendamento) throw new Error("Agendamento não encontrado")
    return agendamento
}

class AgendamentoService {
    async getAll(clienteId?: string): Promise<Agendamento[]> {
        return agendamentoRepository.getAll(clienteId)
    }

    async getOccupiedIntervals(
        barbeiroId: string,
        data: string,
        trx?: Knex.Transaction
    ): Promise<IntervaloOcupado[]> {
        const agendados = await agendamentoRepository.getAgendamentosDoDia(barbeiroId, data, trx)
        const bloqueados = await agendamentoRepository.getHorariosBloqueados(barbeiroId, data, trx)

        return [
            ...agendados.map(({ hora, duracao }) => criarIntervalo(hora, duracao)),
            ...bloqueados.map((hora) => criarIntervalo(hora)),
        ].sort((a, b) => a.inicio.localeCompare(b.inicio))
    }

    async getById(id: string): Promise<Agendamento> {
        return garantirEncontrado(await agendamentoRepository.getById(id))
    }

    async create(dados: CriarAgendamento): Promise<Agendamento> {
        if (!horarioNaGrade(dados.hora)) {
            throw criarErro(
                "ValidationError",
                "Horário inválido. Escolha um horário entre 09:00 e 19:30, de 30 em 30 minutos."
            )
        }
        if (!horarioNoFuturo(dados.data, dados.hora)) {
            throw criarErro("ValidationError", "Só é possível agendar para horários posteriores ao atual.")
        }

        const servicoIds = [...new Set(dados.servico_ids)]
        if (servicoIds.length === 0) {
            throw criarErro("ValidationError", "Selecione pelo menos um serviço.")
        }

        const servicos = await agendamentoRepository.getServicosAtivos(servicoIds)
        if (servicos.length !== servicoIds.length) {
            throw criarErro("ValidationError", "Um ou mais serviços selecionados não estão disponíveis.")
        }

        const duracao = servicos.reduce((soma, servico) => soma + Number(servico.duracao), 0)
        const novo = criarIntervalo(dados.hora, duracao)

        const id = await agendamentoRepository.create(dados, servicos, async (trx) => {
            const ocupados = await this.getOccupiedIntervals(dados.barbeiro_id, dados.data, trx)
            if (ocupados.some((ocupado) => novo.inicio < ocupado.fim && ocupado.inicio < novo.fim)) {
                throw criarErro(
                    "ConflictError",
                    "O barbeiro já tem atendimento nesse período. Escolha outro horário."
                )
            }
        })
        return this.getById(id)
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<Agendamento> {
        if (dados.status?.toUpperCase() === "CANCELADO") {
            const { status } = await this.getById(id)
            if (status.toUpperCase() !== "AGENDADO") {
                throw criarErro("ValidationError", "Só é possível cancelar agendamentos em aberto.")
            }
        }
        return garantirEncontrado(await agendamentoRepository.update(id, dados))
    }

    async conclude(id: string, dados: ConcluirAgendamento): Promise<Agendamento> {
        const quantidades = new Map<string, number>()
        for (const { produto_id, quantidade } of dados.produtos ?? []) {
            if (!produto_id || !Number.isInteger(quantidade) || quantidade <= 0) {
                throw criarErro("ValidationError", "Quantidade inválida para produto.")
            }
            quantidades.set(produto_id, (quantidades.get(produto_id) ?? 0) + quantidade)
        }

        await agendamentoRepository.conclude(id, quantidades, dados.forma_pagamento)
        return this.getById(id)
    }

    async delete(id: string): Promise<Agendamento> {
        return garantirEncontrado(await agendamentoRepository.delete(id))
    }
}

export const agendamentoService = new AgendamentoService()
