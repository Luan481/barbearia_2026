import { Router } from "express"
import { beneficioAniversarioController } from "../controller/beneficios_aniversario.controller"

export const beneficioAniversarioRouter = Router()

beneficioAniversarioRouter.get("/", beneficioAniversarioController.getAll)
beneficioAniversarioRouter.post("/", beneficioAniversarioController.create)
beneficioAniversarioRouter.get("/:id", beneficioAniversarioController.getById)
beneficioAniversarioRouter.patch("/:id", beneficioAniversarioController.update)
beneficioAniversarioRouter.put("/:id", beneficioAniversarioController.update)
beneficioAniversarioRouter.delete("/:id", beneficioAniversarioController.delete)
