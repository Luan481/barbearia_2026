import { Request, Response } from "express"
import { beneficioAniversarioService } from "../services/beneficios_aniversario.service"
import { BeneficioAniversario, CriarBeneficioAniversario, AtualizarBeneficioAniversario } from "../types/beneficios_aniversario"

class BeneficiosAniversarioController {
    async getAll(req: Request, res: Response<BeneficioAniversario[] | { error: string }>): Promise<Response> {
        try {
            const beneficios = await beneficioAniversarioService.getAll()
            return res.status(200).json(beneficios)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar benefícios" })
        }
    }

    async create(req: Request<{}, {}, CriarBeneficioAniversario>, res: Response<BeneficioAniversario | { error: string }>): Promise<Response> {
        try {
            const beneficio = await beneficioAniversarioService.create(req.body)
            return res.status(201).json(beneficio)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar benefício" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<BeneficioAniversario | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const beneficio = await beneficioAniversarioService.getById(id)
            if (!beneficio) {
                return res.status(404).json({ error: "Benefício não encontrado" })
            }
            return res.status(200).json(beneficio)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Benefício não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, AtualizarBeneficioAniversario>, res: Response<BeneficioAniversario | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const beneficio = await beneficioAniversarioService.update(id, req.body)
            if (!beneficio) {
                return res.status(404).json({ error: "Benefício não encontrado" })
            }
            return res.status(200).json(beneficio)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar benefício" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<BeneficioAniversario | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const beneficio = await beneficioAniversarioService.delete(id)
            if (!beneficio) {
                return res.status(404).json({ error: "Benefício não encontrado" })
            }
            return res.status(200).json(beneficio)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar benefício" })
        }
    }
}

export const beneficioAniversarioController = new BeneficiosAniversarioController()
