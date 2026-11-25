import { Router } from "express"
import { planoController } from "../controller/plano.controller"

export const planoRouter = Router()

planoRouter.get("/", planoController.getAll)
planoRouter.post("/", planoController.create)
planoRouter.get("/:id", planoController.getById)
planoRouter.patch("/:id", planoController.update)
planoRouter.put("/:id", planoController.update)
planoRouter.delete("/:id", planoController.delete)
planoRouter.patch("/ativar/:id", planoController.ativar)
planoRouter.patch("/inativar/:id", planoController.inativar)
