import { Request, Response } from "express"
import { servicoService } from "../services/servicos.service"
import { Servico, CriarServico } from "../types/servicos"

class ServicosController {
    async getAll(req: Request, res: Response<Servico[] | { error: string }>): Promise<Response> {
        try {
            const registros = await servicoService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar serviços" })
        }
    }

    async create(req: Request<{}, {}, CriarServico>, res: Response<Servico | { error: string }>): Promise<Response> {
        try {
            const registro = await servicoService.create(req.body)
            return res.status(201).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar serviço" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<Servico | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const registro = await servicoService.getById(id)
            if (!registro) {
                return res.status(404).json({ error: "Serviço não encontrado" })
            }
            return res.status(200).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Serviço não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, Partial<CriarServico>>, res: Response<Servico | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const registro = await servicoService.update(id, req.body)
            if (!registro) {
                return res.status(404).json({ error: "Serviço não encontrado" })
            }
            return res.status(200).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar serviço" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<Servico | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const registro = await servicoService.delete(id)
            if (!registro) {
                return res.status(404).json({ error: "Serviço não encontrado" })
            }
            return res.status(200).json(registro)
        } catch (error: any) {
            console.error(error)
            if (error?.code === "23503") {
                return res.status(409).json({ error: "Este serviço já está vinculado a agendamentos. Inative-o em vez de excluir." })
            }
            return res.status(500).json({ error: "Erro ao deletar serviço" })
        }
    }

    async ativar(req: Request<{ id: string }>, res: Response<Servico | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const registro = await servicoService.ativar(id)
            if (!registro) {
                return res.status(404).json({ error: "Serviço não encontrado" })
            }
            return res.status(200).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao ativar serviço" })
        }
    }

    async inativar(req: Request<{ id: string }>, res: Response<Servico | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const registro = await servicoService.inativar(id)
            if (!registro) {
                return res.status(404).json({ error: "Serviço não encontrado" })
            }
            return res.status(200).json(registro)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao inativar serviço" })
        }
    }
}

export const servicoController = new ServicosController()
