import type { Knex } from "knex"
import { banco } from "../database/connection"
import {
    Agendamento,
    AgendamentoServicoResumo,
    AtualizarAgendamento,
    CriarAgendamento,
} from "../types/agendamentos"
import { Produtos } from "../types/produtos"
import { Servico } from "../types/servicos"
import { criarErro } from "../utils/erros"

class AgendamentoRepository {
    private baseQuery() {
        return banco("agendamentos as a")
            .leftJoin("usuarios as c", "a.cliente_id", "c.id")
            .leftJoin("usuarios as b", "a.barbeiro_id", "b.id")
            .select(
                "a.id",
                "a.cliente_id",
                "a.barbeiro_id",
                banco.raw("TO_CHAR(a.data, 'YYYY-MM-DD') as data"),
                banco.raw("TO_CHAR(a.hora, 'HH24:MI') as hora"),
                "a.status",
                "a.valor",
                "c.nome as cliente_nome",
                "c.telefone as cliente_telefone",
                "b.nome as barbeiro_nome"
            )
    }

    private async anexarServicos(agendamentos: Agendamento[]): Promise<Agendamento[]> {
        const itens = await banco("agendamento_servicos as ags")
            .join("servicos as s", "ags.servico_id", "s.id")
            .whereIn("ags.agendamento_id", agendamentos.map((ag) => ag.id))
            .select("ags.agendamento_id", "s.id", "s.nome", "ags.preco", "s.duracao")

        const servicosPorAgendamento = new Map<string, AgendamentoServicoResumo[]>()
        for (const { agendamento_id, id, nome, preco, duracao } of itens) {
            const servicos = servicosPorAgendamento.get(agendamento_id) ?? []
            servicos.push({ id, nome, preco: Number(preco), duracao: Number(duracao) })
            servicosPorAgendamento.set(agendamento_id, servicos)
        }

        return agendamentos.map((ag) => ({
            ...ag,
            valor: Number(ag.valor),
            servicos: servicosPorAgendamento.get(ag.id) ?? [],
        }))
    }

    async getAll(clienteId?: string): Promise<Agendamento[]> {
        const query = this.baseQuery().orderBy(["a.data", "a.hora"])
        if (clienteId) query.where("a.cliente_id", clienteId)
        return this.anexarServicos(await query)
    }

    async getById(id: string): Promise<Agendamento | undefined> {
        const [agendamento] = await this.anexarServicos(await this.baseQuery().where("a.id", id))
        return agendamento
    }

    async getAgendamentosDoDia(
        barbeiroId: string,
        data: string,
        db: Knex = banco
    ): Promise<Array<{ hora: string, duracao: number }>> {
        return db("agendamentos as a")
            .leftJoin("agendamento_servicos as ags", "ags.agendamento_id", "a.id")
            .leftJoin("servicos as s", "ags.servico_id", "s.id")
            .where({ "a.barbeiro_id": barbeiroId, "a.data": data })
            .whereRaw("UPPER(a.status) <> 'CANCELADO'")
            .groupBy("a.id", "a.hora")
            .select(
                db.raw("TO_CHAR(a.hora, 'HH24:MI') as hora"),
                db.raw("COALESCE(SUM(s.duracao), 0)::int as duracao")
            )
    }

    async getHorariosBloqueados(barbeiroId: string, data: string, db: Knex = banco): Promise<string[]> {
        const linhas = await db("horarios")
            .where({ barbeiro_id: barbeiroId, data, disponivel: false })
            .select(db.raw("TO_CHAR(hora, 'HH24:MI') as hora"))
        return linhas.map((linha) => linha.hora)
    }

    async getServicosAtivos(ids: string[]): Promise<Servico[]> {
        return banco("servicos").whereIn("id", ids).where({ ativo: true })
    }

    async create(
        dados: CriarAgendamento,
        servicos: Servico[],
        validarConflito: (trx: Knex.Transaction) => Promise<void>
    ): Promise<string> {
        const { cliente_id, barbeiro_id, data, hora } = dados
        const somaServicos = servicos.reduce((total, servico) => total + Number(servico.preco), 0)

        return banco.transaction(async (trx) => {
            await trx.raw("SELECT pg_advisory_xact_lock(hashtext(?))", [`agenda:${barbeiro_id}:${data}`])
            await validarConflito(trx)

            const [{ id }] = await trx("agendamentos")
                .insert({
                    cliente_id,
                    barbeiro_id,
                    data,
                    hora,
                    status: dados.status ?? "AGENDADO",
                    valor: dados.valor ?? somaServicos,
                })
                .returning("id")

            await trx("agendamento_servicos").insert(
                servicos.map((servico) => ({
                    agendamento_id: id,
                    servico_id: servico.id,
                    preco: servico.preco,
                }))
            )

            await trx("horarios").where({ barbeiro_id, data, hora }).update({ disponivel: false })
            return id
        })
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<Agendamento | undefined> {
        const [atualizado] = await banco("agendamentos").where({ id }).update(dados).returning("*")
        if (!atualizado) return undefined

        if (dados.status?.toUpperCase() === "CANCELADO") {
            const { barbeiro_id, data, hora } = atualizado
            await banco("horarios").where({ barbeiro_id, data, hora }).update({ disponivel: true })
        }
        return this.getById(id)
    }

    async conclude(
        id: string,
        quantidades: Map<string, number>,
        formaPagamento: string | null = null
    ): Promise<void> {
        await banco.transaction(async (trx) => {
            const agendamento = await trx<Agendamento>("agendamentos").where({ id }).first()

            if (!agendamento) {
                throw criarErro("NotFoundError", "Agendamento não encontrado")
            }
            if (agendamento.status.toUpperCase() !== "AGENDADO") {
                throw criarErro("ValidationError", "Apenas agendamentos em aberto podem ser concluídos.")
            }

            const valorProdutos =
                quantidades.size > 0
                    ? await this.registrarVenda(trx, agendamento.cliente_id, quantidades, formaPagamento)
                    : 0

            await trx("agendamentos")
                .where({ id })
                .update({ status: "CONCLUIDO", valor: Number(agendamento.valor) + valorProdutos })
        })
    }

    private async registrarVenda(
        trx: Knex.Transaction,
        clienteId: string,
        quantidades: Map<string, number>,
        formaPagamento: string | null
    ): Promise<number> {
        const produtos = await trx<Produtos>("produtos")
            .whereIn("id", [...quantidades.keys()])
            .where({ ativo: true })

        const itens = [...quantidades].map(([produto_id, quantidade]) => {
            const produto = produtos.find((p) => p.id === produto_id)
            if (!produto) {
                throw criarErro("ValidationError", "Produto não encontrado ou inativo.")
            }
            if (produto.estoque < quantidade) {
                throw criarErro("ValidationError", `Estoque insuficiente para ${produto.nome}.`)
            }
            return { produto_id, quantidade, preco: Number(produto.preco) }
        })
        const valorTotal = itens.reduce((total, item) => total + item.preco * item.quantidade, 0)

        const [venda] = await trx("vendas")
            .insert({ cliente_id: clienteId, valor_total: valorTotal, forma_pagamento: formaPagamento })
            .returning("id")

        await trx("venda_itens").insert(itens.map((item) => ({ ...item, venda_id: venda.id })))

        for (const { produto_id, quantidade } of itens) {
            await trx("produtos").where({ id: produto_id }).decrement("estoque", quantidade)
        }
        return valorTotal
    }

    async delete(id: string): Promise<Agendamento | undefined> {
        await banco("agendamento_servicos").where({ agendamento_id: id }).delete()
        const [deletado] = await banco("agendamentos").where({ id }).delete().returning("*")
        return deletado
    }
}

export const agendamentoRepository = new AgendamentoRepository()
