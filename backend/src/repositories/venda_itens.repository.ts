import { banco } from "../database/connection"
import { VendaItem, CriarVendaItem } from "../types/venda_itens"

class VendaItensRepository {
    async getAll(): Promise<VendaItem[]> {
        return banco<VendaItem>("venda_itens").select("*")
    }

    async getById(id: string): Promise<VendaItem | undefined> {
        return banco<VendaItem>("venda_itens").where({ id }).first()
    }

    async create(dados: CriarVendaItem): Promise<VendaItem> {
        const [criado] = await banco<VendaItem>("venda_itens")
            .insert({
                venda_id: dados.venda_id,
                produto_id: dados.produto_id,
                quantidade: dados.quantidade,
                preco: dados.preco,
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: Partial<CriarVendaItem>): Promise<VendaItem | undefined> {
        const [atualizado] = await banco<VendaItem>("venda_itens").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<VendaItem | undefined> {
        const [deletado] = await banco<VendaItem>("venda_itens").where({ id }).delete().returning("*")
        return deletado
    }
}

export const vendaItemRepository = new VendaItensRepository()
