import { Router } from "express"
import { agendamentoController } from "../controller/agendamentos.controller"
import { ensureAdmin } from "../middleware/authmiddleware"

export const agendamentoRouter = Router()

agendamentoRouter.get("/", agendamentoController.getAll)
agendamentoRouter.get("/ocupados", agendamentoController.getOccupiedTimes)
agendamentoRouter.post("/", agendamentoController.create)
agendamentoRouter.get("/:id", agendamentoController.getById)
agendamentoRouter.post("/:id/concluir", agendamentoController.conclude)
agendamentoRouter.patch("/:id", agendamentoController.update)
agendamentoRouter.put("/:id", agendamentoController.update)
agendamentoRouter.delete("/:id", ensureAdmin, agendamentoController.delete)
