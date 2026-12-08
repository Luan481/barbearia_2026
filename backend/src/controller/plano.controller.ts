import { Request, Response } from "express"
import { planoService } from "../services/plano.service"
import { Plano, CriarPlano } from "../types/planos"

class PlanoController {
    async getAll(req: Request, res: Response<Plano[] | { error: string }>): Promise<Response> {
        try {
            const planos = await planoService.getAll()
            return res.status(200).json(planos)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar planos" })
        }
    }

    async create(req: Request<{}, {}, CriarPlano>, res: Response<Plano | { error: string }>): Promise<Response> {
        try {
            const plano = await planoService.create(req.body)
            return res.status(201).json(plano)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar plano" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<Plano | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const plano = await planoService.getById(id)
            if (!plano) {
                return res.status(404).json({ error: "Plano não encontrado" })
            }
            return res.status(200).json(plano)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Plano não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, Partial<CriarPlano>>, res: Response<Plano | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const plano = await planoService.update(id, req.body)
            if (!plano) {
                return res.status(404).json({ error: "Plano não encontrado" })
            }
            return res.status(200).json(plano)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar plano" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<Plano | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const plano = await planoService.delete(id)
            if (!plano) {
                return res.status(404).json({ error: "Plano não encontrado" })
            }
            return res.status(200).json(plano)
        } catch (error: any) {
            console.error(error)
            if (error?.code === "23503") {
                return res.status(409).json({ error: "Este plano possui assinaturas vinculadas. Inative-o em vez de excluir." })
            }
            return res.status(500).json({ error: "Erro ao deletar plano" })
        }
    }

    async ativar(req: Request<{ id: string }>, res: Response<Plano | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const plano = await planoService.ativar(id)
            if (!plano) {
                return res.status(404).json({ error: "Plano não encontrado" })
            }
            return res.status(200).json(plano)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao ativar plano" })
        }
    }

    async inativar(req: Request<{ id: string }>, res: Response<Plano | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const plano = await planoService.inativar(id)
            if (!plano) {
                return res.status(404).json({ error: "Plano não encontrado" })
            }
            return res.status(200).json(plano)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao inativar plano" })
        }
    }
}

export const planoController = new PlanoController()
