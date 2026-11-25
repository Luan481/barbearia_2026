import { banco } from "../database/connection"
import { Plano, CriarPlano } from "../types/planos"

class PlanoRepository {
    async getAll(): Promise<Plano[]> {
        return banco<Plano>("planos").select("*")
    }

    async getById(id: string): Promise<Plano | undefined> {
        const [plano] = await banco<Plano>("planos").where({ id }).select("*")
        return plano
    }

    async create(dados: CriarPlano): Promise<Plano> {
        const [planoCriado] = await banco<Plano>("planos")
            .insert({
                nome: dados.nome,
                quantidade_cortes: dados.quantidade_cortes,
                preco: dados.preco,
                ativo: dados.ativo ?? true,
            })
            .returning("*")

        if (!planoCriado) {
            throw new Error("O banco não retornou o plano cadastrado")
        }
        return planoCriado
    }

    async update(id: string, dados: Partial<CriarPlano>): Promise<Plano | undefined> {
        const [planoAtualizado] = await banco<Plano>("planos").where({ id }).update(dados).returning("*")
        return planoAtualizado
    }

    async delete(id: string): Promise<Plano | undefined> {
        const [planoDeletado] = await banco<Plano>("planos").where({ id }).delete().returning("*")
        return planoDeletado
    }

    async ativar(id: string): Promise<Plano | undefined> {
        const [plano] = await banco<Plano>("planos").where({ id }).update({ ativo: true }).returning("*")
        return plano
    }

    async inativar(id: string): Promise<Plano | undefined> {
        const [plano] = await banco<Plano>("planos").where({ id }).update({ ativo: false }).returning("*")
        return plano
    }
}

export const planoRepository = new PlanoRepository()
