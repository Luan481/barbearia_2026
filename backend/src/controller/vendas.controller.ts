import { Request, Response } from "express"
import { vendaService } from "../services/vendas.service"
import { Venda, CriarVenda, AtualizarVenda } from "../types/vendas"

class VendasController {
    async getAll(req: Request, res: Response<Venda[] | { error: string }>): Promise<Response> {
        try {
            const vendas = await vendaService.getAll()
            return res.status(200).json(vendas)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar vendas" })
        }
    }

    async create(req: Request<{}, {}, CriarVenda>, res: Response<Venda | { error: string }>): Promise<Response> {
        try {
            const venda = await vendaService.create(req.body)
            return res.status(201).json(venda)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar venda" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<Venda | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const venda = await vendaService.getById(id)
            if (!venda) {
                return res.status(404).json({ error: "Venda não encontrada" })
            }
            return res.status(200).json(venda)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Venda não encontrada" })
        }
    }

    async update(req: Request<{ id: string }, {}, AtualizarVenda>, res: Response<Venda | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const venda = await vendaService.update(id, req.body)
            if (!venda) {
                return res.status(404).json({ error: "Venda não encontrada" })
            }
            return res.status(200).json(venda)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar venda" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<Venda | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const venda = await vendaService.delete(id)
            if (!venda) {
                return res.status(404).json({ error: "Venda não encontrada" })
            }
            return res.status(200).json(venda)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar venda" })
        }
    }
}

export const vendaController = new VendasController()
