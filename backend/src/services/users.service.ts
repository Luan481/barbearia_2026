import { usersRepository } from "../repositories/users.repository"
import { CriarUser, User } from "../types/usuarios"
import bcrypt from "bcrypt"
import "dotenv/config"

const saltRounds = Number(process.env.BCRYPT_SALTS) || 10

class UserService {
    async getAll(): Promise<User[]> {
        return usersRepository.getAll()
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
