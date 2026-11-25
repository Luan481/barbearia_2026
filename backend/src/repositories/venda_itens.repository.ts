import { banco } from "../database/connection"
import { VendaItem, CriarVendaItem } from "../types/venda_itens"

class VendaItensRepository {
    async getAll(): Promise<VendaItem[]> {
        return banco<VendaItem>("venda_itens").select("*")
    }

    async getById(id: string): Promise<VendaItem | undefined> {
        const [item] = await banco<VendaItem>("venda_itens").where({ id }).select("*")
        return item
    }

    async create(dados: CriarVendaItem): Promise<VendaItem> {
        const [itemCriado] = await banco<VendaItem>("venda_itens")
            .insert({
                venda_id: dados.venda_id,
                produto_id: dados.produto_id,
                quantidade: dados.quantidade,
                preco: dados.preco,
            })
            .returning("*")

        if (!itemCriado) {
            throw new Error("O banco não retornou o item de venda cadastrado")
        }
        return itemCriado
    }

    async update(id: string, dados: Partial<CriarVendaItem>): Promise<VendaItem | undefined> {
        const [itemAtualizado] = await banco<VendaItem>("venda_itens").where({ id }).update(dados).returning("*")
        return itemAtualizado
    }

    async delete(id: string): Promise<VendaItem | undefined> {
        const [itemDeletado] = await banco<VendaItem>("venda_itens").where({ id }).delete().returning("*")
        return itemDeletado
    }
}

export const vendaItemRepository = new VendaItensRepository()
