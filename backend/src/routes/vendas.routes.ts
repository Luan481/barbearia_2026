import { Router } from "express"
import { vendaController } from "../controller/vendas.controller"

export const vendaRouter = Router()

vendaRouter.get("/", vendaController.getAll)
vendaRouter.post("/", vendaController.create)
vendaRouter.get("/:id", vendaController.getById)
vendaRouter.patch("/:id", vendaController.update)
vendaRouter.put("/:id", vendaController.update)
vendaRouter.delete("/:id", vendaController.delete)
