import crypto from "crypto"
import bcrypt from "bcrypt"
import "dotenv/config"
import { usersRepository } from "../repositories/users.repository"
import { CriarClienteRapido, CriarUser, User, UserPublic } from "../types/usuarios"

const saltRounds = Number(process.env.BCRYPT_SALTS) || 10

function semSenha(user: User | undefined): UserPublic {
    if (!user) throw new Error("Usuário não encontrado")
    const { senha: _senha, ...publico } = user
    return publico
}

async function cadastrar(dados: CriarUser, tipo: "CLIENTE" | "BARBEIRO"): Promise<UserPublic> {
    const senha = await bcrypt.hash(dados.senha, saltRounds)
    return semSenha(await usersRepository.create({ ...dados, senha, tipo, ativo: true }))
}

class UserService {
    async getAllPublic(): Promise<UserPublic[]> {
        return usersRepository.getAllPublic()
    }

    async getBarbeiros(): Promise<UserPublic[]> {
        return usersRepository.getByTipo("BARBEIRO")
    }

    async getClientes(): Promise<UserPublic[]> {
        return usersRepository.getByTipo("CLIENTE")
    }

    async getById(id: string): Promise<UserPublic> {
        return semSenha(await usersRepository.getById(id))
    }

    async create(dados: CriarUser): Promise<UserPublic> {
        return cadastrar(dados, "CLIENTE")
    }

    async createQuickClient(dados: CriarClienteRapido): Promise<UserPublic> {
        return cadastrar(
            {
                nome: dados.nome.trim(),
                email: dados.email?.trim() || `cliente.${crypto.randomUUID().slice(0, 8)}@sememail.local`,
                senha: dados.senha?.trim() || crypto.randomBytes(12).toString("hex"),
                telefone: dados.telefone?.trim() || null,
            },
            "CLIENTE"
        )
    }

    async createBarber(dados: CriarUser): Promise<UserPublic> {
        return cadastrar(
            {
                nome: dados.nome.trim(),
                email: dados.email.trim(),
                senha: dados.senha,
                telefone: dados.telefone?.trim() || null,
            },
            "BARBEIRO"
        )
    }

    async update(id: string, dados: Partial<CriarUser>): Promise<UserPublic> {
        const senha = dados.senha && (await bcrypt.hash(dados.senha, saltRounds))
        return semSenha(await usersRepository.update(id, { ...dados, senha }))
    }

    async delete(id: string): Promise<UserPublic> {
        return semSenha(await usersRepository.delete(id))
    }

    async ativar(id: string): Promise<UserPublic> {
        return semSenha(await usersRepository.update(id, { ativo: true }))
    }

    async inativar(id: string): Promise<UserPublic> {
        return semSenha(await usersRepository.update(id, { ativo: false }))
    }
}

export const userService = new UserService()
