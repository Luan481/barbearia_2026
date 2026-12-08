import { Router } from "express"
import { usersController } from "../controller/users.controller"
import { ensureAuth } from "../middleware/authmiddleware"

export const usersRouter = Router()

usersRouter.get("/", usersController.getAll)
usersRouter.get("/gerenciar", ensureAuth, usersController.getAllPublic)
usersRouter.get("/barbeiros", usersController.getBarbeiros)
usersRouter.post("/barbeiros", ensureAuth, usersController.createBarber)
usersRouter.get("/clientes", usersController.getClientes)
usersRouter.post("/clientes", ensureAuth, usersController.createQuickClient)
usersRouter.post("/", usersController.create)
usersRouter.get("/:id", usersController.getById)
usersRouter.patch("/:id", usersController.update)
usersRouter.put("/:id", usersController.update)
usersRouter.delete("/:id", usersController.delete)
usersRouter.patch("/ativar/:id", usersController.ativar)
usersRouter.patch("/inativar/:id", usersController.inativar)
