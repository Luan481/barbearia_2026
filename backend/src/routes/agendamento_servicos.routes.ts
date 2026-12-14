import { Router } from "express"
import { agendamentoServicoController } from "../controller/agendamento_servicos.controller"
import { ensureStaff } from "../middleware/authmiddleware"

export const agendamentoServicoRouter = Router()

agendamentoServicoRouter.use(ensureStaff)

agendamentoServicoRouter.get("/", agendamentoServicoController.getAll)
agendamentoServicoRouter.post("/", agendamentoServicoController.create)
agendamentoServicoRouter.get("/:id", agendamentoServicoController.getById)
agendamentoServicoRouter.patch("/:id", agendamentoServicoController.update)
agendamentoServicoRouter.put("/:id", agendamentoServicoController.update)
agendamentoServicoRouter.delete("/:id", agendamentoServicoController.delete)
