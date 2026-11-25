import { banco } from "../database/connection"
import { Servico, CriarServico } from "../types/servicos"

class ServicoRepository {
    async getAll(): Promise<Servico[]> {
        return banco<Servico>("servicos").select("*")
    }

    async getById(id: string): Promise<Servico | undefined> {
        const [servico] = await banco<Servico>("servicos").where({ id }).select("*")
        return servico
    }

    async create(dados: CriarServico): Promise<Servico> {
        const [servicoCriado] = await banco<Servico>("servicos")
            .insert({
                nome: dados.nome,
                descricao: dados.descricao ?? null,
                duracao: dados.duracao,
                preco: dados.preco,
                ativo: dados.ativo ?? true,
            })
            .returning("*")

        if (!servicoCriado) {
            throw new Error("O banco não retornou o serviço cadastrado")
        }
        return servicoCriado
    }

    async update(id: string, dados: Partial<CriarServico>): Promise<Servico | undefined> {
        const [servicoAtualizado] = await banco<Servico>("servicos").where({ id }).update(dados).returning("*")
        return servicoAtualizado
    }

    async delete(id: string): Promise<Servico | undefined> {
        const [servicoDeletado] = await banco<Servico>("servicos").where({ id }).delete().returning("*")
        return servicoDeletado
    }

    async ativar(id: string): Promise<Servico | undefined> {
        const [servico] = await banco<Servico>("servicos").where({ id }).update({ ativo: true }).returning("*")
        return servico
    }

    async inativar(id: string): Promise<Servico | undefined> {
        const [servico] = await banco<Servico>("servicos").where({ id }).update({ ativo: false }).returning("*")
        return servico
    }
}

export const servicoRepository = new ServicoRepository()
