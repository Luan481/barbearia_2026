import { Request, Response } from "express"
import { assinaturaService } from "../services/assinaturas.service"
import { Assinatura, CriarAssinatura, AtualizarAssinatura } from "../types/assinaturas"

class AssinaturasController {
    async getAll(req: Request, res: Response<Assinatura[] | { error: string }>): Promise<Response> {
        try {
            const assinaturas = await assinaturaService.getAll()
            return res.status(200).json(assinaturas)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar assinaturas" })
        }
    }

    async create(req: Request<{}, {}, CriarAssinatura>, res: Response<Assinatura | { error: string }>): Promise<Response> {
        try {
            const assinatura = await assinaturaService.create(req.body)
            return res.status(201).json(assinatura)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar assinatura" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<Assinatura | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const assinatura = await assinaturaService.getById(id)
            if (!assinatura) {
                return res.status(404).json({ error: "Assinatura não encontrada" })
            }
            return res.status(200).json(assinatura)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Assinatura não encontrada" })
        }
    }

    async update(req: Request<{ id: string }, {}, AtualizarAssinatura>, res: Response<Assinatura | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const assinatura = await assinaturaService.update(id, req.body)
            if (!assinatura) {
                return res.status(404).json({ error: "Assinatura não encontrada" })
            }
            return res.status(200).json(assinatura)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar assinatura" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<Assinatura | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const assinatura = await assinaturaService.delete(id)
            if (!assinatura) {
                return res.status(404).json({ error: "Assinatura não encontrada" })
            }
            return res.status(200).json(assinatura)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar assinatura" })
        }
    }
}

export const assinaturaController = new AssinaturasController()
