import { banco } from "../database/connection"
import { Assinatura, CriarAssinatura, AtualizarAssinatura } from "../types/assinaturas"

class AssinaturasRepository {
    async getAll(): Promise<Assinatura[]> {
        return banco<Assinatura>("assinaturas").select("*")
    }

    async getById(id: string): Promise<Assinatura | undefined> {
        const [assinatura] = await banco<Assinatura>("assinaturas").where({ id }).select("*")
        return assinatura
    }

    async create(dados: CriarAssinatura): Promise<Assinatura> {
        const [assinaturaCriada] = await banco<Assinatura>("assinaturas")
            .insert({
                cliente_id: dados.cliente_id,
                plano_id: dados.plano_id,
                data_inicio: dados.data_inicio,
                data_fim: dados.data_fim ?? null,
                cortes_utilizados: dados.cortes_utilizados ?? 0,
                status: dados.status ?? "ATIVA",
            })
            .returning("*")

        if (!assinaturaCriada) {
            throw new Error("O banco não retornou a assinatura cadastrada")
        }
        return assinaturaCriada
    }

    async update(id: string, dados: AtualizarAssinatura): Promise<Assinatura | undefined> {
        const [assinaturaAtualizada] = await banco<Assinatura>("assinaturas").where({ id }).update(dados).returning("*")
        return assinaturaAtualizada
    }

    async delete(id: string): Promise<Assinatura | undefined> {
        const [assinaturaDeletada] = await banco<Assinatura>("assinaturas").where({ id }).delete().returning("*")
        return assinaturaDeletada
    }
}

export const assinaturaRepository = new AssinaturasRepository()
