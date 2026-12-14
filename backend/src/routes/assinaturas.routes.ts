import { Router } from "express"
import { assinaturaController } from "../controller/assinaturas.controller"
import { ensureStaff } from "../middleware/authmiddleware"

export const assinaturaRouter = Router()

assinaturaRouter.use(ensureStaff)

assinaturaRouter.get("/", assinaturaController.getAll)
assinaturaRouter.post("/", assinaturaController.create)
assinaturaRouter.get("/:id", assinaturaController.getById)
assinaturaRouter.patch("/:id", assinaturaController.update)
assinaturaRouter.put("/:id", assinaturaController.update)
assinaturaRouter.delete("/:id", assinaturaController.delete)
