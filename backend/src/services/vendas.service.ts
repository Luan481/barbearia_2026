import { vendaRepository } from "../repositories/vendas.repository"
import { Venda, CriarVenda, AtualizarVenda } from "../types/vendas"

class VendaService {
    async getAll(): Promise<Venda[]> {
        return vendaRepository.getAll()
    }

    async getById(id: string): Promise<Venda> {
        const venda = await vendaRepository.getById(id)
        if (!venda) {
            throw new Error("Venda não encontrada")
        }
        return venda
    }

    async create(dados: CriarVenda): Promise<Venda> {
        return vendaRepository.create(dados)
    }

    async update(id: string, dados: AtualizarVenda): Promise<Venda> {
        const venda = await vendaRepository.update(id, dados)
        if (!venda) {
            throw new Error("Venda não encontrada")
        }
        return venda
    }

    async delete(id: string): Promise<Venda> {
        const venda = await vendaRepository.delete(id)
        if (!venda) {
            throw new Error("Venda não encontrada")
        }
        return venda
    }
}

export const vendaService = new VendaService()
