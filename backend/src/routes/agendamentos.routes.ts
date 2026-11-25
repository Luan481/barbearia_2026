import { Router } from "express"
import { agendamentoController } from "../controller/agendamentos.controller"

export const agendamentoRouter = Router()

agendamentoRouter.get("/", agendamentoController.getAll)
agendamentoRouter.post("/", agendamentoController.create)
agendamentoRouter.get("/:id", agendamentoController.getById)
agendamentoRouter.patch("/:id", agendamentoController.update)
agendamentoRouter.put("/:id", agendamentoController.update)
agendamentoRouter.delete("/:id", agendamentoController.delete)
