import { Router } from "express"
import { horarioController } from "../controller/horarios.controller"

export const horarioRouter = Router()

horarioRouter.get("/", horarioController.getAll)
horarioRouter.post("/", horarioController.create)
horarioRouter.get("/:id", horarioController.getById)
horarioRouter.patch("/:id", horarioController.update)
horarioRouter.put("/:id", horarioController.update)
horarioRouter.delete("/:id", horarioController.delete)
