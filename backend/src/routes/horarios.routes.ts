import { Router } from "express"
import { horarioController } from "../controller/horarios.controller"
import { ensureStaff } from "../middleware/authmiddleware"

export const horarioRouter = Router()

horarioRouter.get("/", horarioController.getAll)
horarioRouter.post("/", ensureStaff, horarioController.create)
horarioRouter.get("/:id", horarioController.getById)
horarioRouter.patch("/:id", ensureStaff, horarioController.update)
horarioRouter.put("/:id", ensureStaff, horarioController.update)
horarioRouter.delete("/:id", ensureStaff, horarioController.delete)
