import { banco } from "../database/connection"
import { Produtos, CriarProdutos } from "../types/produtos"

class ProdutosRepository {
    async getAll(): Promise<Produtos[]> {
        return banco<Produtos>("produtos").select("*")
    }

    async getById(id: string): Promise<Produtos | undefined> {
        const [produto] = await banco<Produtos>("produtos").where({ id }).select("*")
        return produto
    }

    async create(dados: CriarProdutos): Promise<Produtos> {
        const [produtoCriado] = await banco<Produtos>("produtos")
            .insert({
                nome: dados.nome,
                preco: dados.preco,
                estoque: dados.estoque ?? 0,
                ativo: dados.ativo ?? true,
            })
            .returning("*")

        if (!produtoCriado) {
            throw new Error("O banco não retornou o produto cadastrado")
        }
        return produtoCriado
    }

    async update(id: string, dados: Partial<CriarProdutos>): Promise<Produtos | undefined> {
        const [produtoAtualizado] = await banco<Produtos>("produtos").where({ id }).update(dados).returning("*")
        return produtoAtualizado
    }

    async delete(id: string): Promise<Produtos | undefined> {
        const [produtoDeletado] = await banco<Produtos>("produtos").where({ id }).delete().returning("*")
        return produtoDeletado
    }

    async ativar(id: string): Promise<Produtos | undefined> {
        const [produto] = await banco<Produtos>("produtos").where({ id }).update({ ativo: true }).returning("*")
        return produto
    }

    async inativar(id: string): Promise<Produtos | undefined> {
        const [produto] = await banco<Produtos>("produtos").where({ id }).update({ ativo: false }).returning("*")
        return produto
    }
}

export const produtosRepository = new ProdutosRepository()
