import { banco } from "../database/connection"
import { Horario, CriarHorario, AtualizarHorario } from "../types/horarios"

class HorariosRepository {
    async getAll(): Promise<Horario[]> {
        return banco<Horario>("horarios").select("*")
    }

    async getById(id: string): Promise<Horario | undefined> {
        const [horario] = await banco<Horario>("horarios").where({ id }).select("*")
        return horario
    }

    async create(dados: CriarHorario): Promise<Horario> {
        const [horarioCriado] = await banco<Horario>("horarios")
            .insert({
                barbeiro_id: dados.barbeiro_id,
                data: dados.data,
                hora: dados.hora,
                disponivel: dados.disponivel ?? true,
            })
            .returning("*")

        if (!horarioCriado) {
            throw new Error("O banco não retornou o horário cadastrado")
        }
        return horarioCriado
    }

    async update(id: string, dados: AtualizarHorario): Promise<Horario | undefined> {
        const [horarioAtualizado] = await banco<Horario>("horarios").where({ id }).update(dados).returning("*")
        return horarioAtualizado
    }

    async delete(id: string): Promise<Horario | undefined> {
        const [horarioDeletado] = await banco<Horario>("horarios").where({ id }).delete().returning("*")
        return horarioDeletado
    }
}

export const horarioRepository = new HorariosRepository()
