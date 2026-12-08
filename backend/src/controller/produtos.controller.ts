import { Request, Response } from "express"
import { produtosService } from "../services/produtos.service"
import { Produtos, CriarProdutos } from "../types/produtos"

class ProdutosController {
    async getAll(req: Request, res: Response<Produtos[] | { error: string }>): Promise<Response> {
        try {
            const produtos = await produtosService.getAll()
            return res.status(200).json(produtos)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao buscar produtos" })
        }
    }

    async create(req: Request<{}, {}, CriarProdutos>, res: Response<Produtos | { error: string }>): Promise<Response> {
        try {
            const produto = await produtosService.create(req.body)
            return res.status(201).json(produto)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao cadastrar produto" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response<Produtos | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const produto = await produtosService.getById(id)
            if (!produto) {
                return res.status(404).json({ error: "Produto não encontrado" })
            }
            return res.status(200).json(produto)
        } catch (error) {
            console.error(error)
            return res.status(404).json({ error: "Produto não encontrado" })
        }
    }

    async update(req: Request<{ id: string }, {}, Partial<CriarProdutos>>, res: Response<Produtos | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const produto = await produtosService.update(id, req.body)
            if (!produto) {
                return res.status(404).json({ error: "Produto não encontrado" })
            }
            return res.status(200).json(produto)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao atualizar produto" })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response<Produtos | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const produto = await produtosService.delete(id)
            if (!produto) {
                return res.status(404).json({ error: "Produto não encontrado" })
            }
            return res.status(200).json(produto)
        } catch (error: any) {
            console.error(error)
            if (error?.code === "23503") {
                return res.status(409).json({ error: "Este produto possui vendas vinculadas. Inative-o em vez de excluir." })
            }
            return res.status(500).json({ error: "Erro ao deletar produto" })
        }
    }

    async ativar(req: Request<{ id: string }>, res: Response<Produtos | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const produto = await produtosService.ativar(id)
            if (!produto) {
                return res.status(404).json({ error: "Produto não encontrado" })
            }
            return res.status(200).json(produto)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao ativar produto" })
        }
    }

    async inativar(req: Request<{ id: string }>, res: Response<Produtos | { error: string }>): Promise<Response> {
        try {
            const { id } = req.params
            const produto = await produtosService.inativar(id)
            if (!produto) {
                return res.status(404).json({ error: "Produto não encontrado" })
            }
            return res.status(200).json(produto)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ error: "Erro ao inativar produto" })
        }
    }
}

export const produtosController = new ProdutosController()
