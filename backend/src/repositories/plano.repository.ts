import { banco } from "../database/connection"
import { Plano, CriarPlano } from "../types/planos"

class PlanoRepository {
    async getAll(): Promise<Plano[]> {
        return banco<Plano>("planos").select("*")
    }

    async getById(id: string): Promise<Plano | undefined> {
        return banco<Plano>("planos").where({ id }).first()
    }

    async create(dados: CriarPlano): Promise<Plano> {
        const [criado] = await banco<Plano>("planos")
            .insert({
                nome: dados.nome,
                quantidade_cortes: dados.quantidade_cortes,
                preco: dados.preco,
                ativo: dados.ativo ?? true,
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: Partial<CriarPlano>): Promise<Plano | undefined> {
        const [atualizado] = await banco<Plano>("planos").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<Plano | undefined> {
        const [deletado] = await banco<Plano>("planos").where({ id }).delete().returning("*")
        return deletado
    }
}

export const planoRepository = new PlanoRepository()
