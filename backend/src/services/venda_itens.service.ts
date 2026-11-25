import { vendaItemRepository } from "../repositories/venda_itens.repository"
import { VendaItem, CriarVendaItem } from "../types/venda_itens"

class VendaItemService {
    async getAll(): Promise<VendaItem[]> {
        return vendaItemRepository.getAll()
    }

    async getById(id: string): Promise<VendaItem> {
        const item = await vendaItemRepository.getById(id)
        if (!item) {
            throw new Error("Item de venda não encontrado")
        }
        return item
    }

    async create(dados: CriarVendaItem): Promise<VendaItem> {
        return vendaItemRepository.create(dados)
    }

    async update(id: string, dados: Partial<CriarVendaItem>): Promise<VendaItem> {
        const item = await vendaItemRepository.update(id, dados)
        if (!item) {
            throw new Error("Item de venda não encontrado")
        }
        return item
    }

    async delete(id: string): Promise<VendaItem> {
        const item = await vendaItemRepository.delete(id)
        if (!item) {
            throw new Error("Item de venda não encontrado")
        }
        return item
    }
}

export const vendaItemService = new VendaItemService()
