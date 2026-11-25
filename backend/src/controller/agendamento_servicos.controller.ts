import { Request, Response } from "express"
import { agendamentoServicoService } from "../services/agendamento_servicos.service"
import { AgendamentoServico, CriarAgendamentoServico } from "../types/agendamento_servicos"

class AgendamentoServicosController {
    async getAll(req: Request, res: Response<AgendamentoServico[] | { error: string }>): Promise<Response> {
        try {
            const itens = await agendamentoServicoService.getAll()
            return res.status(200).json(itens)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar itens de agendamento" })
        }
    }

    async create(req: Request<{}, {}, CriarAgendamentoServico>, res: Response<AgendamentoServico | { error: string }>): Promise<Response> {
        try {
            const item = await agendamentoServicoService.create(req.body)
            return res.status(201).json(item)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar item de agendamento" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<AgendamentoServico | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const item = await agendamentoServicoService.getById(id)
            if (!item) {
                return res.status(404).json({ error: "Item de agendamento não encontrado" })
            }
            return res.status(200).json(item)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Item de agendamento não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, Partial<CriarAgendamentoServico>>, res: Response<AgendamentoServico | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const item = await agendamentoServicoService.update(id, req.body)
            if (!item) {
                return res.status(404).json({ error: "Item de agendamento não encontrado" })
            }
            return res.status(200).json(item)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar item de agendamento" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<AgendamentoServico | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const item = await agendamentoServicoService.delete(id)
            if (!item) {
                return res.status(404).json({ error: "Item de agendamento não encontrado" })
            }
            return res.status(200).json(item)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar item de agendamento" })
        }
    }
}

export const agendamentoServicoController = new AgendamentoServicosController()
