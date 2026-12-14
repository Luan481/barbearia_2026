import { Router } from "express"
import { beneficioAniversarioController } from "../controller/beneficios_aniversario.controller"
import { ensureStaff } from "../middleware/authmiddleware"

export const beneficioAniversarioRouter = Router()

beneficioAniversarioRouter.use(ensureStaff)

beneficioAniversarioRouter.get("/", beneficioAniversarioController.getAll)
beneficioAniversarioRouter.post("/", beneficioAniversarioController.create)
beneficioAniversarioRouter.get("/:id", beneficioAniversarioController.getById)
beneficioAniversarioRouter.patch("/:id", beneficioAniversarioController.update)
beneficioAniversarioRouter.put("/:id", beneficioAniversarioController.update)
beneficioAniversarioRouter.delete("/:id", beneficioAniversarioController.delete)
