import { banco } from "../database/connection"
import { Venda, CriarVenda, AtualizarVenda } from "../types/vendas"

class VendaRepository {
    async getAll(): Promise<Venda[]> {
        return banco<Venda>("vendas").select("*")
    }

    async getById(id: string): Promise<Venda | undefined> {
        return banco<Venda>("vendas").where({ id }).first()
    }

    async create(dados: CriarVenda): Promise<Venda> {
        const [criado] = await banco<Venda>("vendas")
            .insert({
                cliente_id: dados.cliente_id ?? null,
                valor_total: dados.valor_total ?? 0,
                forma_pagamento: dados.forma_pagamento ?? null,
                data: dados.data || undefined,
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: AtualizarVenda): Promise<Venda | undefined> {
        const [atualizado] = await banco<Venda>("vendas").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<Venda | undefined> {
        const [deletado] = await banco<Venda>("vendas").where({ id }).delete().returning("*")
        return deletado
    }
}

export const vendaRepository = new VendaRepository()
