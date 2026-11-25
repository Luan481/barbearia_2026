import { Router } from "express"
import { vendaItemController } from "../controller/venda_itens.controller"

export const vendaItemRouter = Router()

vendaItemRouter.get("/", vendaItemController.getAll)
vendaItemRouter.post("/", vendaItemController.create)
vendaItemRouter.get("/:id", vendaItemController.getById)
vendaItemRouter.patch("/:id", vendaItemController.update)
vendaItemRouter.put("/:id", vendaItemController.update)
vendaItemRouter.delete("/:id", vendaItemController.delete)
