import { Request, Response } from "express"
import { AuthReq } from "../middleware/authmiddleware"
import { agendamentoService } from "../services/agendamentos.service"
import {
    Agendamento,
    AtualizarAgendamento,
    ConcluirAgendamento,
    CriarAgendamento,
    IntervaloOcupado,
} from "../types/agendamentos"

function isBarberUser(req: AuthReq): boolean {
    const tipo = req.user?.tipo?.toUpperCase()
    return tipo === "BARBEIRO" || tipo === "ADM" || tipo === "ADMIN"
}

class AgendamentosController {
    async getAll(req: AuthReq, res: Response<Agendamento[] | { error: string }>): Promise<Response> {
        try {
            const clienteId = isBarberUser(req) ? undefined : req.user?.id
            const agendamentos = await agendamentoService.getAll(clienteId)
            return res.status(200).json(agendamentos)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar agendamentos" })
        }
    }

    async getOccupiedTimes(req: Request, res: Response<IntervaloOcupado[] | { error: string }>): Promise<Response> {
        try {
            const barbeiroId = String(req.query.barbeiro_id ?? "")
            const data = String(req.query.data ?? "")

            if (!barbeiroId || !data) {
                return res.status(400).json({ error: "Informe barbeiro_id e data" })
            }

            const ocupados = await agendamentoService.getOccupiedIntervals(barbeiroId, data)
            return res.status(200).json(ocupados)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar horários ocupados" })
        }
    }

    async create(req: AuthReq, res: Response<Agendamento | { error: string }>): Promise<Response> {
        try {
            const body = req.body as Partial<CriarAgendamento>
            const clienteId = isBarberUser(req)
                ? (body.cliente_id ?? req.user?.id)
                : req.user?.id

            if (!clienteId || !body.barbeiro_id || !body.data || !body.hora) {
                return res.status(400).json({ error: "Barbeiro, data e horário são obrigatórios." })
            }

            // Valor e status só podem ser definidos pela equipe; para o cliente,
            // o valor é sempre calculado a partir dos serviços escolhidos.
            const ehEquipe = isBarberUser(req)
            const agendamento = await agendamentoService.create({
                cliente_id: clienteId,
                barbeiro_id: body.barbeiro_id,
                data: body.data,
                hora: body.hora,
                status: ehEquipe ? body.status : undefined,
                valor: ehEquipe ? body.valor : undefined,
                servico_ids: body.servico_ids,
            })
            return res.status(201).json(agendamento)
        } catch (error: any) {
            console.error(error)
            if (error?.name === "ValidationError") {
                return res.status(400).json({ error: error.message })
            }
            if (error?.name === "ConflictError") {
                return res.status(409).json({ error: error.message })
            }
            return res.status(500).json({ error: "Erro ao cadastrar agendamento" })
        }
    }

    async getById(req: AuthReq, res: Response<Agendamento | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params as { id: string }
            const agendamento = await agendamentoService.getById(id)
            if (!agendamento) {
                return res.status(404).json({ error: "Agendamento não encontrado" })
            }
            if (!isBarberUser(req) && agendamento.cliente_id !== req.user?.id) {
                return res.status(403).json({ error: "Sem permissão para ver este agendamento" })
            }
            return res.status(200).json(agendamento)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Agendamento não encontrado" })
        }
    }

    async update(req: AuthReq, res: Response<Agendamento | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params as { id: string }
            let body = req.body as AtualizarAgendamento
            const existente = await agendamentoService.getById(id)

            if (!isBarberUser(req)) {
                if (existente.cliente_id !== req.user?.id) {
                    return res.status(403).json({ error: "Sem permissão para alterar este agendamento" })
                }
                if (body.status?.toUpperCase() !== "CANCELADO") {
                    return res.status(403).json({ error: "Cliente só pode cancelar o próprio agendamento" })
                }
                // O cliente só altera o status; qualquer outro campo é ignorado
                body = { status: "CANCELADO" }
            }

            const agendamento = await agendamentoService.update(id, body)
            if (!agendamento) {
                return res.status(404).json({ error: "Agendamento não encontrado" })
            }
            return res.status(200).json(agendamento)
        } catch (error: any) {
            console.error(error)
            if (error?.message === "Agendamento não encontrado") {
                return res.status(404).json({ error: error.message })
            }
            if (error?.name === "ValidationError") {
                return res.status(400).json({ error: error.message })
            }
            return res.status(500).json({ error: "Erro ao atualizar agendamento" })
        }
    }

    async conclude(req: AuthReq, res: Response<Agendamento | { error: string }>): Promise<Response> {
        try {
            if (!isBarberUser(req)) {
                return res.status(403).json({ error: "Apenas barbeiros podem concluir agendamentos." })
            }

            const { id } = req.params as { id: string }
            const body = (req.body ?? {}) as ConcluirAgendamento
            const agendamento = await agendamentoService.conclude(id, body)
            return res.status(200).json(agendamento)
        } catch (error: any) {
            console.error(error)
            if (error?.name === "NotFoundError") {
                return res.status(404).json({ error: error.message })
            }
            if (error?.name === "ValidationError") {
                return res.status(400).json({ error: error.message })
            }
            return res.status(500).json({ error: "Erro ao concluir agendamento" })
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
