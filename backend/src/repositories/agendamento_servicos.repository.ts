import { banco } from "../database/connection"
import { AgendamentoServico, CriarAgendamentoServico } from "../types/agendamento_servicos"

class AgendamentoServicosRepository {
    async getAll(): Promise<AgendamentoServico[]> {
        return banco<AgendamentoServico>("agendamento_servicos").select("*")
    }

    async getById(id: string): Promise<AgendamentoServico | undefined> {
        return banco<AgendamentoServico>("agendamento_servicos").where({ id }).first()
    }

    async create(dados: CriarAgendamentoServico): Promise<AgendamentoServico> {
        const [criado] = await banco<AgendamentoServico>("agendamento_servicos")
            .insert({
                agendamento_id: dados.agendamento_id,
                servico_id: dados.servico_id,
                preco: dados.preco,
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: Partial<CriarAgendamentoServico>): Promise<AgendamentoServico | undefined> {
        const [atualizado] = await banco<AgendamentoServico>("agendamento_servicos").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<AgendamentoServico | undefined> {
        const [deletado] = await banco<AgendamentoServico>("agendamento_servicos").where({ id }).delete().returning("*")
        return deletado
    }
}

export const agendamentoServicoRepository = new AgendamentoServicosRepository()
