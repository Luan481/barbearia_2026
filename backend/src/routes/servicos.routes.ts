import { Router } from "express"
import { servicoController } from "../controller/servicos.controller"

export const servicoRoute = Router()

servicoRoute.get("/", servicoController.getAll)
servicoRoute.post("/", servicoController.create)
servicoRoute.get("/:id", servicoController.getById)
servicoRoute.patch("/:id", servicoController.update)
servicoRoute.put("/:id", servicoController.update)
servicoRoute.delete("/:id", servicoController.delete)
servicoRoute.patch("/ativar/:id", servicoController.ativar)
servicoRoute.patch("/inativar/:id", servicoController.inativar)
