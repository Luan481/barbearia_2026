import { banco } from "../database/connection"
import { Agendamento, CriarAgendamento, AtualizarAgendamento } from "../types/agendamentos"

class AgendamentoRepository {
    async getAll(): Promise<Agendamento[]> {
        return banco<Agendamento>("agendamentos").select("*")
    }

    async getById(id: string): Promise<Agendamento | undefined> {
        const [agendamento] = await banco<Agendamento>("agendamentos").where({ id }).select("*")
        return agendamento
    }

    async create(dados: CriarAgendamento): Promise<Agendamento> {
        const [agendamentoCriado] = await banco<Agendamento>("agendamentos")
            .insert({
                cliente_id: dados.cliente_id,
                barbeiro_id: dados.barbeiro_id,
                data: dados.data,
                hora: dados.hora,
                status: dados.status ?? "AGENDADO",
                valor: dados.valor ?? 0,
            })
            .returning("*")

        if (!agendamentoCriado) {
            throw new Error("O banco não retornou o agendamento cadastrado")
        }
        return agendamentoCriado
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<Agendamento | undefined> {
        const [agendamentoAtualizado] = await banco<Agendamento>("agendamentos").where({ id }).update(dados).returning("*")
        return agendamentoAtualizado
    }

    async delete(id: string): Promise<Agendamento | undefined> {
        const [agendamentoDeletado] = await banco<Agendamento>("agendamentos").where({ id }).delete().returning("*")
        return agendamentoDeletado
    }
}

export const agendamentoRepository = new AgendamentoRepository()
