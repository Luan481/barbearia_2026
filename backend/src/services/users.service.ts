import crypto from "crypto"
import { usersRepository } from "../repositories/users.repository"
import { CriarClienteRapido, CriarUser, User, UserPublic } from "../types/usuarios"
import bcrypt from "bcrypt"
import "dotenv/config"

const saltRounds = Number(process.env.BCRYPT_SALTS) || 10

// Nunca devolver o hash da senha para fora do backend
function semSenha(user: User): UserPublic {
    const { senha: _senha, ...publico } = user
    void _senha
    return publico
}

function garantirEncontrado(user: User | undefined): UserPublic {
    if (!user) {
        throw new Error("Usuário não encontrado")
    }
    return semSenha(user)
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
        return garantirEncontrado(await usersRepository.getById(id))
    }

    // Cadastro público: o perfil é sempre CLIENTE, independente do que vier na requisição
    async create(dados: CriarUser): Promise<UserPublic> {
        const senhaHash = await bcrypt.hash(dados.senha, saltRounds)

        const criado = await usersRepository.create({
            nome: dados.nome,
            email: dados.email,
            senha: senhaHash,
            telefone: dados.telefone ?? null,
            data_nascimento: dados.data_nascimento ?? dados.nascimento ?? null,
            tipo: "CLIENTE",
            ativo: true,
        })
        return semSenha(criado)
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

        return semSenha(criado)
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

        return semSenha(criado)
    }

    async update(id: string, dados: Partial<CriarUser>): Promise<UserPublic> {
        const updatePayload = { ...dados }
        if (dados.senha) {
            updatePayload.senha = await bcrypt.hash(dados.senha, saltRounds)
        }

        return garantirEncontrado(await usersRepository.update(id, updatePayload))
    }

    async delete(id: string): Promise<UserPublic> {
        return garantirEncontrado(await usersRepository.delete(id))
    }

    async ativar(id: string): Promise<UserPublic> {
        return garantirEncontrado(await usersRepository.ativar(id))
    }

    async inativar(id: string): Promise<UserPublic> {
        return garantirEncontrado(await usersRepository.inativar(id))
    }
}

export const userService = new UserService()
