import { Request, Response } from "express"
import { agendamentoService } from "../services/agendamentos.service"
import { Agendamento, CriarAgendamento, AtualizarAgendamento } from "../types/agendamentos"

class AgendamentosController {
    async getAll(req: Request, res: Response<Agendamento[] | { error: string }>): Promise<Response> {
        try {
            const agendamentos = await agendamentoService.getAll()
            return res.status(200).json(agendamentos)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar agendamentos" })
        }
    }

    async create(req: Request<{}, {}, CriarAgendamento>, res: Response<Agendamento | { error: string }>): Promise<Response> {
        try {
            const agendamento = await agendamentoService.create(req.body)
            return res.status(201).json(agendamento)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar agendamento" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<Agendamento | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const agendamento = await agendamentoService.getById(id)
            if (!agendamento) {
                return res.status(404).json({ error: "Agendamento não encontrado" })
            }
            return res.status(200).json(agendamento)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Agendamento não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, AtualizarAgendamento>, res: Response<Agendamento | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const agendamento = await agendamentoService.update(id, req.body)
            if (!agendamento) {
                return res.status(404).json({ error: "Agendamento não encontrado" })
            }
            return res.status(200).json(agendamento)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar agendamento" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<Agendamento | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const agendamento = await agendamentoService.delete(id)
            if (!agendamento) {
                return res.status(404).json({ error: "Agendamento não encontrado" })
            }
            return res.status(200).json(agendamento)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar agendamento" })
        }
    }
}

export const agendamentoController = new AgendamentosController()
