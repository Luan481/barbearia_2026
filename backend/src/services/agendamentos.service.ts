import { agendamentoRepository } from "../repositories/agendamentos.repository"
import {
    Agendamento,
    AtualizarAgendamento,
    ConcluirAgendamento,
    CriarAgendamento,
} from "../types/agendamentos"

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

    async getOccupiedTimes(barbeiroId: string, data: string): Promise<string[]> {
        return agendamentoRepository.getOccupiedTimes(barbeiroId, data)
    }

    async getById(id: string): Promise<Agendamento> {
        const agendamento = await agendamentoRepository.getById(id)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
    }

    async create(dados: CriarAgendamento): Promise<Agendamento> {
        if (isPastDateTime(dados.data, dados.hora)) {
            const err = new Error("Só é possível agendar para horários posteriores ao atual.")
            err.name = "ValidationError"
            throw err
        }

        const conflito = await agendamentoRepository.hasConflict(
            dados.barbeiro_id,
            dados.data,
            dados.hora
        )
        if (conflito) {
            const err = new Error("Este horário já está ocupado para o barbeiro selecionado.")
            err.name = "ConflictError"
            throw err
        }

        return agendamentoRepository.create(dados)
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<Agendamento> {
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
