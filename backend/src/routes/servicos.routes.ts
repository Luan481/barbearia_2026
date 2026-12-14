import { Router } from "express"
import { servicoController } from "../controller/servicos.controller"
import { ensureAdmin } from "../middleware/authmiddleware"

export const servicoRoute = Router()

servicoRoute.get("/", servicoController.getAll)
servicoRoute.post("/", ensureAdmin, servicoController.create)
servicoRoute.get("/:id", servicoController.getById)
servicoRoute.patch("/:id", ensureAdmin, servicoController.update)
servicoRoute.put("/:id", ensureAdmin, servicoController.update)
servicoRoute.delete("/:id", ensureAdmin, servicoController.delete)
servicoRoute.patch("/ativar/:id", ensureAdmin, servicoController.ativar)
servicoRoute.patch("/inativar/:id", ensureAdmin, servicoController.inativar)
