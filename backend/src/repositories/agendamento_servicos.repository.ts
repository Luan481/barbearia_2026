import { banco } from "../database/connection"
import { AgendamentoServico, CriarAgendamentoServico } from "../types/agendamento_servicos"

class AgendamentoServicosRepository {
    async getAll(): Promise<AgendamentoServico[]> {
        return banco<AgendamentoServico>("agendamento_servicos").select("*")
    }

    async getById(id: string): Promise<AgendamentoServico | undefined> {
        const [item] = await banco<AgendamentoServico>("agendamento_servicos").where({ id }).select("*")
        return item
    }

    async create(dados: CriarAgendamentoServico): Promise<AgendamentoServico> {
        const [itemCriado] = await banco<AgendamentoServico>("agendamento_servicos")
            .insert({
                agendamento_id: dados.agendamento_id,
                servico_id: dados.servico_id,
                preco: dados.preco,
            })
            .returning("*")

        if (!itemCriado) {
            throw new Error("O banco não retornou o item de agendamento cadastrado")
        }
        return itemCriado
    }

    async update(id: string, dados: Partial<CriarAgendamentoServico>): Promise<AgendamentoServico | undefined> {
        const [itemAtualizado] = await banco<AgendamentoServico>("agendamento_servicos").where({ id }).update(dados).returning("*")
        return itemAtualizado
    }

    async delete(id: string): Promise<AgendamentoServico | undefined> {
        const [itemDeletado] = await banco<AgendamentoServico>("agendamento_servicos").where({ id }).delete().returning("*")
        return itemDeletado
    }
}

export const agendamentoServicoRepository = new AgendamentoServicosRepository()
