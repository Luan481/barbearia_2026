import { Router } from "express"
import { planoController } from "../controller/plano.controller"
import { ensureAdmin } from "../middleware/authmiddleware"

export const planoRouter = Router()

planoRouter.get("/", planoController.getAll)
planoRouter.post("/", ensureAdmin, planoController.create)
planoRouter.get("/:id", planoController.getById)
planoRouter.patch("/:id", ensureAdmin, planoController.update)
planoRouter.put("/:id", ensureAdmin, planoController.update)
planoRouter.delete("/:id", ensureAdmin, planoController.delete)
planoRouter.patch("/ativar/:id", ensureAdmin, planoController.ativar)
planoRouter.patch("/inativar/:id", ensureAdmin, planoController.inativar)
