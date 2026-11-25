import { agendamentoRepository } from "../repositories/agendamentos.repository"
import { Agendamento, CriarAgendamento, AtualizarAgendamento } from "../types/agendamentos"

class AgendamentoService {
    async getAll(): Promise<Agendamento[]> {
        return agendamentoRepository.getAll()
    }

    async getById(id: string): Promise<Agendamento> {
        const agendamento = await agendamentoRepository.getById(id)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
    }

    async create(dados: CriarAgendamento): Promise<Agendamento> {
        return agendamentoRepository.create(dados)
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<Agendamento> {
        const agendamento = await agendamentoRepository.update(id, dados)
        if (!agendamento) {
            throw new Error("Agendamento não encontrado")
        }
        return agendamento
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
