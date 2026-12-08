import { banco } from "../database/connection"
import { User, CriarUser, UserPublic } from "../types/usuarios"

class UsersRepository {
    async getAll(): Promise<User[]> {
        return banco<User>("usuarios").select("*")
    }

    async getAllPublic(): Promise<UserPublic[]> {
        return banco<User>("usuarios")
            .select("id", "nome", "email", "telefone", "data_nascimento", "tipo", "ativo")
            .orderBy("nome", "asc")
    }

    async getByTipo(tipo: string): Promise<UserPublic[]> {
        return banco<User>("usuarios")
            .whereRaw("UPPER(tipo) = ?", [tipo.toUpperCase()])
            .andWhere({ ativo: true })
            .select("id", "nome", "email", "telefone", "data_nascimento", "tipo", "ativo")
            .orderBy("nome", "asc")
    }

    async getById(id: string): Promise<User | undefined> {
        const [user] = await banco<User>("usuarios").where({ id }).select("*")
        return user
    }

    async getByEmail(email: string): Promise<User | undefined> {
        const [user] = await banco<User>("usuarios").where({ email }).select("*")
        return user
    }

    async create(dados: CriarUser): Promise<User> {
        const [userCriado] = await banco<User>("usuarios")
            .insert({
                nome: dados.nome,
                email: dados.email,
                senha: dados.senha,
                telefone: dados.telefone ?? null,
                data_nascimento: dados.data_nascimento ?? dados.nascimento ?? null,
                tipo: dados.tipo ?? "CLIENTE",
                ativo: dados.ativo ?? true,
            })
            .returning("*")

        if (!userCriado) {
            throw new Error("O banco não retornou o usuário cadastrado")
        }
        return userCriado
    }

    async update(id: string, dados: Partial<CriarUser>): Promise<User | undefined> {
        const updateData: any = {}
        if (dados.nome !== undefined) updateData.nome = dados.nome
        if (dados.email !== undefined) updateData.email = dados.email
        if (dados.senha !== undefined) updateData.senha = dados.senha
        if (dados.telefone !== undefined) updateData.telefone = dados.telefone
        if (dados.data_nascimento !== undefined || dados.nascimento !== undefined) {
            updateData.data_nascimento = dados.data_nascimento ?? dados.nascimento
        }
        if (dados.tipo !== undefined) updateData.tipo = dados.tipo
        if (dados.ativo !== undefined) updateData.ativo = dados.ativo

        const [userAtualizado] = await banco<User>("usuarios").where({ id }).update(updateData).returning("*")
        return userAtualizado
    }

    async delete(id: string): Promise<User | undefined> {
        const [userDeletado] = await banco<User>("usuarios").where({ id }).delete().returning("*")
        return userDeletado
    }

    async ativar(id: string): Promise<User | undefined> {
        const [userAtivado] = await banco<User>("usuarios").where({ id }).update({ ativo: true }).returning("*")
        return userAtivado
    }

    async inativar(id: string): Promise<User | undefined> {
        const [userInativado] = await banco<User>("usuarios").where({ id }).update({ ativo: false }).returning("*")
        return userInativado
    }
}

export const usersRepository = new UsersRepository()
