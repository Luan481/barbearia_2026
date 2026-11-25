import { Router } from "express"
import { produtosController } from "../controller/produtos.controller"

export const produtoRouter = Router()

produtoRouter.get("/", produtosController.getAll)
produtoRouter.post("/", produtosController.create)
produtoRouter.get("/:id", produtosController.getById)
produtoRouter.patch("/:id", produtosController.update)
produtoRouter.put("/:id", produtosController.update)
produtoRouter.delete("/:id", produtosController.delete)
produtoRouter.patch("/ativar/:id", produtosController.ativar)
produtoRouter.patch("/inativar/:id", produtosController.inativar)
