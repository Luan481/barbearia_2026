import { produtosRepository } from "../repositories/produtos.repository"
import { Produtos, CriarProdutos } from "../types/produtos"

class ProdutosService {
    async getAll(): Promise<Produtos[]> {
        return produtosRepository.getAll()
    }

    async getById(id: string): Promise<Produtos> {
        const produto = await produtosRepository.getById(id)
        if (!produto) {
            throw new Error("Produto não encontrado")
        }
        return produto
    }

    async create(dados: CriarProdutos): Promise<Produtos> {
        return produtosRepository.create(dados)
    }

    async update(id: string, dados: Partial<CriarProdutos>): Promise<Produtos> {
        const produto = await produtosRepository.update(id, dados)
        if (!produto) {
            throw new Error("Produto não encontrado")
        }
        return produto
    }

    async delete(id: string): Promise<Produtos> {
        const produto = await produtosRepository.delete(id)
        if (!produto) {
            throw new Error("Produto não encontrado")
        }
        return produto
    }

    async ativar(id: string): Promise<Produtos> {
        const produto = await produtosRepository.ativar(id)
        if (!produto) {
            throw new Error("Produto não encontrado")
        }
        return produto
    }

    async inativar(id: string): Promise<Produtos> {
        const produto = await produtosRepository.inativar(id)
        if (!produto) {
            throw new Error("Produto não encontrado")
        }
        return produto
    }
}

export const produtosService = new ProdutosService()
