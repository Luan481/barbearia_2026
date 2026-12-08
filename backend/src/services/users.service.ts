import crypto from "crypto"
import { usersRepository } from "../repositories/users.repository"
import { CriarClienteRapido, CriarUser, User, UserPublic } from "../types/usuarios"
import bcrypt from "bcrypt"
import "dotenv/config"

const saltRounds = Number(process.env.BCRYPT_SALTS) || 10

class UserService {
    async getAll(): Promise<User[]> {
        return usersRepository.getAll()
    }

    async getAllPublic(): Promise<UserPublic[]> {
        return usersRepository.getAllPublic()
    }

    async getBarbeiros(): Promise<UserPublic[]> {
        return usersRepository.getByTipo("BARBEIRO")
    }

    async getClientes(): Promise<UserPublic[]> {
        return usersRepository.getByTipo("CLIENTE")
    }

    async getById(id: string): Promise<User> {
        const user = await usersRepository.getById(id)
        if (!user) {
            throw new Error("Usuário não encontrado")
        }
        return user
    }

    async create(dados: CriarUser): Promise<User> {
        const senhaHash = await bcrypt.hash(dados.senha, saltRounds)

        return usersRepository.create({
            ...dados,
            senha: senhaHash,
        })
    }

    async createQuickClient(dados: CriarClienteRapido): Promise<UserPublic> {
        const emailFinal =
            dados.email?.trim() ||
            `cliente.${crypto.randomUUID().slice(0, 8)}@sememail.local`
        const senhaBruta =
            dados.senha?.trim() || crypto.randomBytes(12).toString("hex")
        const senhaHash = await bcrypt.hash(senhaBruta, saltRounds)

        const criado = await usersRepository.create({
            nome: dados.nome.trim(),
            email: emailFinal,
            senha: senhaHash,
            telefone: dados.telefone?.trim() || null,
            tipo: "CLIENTE",
            ativo: true,
        })

        const { senha: _senha, ...publico } = criado
        void _senha
        return publico
    }

    async createBarber(dados: {
        nome: string
        email: string
        senha: string
        telefone?: string | null
    }): Promise<UserPublic> {
        const senhaHash = await bcrypt.hash(dados.senha, saltRounds)
        const criado = await usersRepository.create({
            nome: dados.nome.trim(),
            email: dados.email.trim(),
            senha: senhaHash,
            telefone: dados.telefone?.trim() || null,
            tipo: "BARBEIRO",
            ativo: true,
        })

        const { senha: _senha, ...publico } = criado
        void _senha
        return publico
    }

    async update(id: string, dados: Partial<CriarUser>): Promise<User> {
        let updatePayload = { ...dados }
        if (dados.senha) {
            updatePayload.senha = await bcrypt.hash(dados.senha, saltRounds)
        }

        const user = await usersRepository.update(id, updatePayload)
        if (!user) {
            throw new Error("Usuário não encontrado")
        }
        return user
    }

    async delete(id: string): Promise<User> {
        const user = await usersRepository.delete(id)
        if (!user) {
            throw new Error("Usuário não encontrado")
        }
        return user
    }

    async ativar(id: string): Promise<User> {
        const user = await usersRepository.ativar(id)
        if (!user) {
            throw new Error("Usuário não encontrado")
        }
        return user
    }

    async inativar(id: string): Promise<User> {
        const user = await usersRepository.inativar(id)
        if (!user) {
            throw new Error("Usuário não encontrado")
        }
        return user
    }
}

export const userService = new UserService()
