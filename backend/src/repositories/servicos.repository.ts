import { banco } from "../database/connection"
import { Servico, CriarServico } from "../types/servicos"

class ServicoRepository {
    async getAll(): Promise<Servico[]> {
        return banco<Servico>("servicos").select("*")
    }

    async getById(id: string): Promise<Servico | undefined> {
        return banco<Servico>("servicos").where({ id }).first()
    }

    async create(dados: CriarServico): Promise<Servico> {
        const [criado] = await banco<Servico>("servicos")
            .insert({
                nome: dados.nome,
                descricao: dados.descricao ?? null,
                duracao: dados.duracao,
                preco: dados.preco,
                ativo: dados.ativo ?? true,
            })
            .returning("*")
        return criado
    }

    async update(id: string, dados: Partial<CriarServico>): Promise<Servico | undefined> {
        const [atualizado] = await banco<Servico>("servicos").where({ id }).update(dados).returning("*")
        return atualizado
    }

    async delete(id: string): Promise<Servico | undefined> {
        const [deletado] = await banco<Servico>("servicos").where({ id }).delete().returning("*")
        return deletado
    }
}

export const servicoRepository = new ServicoRepository()
