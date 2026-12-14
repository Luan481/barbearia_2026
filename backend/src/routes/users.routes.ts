import { Router } from "express"
import { usersController } from "../controller/users.controller"
import { ensureAdmin, ensureAuth, ensureStaff } from "../middleware/authmiddleware"

export const usersRouter = Router()

// Rotas públicas: cadastro de cliente e lista de barbeiros
usersRouter.post("/", usersController.create)
usersRouter.get("/barbeiros", usersController.getBarbeiros)

// Daqui para baixo é obrigatório estar autenticado
usersRouter.use(ensureAuth)

usersRouter.get("/", ensureAdmin, usersController.getAllPublic)
usersRouter.get("/gerenciar", ensureAdmin, usersController.getAllPublic)
usersRouter.post("/barbeiros", ensureAdmin, usersController.createBarber)
usersRouter.get("/clientes", ensureStaff, usersController.getClientes)
usersRouter.post("/clientes", ensureStaff, usersController.createQuickClient)
usersRouter.get("/:id", usersController.getById)
usersRouter.patch("/:id", usersController.update)
usersRouter.put("/:id", usersController.update)
usersRouter.delete("/:id", ensureAdmin, usersController.delete)
usersRouter.patch("/ativar/:id", ensureAdmin, usersController.ativar)
usersRouter.patch("/inativar/:id", ensureAdmin, usersController.inativar)
