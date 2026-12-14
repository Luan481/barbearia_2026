import { Router } from "express"
import { produtosController } from "../controller/produtos.controller"
import { ensureAdmin } from "../middleware/authmiddleware"

export const produtoRouter = Router()

produtoRouter.get("/", produtosController.getAll)
produtoRouter.post("/", ensureAdmin, produtosController.create)
produtoRouter.get("/:id", produtosController.getById)
produtoRouter.patch("/:id", ensureAdmin, produtosController.update)
produtoRouter.put("/:id", ensureAdmin, produtosController.update)
produtoRouter.delete("/:id", ensureAdmin, produtosController.delete)
produtoRouter.patch("/ativar/:id", ensureAdmin, produtosController.ativar)
produtoRouter.patch("/inativar/:id", ensureAdmin, produtosController.inativar)
