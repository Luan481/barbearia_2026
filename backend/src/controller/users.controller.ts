import { Request, Response } from "express"
import { AuthReq } from "../middleware/authmiddleware"
import { userService } from "../services/users.service"
import { CriarUser, UserPublic, CriarClienteRapido } from "../types/usuarios"

function isAdminUser(req: AuthReq): boolean {
    const tipo = req.user?.tipo?.toUpperCase()
    return tipo === "ADM" || tipo === "ADMIN"
}

function podeAcessarUsuario(req: AuthReq, id: string): boolean {
    return isAdminUser(req) || req.user?.id === id
}

class UsersController {
    async getAllPublic(req: AuthReq, res: Response<UserPublic[] | { error: string }>): Promise<Response> {
        try {
            if (!isAdminUser(req)) {
                return res.status(403).json({ error: "Acesso restrito ao administrador." })
            }
            const users = await userService.getAllPublic()
            return res.status(200).json(users)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar usuários" })
        }
    }

    async getBarbeiros(req: Request, res: Response<UserPublic[] | { error: string }>): Promise<Response> {
        try {
            const barbeiros = await userService.getBarbeiros()
            return res.status(200).json(barbeiros)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar barbeiros" })
        }
    }

    async getClientes(req: Request, res: Response<UserPublic[] | { error: string }>): Promise<Response> {
        try {
            const clientes = await userService.getClientes()
            return res.status(200).json(clientes)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar clientes" })
        }
    }

    async create(req: Request<{}, {}, CriarUser>, res: Response<UserPublic | { error: string }>): Promise<Response> {
        try {
            const { nome, email, senha } = req.body ?? {}
            if (!nome?.trim() || !email?.trim() || !senha?.trim()) {
                return res.status(400).json({ error: "Nome, e-mail e senha são obrigatórios." })
            }

            const user = await userService.create(req.body)
            return res.status(201).json(user)
        } catch (error: any) {
            console.error(error)
            if (error?.code === "23505") {
                return res.status(409).json({ error: "Já existe um usuário cadastrado com este e-mail." })
            }
            return res.status(500).json({ error: "Erro ao cadastrar usuário" })
        }
    }

    async createQuickClient(req: AuthReq, res: Response<UserPublic | { error: string }>): Promise<Response> {
        try {
            const tipo = req.user?.tipo?.toUpperCase()
            if (tipo !== "BARBEIRO" && tipo !== "ADM" && tipo !== "ADMIN") {
                return res.status(403).json({ error: "Apenas barbeiros ou administradores podem cadastrar clientes por aqui." })
            }

            const body = req.body as Partial<CriarClienteRapido>
            if (!body.nome || !body.nome.trim()) {
                return res.status(400).json({ error: "Nome do cliente é obrigatório." })
            }

            const cliente = await userService.createQuickClient({
                nome: body.nome,
                email: body.email,
                senha: body.senha,
                telefone: body.telefone,
            })
            return res.status(201).json(cliente)
        } catch (error: any) {
            console.error(error)
            if (error?.code === "23505") {
                return res.status(409).json({ error: "Já existe um usuário cadastrado com este e-mail." })
            }
            return res.status(500).json({ error: "Erro ao cadastrar cliente" })
        }
    }

    async createBarber(req: AuthReq, res: Response<UserPublic | { error: string }>): Promise<Response> {
        try {
            if (!isAdminUser(req)) {
                return res.status(403).json({ error: "Apenas administradores podem cadastrar barbeiros." })
            }

            const body = req.body as Partial<CriarUser>
            if (!body.nome?.trim() || !body.email?.trim() || !body.senha?.trim()) {
                return res.status(400).json({ error: "Nome, e-mail e senha são obrigatórios." })
            }

            const barbeiro = await userService.createBarber({
                nome: body.nome,
                email: body.email,
                senha: body.senha,
                telefone: body.telefone,
            })
            return res.status(201).json(barbeiro)
        } catch (error: any) {
            console.error(error)
            if (error?.code === "23505") {
                return res.status(409).json({ error: "Já existe um usuário cadastrado com este e-mail." })
            }
            return res.status(500).json({ error: "Erro ao cadastrar barbeiro" })
        }
    }

    async getById(req: AuthReq, res: Response<UserPublic | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params as { id: string }
            if (!podeAcessarUsuario(req, id)) {
                return res.status(403).json({ error: "Sem permissão para ver este usuário." })
            }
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

    async update(req: AuthReq, res: Response<UserPublic | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params as { id: string }
            if (!podeAcessarUsuario(req, id)) {
                return res.status(403).json({ error: "Sem permissão para alterar este usuário." })
            }

            const dados = { ...(req.body as Partial<CriarUser>) }
            if (!isAdminUser(req)) {
                // Só o administrador pode mudar perfil ou status de uma conta
                delete dados.tipo
                delete dados.ativo
            }

            const user = await userService.update(id, dados)
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" })
            }
            return res.status(200).json(user)
        } catch (error: any) {
            console.error(error)
            if (error?.code === "23505") {
                return res.status(409).json({ error: "Já existe um usuário cadastrado com este e-mail." })
            }
            return res.status(500).json({ error: "Erro ao atualizar usuário" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<UserPublic | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const user = await userService.delete(id)
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" })
            }
            return res.status(200).json(user)
        } catch (error: any) {
            console.error(error)
            if (error?.code === "23503") {
                return res.status(409).json({ error: "Este usuário possui registros vinculados. Inative-o em vez de excluir." })
            }
            return res.status(500).json({ error: "Erro ao deletar usuário" })
        }
    }

    async ativar(req: Request<{ id: string }>, res: Response<UserPublic | { error: string }>): Promise<Response> {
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

    async inativar(req: Request<{ id: string }>, res: Response<UserPublic | { error: string }>): Promise<Response> {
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
