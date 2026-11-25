import { horarioRepository } from "../repositories/horarios.repository"
import { Horario, CriarHorario, AtualizarHorario } from "../types/horarios"

class HorarioService {
    async getAll(): Promise<Horario[]> {
        return horarioRepository.getAll()
    }

    async getById(id: string): Promise<Horario> {
        const horario = await horarioRepository.getById(id)
        if (!horario) {
            throw new Error("Horário não encontrado")
        }
        return horario
    }

    async create(dados: CriarHorario): Promise<Horario> {
        return horarioRepository.create(dados)
    }

    async update(id: string, dados: AtualizarHorario): Promise<Horario> {
        const horario = await horarioRepository.update(id, dados)
        if (!horario) {
            throw new Error("Horário não encontrado")
        }
        return horario
    }

    async delete(id: string): Promise<Horario> {
        const horario = await horarioRepository.delete(id)
        if (!horario) {
            throw new Error("Horário não encontrado")
        }
        return horario
    }
}

export const horarioService = new HorarioService()
