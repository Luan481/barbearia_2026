import { Request, Response } from "express"
import { vendaItemService } from "../services/venda_itens.service"
import { VendaItem, CriarVendaItem } from "../types/venda_itens"

class VendaItensController {
    async getAll(req: Request, res: Response<VendaItem[] | { error: string }>): Promise<Response> {
        try {
            const itens = await vendaItemService.getAll()
            return res.status(200).json(itens)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar itens de venda" })
        }
    }

    async create(req: Request<{}, {}, CriarVendaItem>, res: Response<VendaItem | { error: string }>): Promise<Response> {
        try {
            const item = await vendaItemService.create(req.body)
            return res.status(201).json(item)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar item de venda" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<VendaItem | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const item = await vendaItemService.getById(id)
            if (!item) {
                return res.status(404).json({ error: "Item de venda não encontrado" })
            }
            return res.status(200).json(item)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Item de venda não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, Partial<CriarVendaItem>>, res: Response<VendaItem | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const item = await vendaItemService.update(id, req.body)
            if (!item) {
                return res.status(404).json({ error: "Item de venda não encontrado" })
            }
            return res.status(200).json(item)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar item de venda" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<VendaItem | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const item = await vendaItemService.delete(id)
            if (!item) {
                return res.status(404).json({ error: "Item de venda não encontrado" })
            }
            return res.status(200).json(item)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar item de venda" })
        }
    }
}

export const vendaItemController = new VendaItensController()
