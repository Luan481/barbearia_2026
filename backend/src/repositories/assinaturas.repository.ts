import { banco } from "../database/connection"
import { Assinatura, CriarAssinatura, AtualizarAssinatura } from "../types/assinaturas"

class AssinaturasRepository {
    async getAll(): Promise<Assinatura[]> {
        return banco<Assinatura>("assinaturas").select("*")
    }

    async getById(id: string): Promise<Assinatura | undefined> {
        return banco<Assinatura>("assinaturas").where({ id }).first()
    }

    async create(dados: CriarAssinatura): Promise<Assinatura> {
        const [criado] = await banco<Assinatura>("assinaturas")
            .insert({
                cliente_id: dados.cliente_id,
                plano_id: dados.plano_id,
                data_inicio: dados.data_inicio,
                data_fim: dados.data_fim ?? null,
                cortes_utilizados: dados.cortes_utilizados ?? 0,
                status: dados.status ?? "ATIVA",
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: AtualizarAssinatura): Promise<Assinatura | undefined> {
        const [atualizado] = await banco<Assinatura>("assinaturas").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<Assinatura | undefined> {
        const [deletado] = await banco<Assinatura>("assinaturas").where({ id }).delete().returning("*")
        return deletado
    }
}

export const assinaturaRepository = new AssinaturasRepository()
