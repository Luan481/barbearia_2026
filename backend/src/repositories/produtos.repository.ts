import { banco } from "../database/connection"
import { Produtos, CriarProdutos } from "../types/produtos"

class ProdutosRepository {
    async getAll(): Promise<Produtos[]> {
        return banco<Produtos>("produtos").select("*")
    }

    async getById(id: string): Promise<Produtos | undefined> {
        return banco<Produtos>("produtos").where({ id }).first()
    }

    async create(dados: CriarProdutos): Promise<Produtos> {
        const [criado] = await banco<Produtos>("produtos")
            .insert({
                nome: dados.nome,
                preco: dados.preco,
                estoque: dados.estoque ?? 0,
                ativo: dados.ativo ?? true,
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: Partial<CriarProdutos>): Promise<Produtos | undefined> {
        const [atualizado] = await banco<Produtos>("produtos").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<Produtos | undefined> {
        const [deletado] = await banco<Produtos>("produtos").where({ id }).delete().returning("*")
        return deletado
    }
}

export const produtosRepository = new ProdutosRepository()
