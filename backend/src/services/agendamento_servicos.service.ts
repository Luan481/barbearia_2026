import { agendamentoServicoRepository } from "../repositories/agendamento_servicos.repository"
import { AgendamentoServico, CriarAgendamentoServico } from "../types/agendamento_servicos"

class AgendamentoServicoService {
    async getAll(): Promise<AgendamentoServico[]> {
        return agendamentoServicoRepository.getAll()
    }

    async getById(id: string): Promise<AgendamentoServico> {
        const item = await agendamentoServicoRepository.getById(id)
        if (!item) {
            throw new Error("Item de agendamento não encontrado")
        }
        return item
    }

    async create(dados: CriarAgendamentoServico): Promise<AgendamentoServico> {
        return agendamentoServicoRepository.create(dados)
    }

    async update(id: string, dados: Partial<CriarAgendamentoServico>): Promise<AgendamentoServico> {
        const item = await agendamentoServicoRepository.update(id, dados)
        if (!item) {
            throw new Error("Item de agendamento não encontrado")
        }
        return item
    }

    async delete(id: string): Promise<AgendamentoServico> {
        const item = await agendamentoServicoRepository.delete(id)
        if (!item) {
            throw new Error("Item de agendamento não encontrado")
        }
        return item
    }
}

export const agendamentoServicoService = new AgendamentoServicoService()
