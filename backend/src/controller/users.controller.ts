import { Request, Response } from "express"
import { userService } from "../services/users.service"
import { User, CriarUser } from "../types/usuarios"

class UsersController {
    async getAll(req: Request, res: Response<User[] | { error: string }>): Promise<Response> {
        try {
            const users = await userService.getAll()
            return res.status(200).json(users)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar usuários" })
        }
    }

    async create(req: Request<{}, {}, CriarUser>, res: Response<User | { error: string }>): Promise<Response> {
        try {
            const user = await userService.create(req.body)
            return res.status(201).json(user)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar usuário" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<User | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const user = await userService.getById(id)
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" })
            }
            return res.status(200).json(user)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Usuário não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, Partial<CriarUser>>, res: Response<User | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const user = await userService.update(id, req.body)
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" })
            }
            return res.status(200).json(user)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar usuário" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<User | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const user = await userService.delete(id)
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" })
            }
            return res.status(200).json(user)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao deletar usuário" })
        }
    }

    async ativar(req: Request<{ id: string }>, res: Response<User | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const user = await userService.ativar(id)
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" })
            }
            return res.status(200).json(user)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao ativar usuário" })
        }
    }

    async inativar(req: Request<{ id: string }>, res: Response<User | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const user = await userService.inativar(id)
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" })
            }
            return res.status(200).json(user)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao inativar usuário" })
        }
    }
}

export const usersController = new UsersController()
