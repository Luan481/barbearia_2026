import { banco } from "../database/connection"
import { Venda, CriarVenda, AtualizarVenda } from "../types/vendas"

class VendaRepository {
    async getAll(): Promise<Venda[]> {
        return banco<Venda>("vendas").select("*")
    }

    async getById(id: string): Promise<Venda | undefined> {
        const [venda] = await banco<Venda>("vendas").where({ id }).select("*")
        return venda
    }

    async create(dados: CriarVenda): Promise<Venda> {
        const insertData: any = {
            cliente_id: dados.cliente_id ?? null,
            valor_total: dados.valor_total ?? 0,
            forma_pagamento: dados.forma_pagamento ?? null,
        }
        if (dados.data) {
            insertData.data = dados.data
        }

        const [vendaCriada] = await banco<Venda>("vendas").insert(insertData).returning("*")

        if (!vendaCriada) {
            throw new Error("O banco não retornou a venda cadastrada")
        }
        return vendaCriada
    }

    async update(id: string, dados: AtualizarVenda): Promise<Venda | undefined> {
        const [vendaAtualizada] = await banco<Venda>("vendas").where({ id }).update(dados).returning("*")
        return vendaAtualizada
    }

    async delete(id: string): Promise<Venda | undefined> {
        const [vendaDeletada] = await banco<Venda>("vendas").where({ id }).delete().returning("*")
        return vendaDeletada
    }
}

export const vendaRepository = new VendaRepository()
