import { banco } from "../database/connection"
import { Horario, CriarHorario, AtualizarHorario } from "../types/horarios"

class HorariosRepository {
    async getAll(): Promise<Horario[]> {
        return banco<Horario>("horarios").select("*")
    }

    async getById(id: string): Promise<Horario | undefined> {
        return banco<Horario>("horarios").where({ id }).first()
    }

    async create(dados: CriarHorario): Promise<Horario> {
        const [criado] = await banco<Horario>("horarios")
            .insert({
                barbeiro_id: dados.barbeiro_id,
                data: dados.data,
                hora: dados.hora,
                disponivel: dados.disponivel ?? true,
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: AtualizarHorario): Promise<Horario | undefined> {
        const [atualizado] = await banco<Horario>("horarios").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<Horario | undefined> {
        const [deletado] = await banco<Horario>("horarios").where({ id }).delete().returning("*")
        return deletado
    }
}

export const horarioRepository = new HorariosRepository()
