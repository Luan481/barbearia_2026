import { Router } from "express"
import { vendaItemController } from "../controller/venda_itens.controller"
import { ensureStaff } from "../middleware/authmiddleware"

export const vendaItemRouter = Router()

vendaItemRouter.use(ensureStaff)

vendaItemRouter.get("/", vendaItemController.getAll)
vendaItemRouter.post("/", vendaItemController.create)
vendaItemRouter.get("/:id", vendaItemController.getById)
vendaItemRouter.patch("/:id", vendaItemController.update)
vendaItemRouter.put("/:id", vendaItemController.update)
vendaItemRouter.delete("/:id", vendaItemController.delete)
