import { banco } from "../database/connection"
import { User, CriarUser, UserPublic } from "../types/usuarios"

const COLUNAS_PUBLICAS = ["id", "nome", "email", "telefone", "data_nascimento", "tipo", "ativo"]

class UsersRepository {
    async getAll(): Promise<User[]> {
        return banco<User>("usuarios").select("*")
    }

    async getById(id: string): Promise<User | undefined> {
        return banco<User>("usuarios").where({ id }).first()
    }

    async create(dados: CriarUser): Promise<User> {
        const [criado] = await banco<User>("usuarios")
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
        return criado
    }

    async delete(id: string): Promise<User | undefined> {
        const [deletado] = await banco<User>("usuarios").where({ id }).delete().returning("*")
        return deletado
    }

    async getAllPublic(): Promise<UserPublic[]> {
        return banco("usuarios").select(COLUNAS_PUBLICAS).orderBy("nome")
    }

    async getByTipo(tipo: string): Promise<UserPublic[]> {
        return banco("usuarios")
            .whereRaw("UPPER(tipo) = ?", [tipo.toUpperCase()])
            .where({ ativo: true })
            .select(COLUNAS_PUBLICAS)
            .orderBy("nome")
    }

    async getByEmail(email: string): Promise<User | undefined> {
        return banco("usuarios").where({ email }).first()
    }

    async update(id: string, dados: Partial<CriarUser>): Promise<User | undefined> {
        const { nome, email, senha, telefone, tipo, ativo } = dados
        const data_nascimento = dados.data_nascimento ?? dados.nascimento
        const [atualizado] = await banco<User>("usuarios")
            .where({ id })
            .update({ nome, email, senha, telefone, data_nascimento, tipo, ativo })
            .returning("*")
        return atualizado
    }
}

export const usersRepository = new UsersRepository()
