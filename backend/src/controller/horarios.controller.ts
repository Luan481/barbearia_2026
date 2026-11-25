import { Request, Response } from "express"
import { horarioService } from "../services/horarios.service"
import { Horario, CriarHorario, AtualizarHorario } from "../types/horarios"

class HorariosController {
    async getAll(req: Request, res: Response<Horario[] | { error: string }>): Promise<Response> {
        try {
            const horarios = await horarioService.getAll()
            return res.status(200).json(horarios)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar horários" })
        }
    }

    async create(req: Request<{}, {}, CriarHorario>, res: Response<Horario | { error: string }>): Promise<Response> {
        try {
            const horario = await horarioService.create(req.body)
            return res.status(201).json(horario)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar horário" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<Horario | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const horario = await horarioService.getById(id)
            if (!horario) {
                return res.status(404).json({ error: "Horário não encontrado" })
            }
            return res.status(200).json(horario)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Horário não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, AtualizarHorario>, res: Response<Horario | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const horario = await horarioService.update(id, req.body)
            if (!horario) {
                return res.status(404).json({ error: "Horário não encontrado" })
            }
            return res.status(200).json(horario)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar horário" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<Horario | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const horario = await horarioService.delete(id)
            if (!horario) {
                return res.status(404).json({ error: "Horário não encontrado" })
            }
            return res.status(200).json(horario)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar horário" })
        }
    }
}

export const horarioController = new HorariosController()
