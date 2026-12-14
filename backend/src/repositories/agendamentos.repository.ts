import type { Knex } from "knex"
import { banco } from "../database/connection"
import {
    Agendamento,
    AgendamentoServicoResumo,
    AtualizarAgendamento,
    ConcluirAgendamento,
    CriarAgendamento,
} from "../types/agendamentos"
import { Produtos } from "../types/produtos"
import { Servico } from "../types/servicos"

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

    private async attachServices(agendamentos: Agendamento[]): Promise<Agendamento[]> {
        if (agendamentos.length === 0) return []

        const ids = agendamentos.map((item) => item.id)
        const itens = await banco("agendamento_servicos as ags")
            .join("servicos as s", "ags.servico_id", "s.id")
            .whereIn("ags.agendamento_id", ids)
            .select(
                "ags.agendamento_id",
                "s.id",
                "s.nome",
                "ags.preco",
                "s.duracao"
            )

        const mapa = new Map<string, AgendamentoServicoResumo[]>()
        for (const item of itens) {
            const lista = mapa.get(item.agendamento_id) ?? []
            lista.push({
                id: item.id,
                nome: item.nome,
                preco: Number(item.preco),
                duracao: Number(item.duracao),
            })
            mapa.set(item.agendamento_id, lista)
        }

        return agendamentos.map((ag) => ({
            ...ag,
            valor: Number(ag.valor),
            servicos: mapa.get(ag.id) ?? [],
        }))
    }

    async getAll(clienteId?: string): Promise<Agendamento[]> {
        const query = this.baseQuery()
            .orderBy("a.data", "asc")
            .orderBy("a.hora", "asc")

        if (clienteId) {
            query.where("a.cliente_id", clienteId)
        }

        const registros = await query
        return this.attachServices(registros)
    }

    async getById(id: string): Promise<Agendamento | undefined> {
        const [agendamento] = await this.baseQuery().where("a.id", id)
        if (!agendamento) return undefined
        const [detalhado] = await this.attachServices([agendamento])
        return detalhado
    }

    /**
     * Agendamentos ativos do barbeiro no dia, com a duração total (soma dos serviços).
     * duracao = 0 quando o agendamento não tem serviços vinculados.
     */
    async getAgendamentosDoDia(
        barbeiroId: string,
        data: string,
        db: Knex | Knex.Transaction = banco
    ): Promise<Array<{ hora: string; duracao: number }>> {
        const linhas = await db("agendamentos as a")
            .leftJoin("agendamento_servicos as ags", "ags.agendamento_id", "a.id")
            .leftJoin("servicos as s", "ags.servico_id", "s.id")
            .where({ "a.barbeiro_id": barbeiroId, "a.data": data })
            .whereRaw("UPPER(a.status) <> 'CANCELADO'")
            .groupBy("a.id", "a.hora")
            .select(
                db.raw("TO_CHAR(a.hora, 'HH24:MI') as hora"),
                db.raw("COALESCE(SUM(s.duracao), 0)::int as duracao")
            )

        return linhas.map((linha: { hora: string; duracao: number | string }) => ({
            hora: linha.hora,
            duracao: Number(linha.duracao),
        }))
    }

    /** Horários bloqueados manualmente para o barbeiro no dia. */
    async getHorariosBloqueados(
        barbeiroId: string,
        data: string,
        db: Knex | Knex.Transaction = banco
    ): Promise<string[]> {
        const linhas = await db("horarios")
            .where({ barbeiro_id: barbeiroId, data, disponivel: false })
            .select(db.raw("TO_CHAR(hora, 'HH24:MI') as hora"))

        return linhas.map((linha: { hora: string }) => linha.hora)
    }

    async getServicosAtivos(ids: string[]): Promise<Servico[]> {
        if (ids.length === 0) return []
        return banco<Servico>("servicos").whereIn("id", ids).andWhere({ ativo: true }).select("*")
    }

    /**
     * Cria o agendamento numa transação. Antes de inserir, trava a agenda do
     * barbeiro naquele dia (advisory lock do Postgres, liberado no fim da
     * transação) e chama `validarAntesDeInserir`. Assim, dois pedidos ao mesmo
     * tempo para o mesmo barbeiro/dia são processados um depois do outro, e o
     * segundo já enxerga o agendamento do primeiro na checagem de conflito.
     */
    async create(
        dados: CriarAgendamento,
        validarAntesDeInserir?: (trx: Knex.Transaction) => Promise<void>
    ): Promise<Agendamento> {
        const createdId = await banco.transaction(async (trx) => {
            await trx.raw("SELECT pg_advisory_xact_lock(hashtext(?))", [
                `agenda:${dados.barbeiro_id}:${dados.data}`,
            ])

            if (validarAntesDeInserir) {
                await validarAntesDeInserir(trx)
            }

            let servicosSelecionados: Servico[] = []
            let valorFinal = dados.valor ?? 0

            if (dados.servico_ids && dados.servico_ids.length > 0) {
                servicosSelecionados = await trx<Servico>("servicos")
                    .whereIn("id", dados.servico_ids)
                    .select("*")

                if (dados.valor === undefined) {
                    valorFinal = servicosSelecionados.reduce(
                        (total, servico) => total + Number(servico.preco),
                        0
                    )
                }
            }

            const [agendamentoCriado] = await trx<Agendamento>("agendamentos")
                .insert({
                    cliente_id: dados.cliente_id,
                    barbeiro_id: dados.barbeiro_id,
                    data: dados.data,
                    hora: dados.hora,
                    status: dados.status ?? "AGENDADO",
                    valor: valorFinal,
                })
                .returning("id")

            if (!agendamentoCriado) {
                throw new Error("O banco não retornou o agendamento cadastrado")
            }

            if (servicosSelecionados.length > 0) {
                await trx("agendamento_servicos").insert(
                    servicosSelecionados.map((servico) => ({
                        agendamento_id: agendamentoCriado.id,
                        servico_id: servico.id,
                        preco: Number(servico.preco),
                    }))
                )
            }

            await trx("horarios")
                .where({
                    barbeiro_id: dados.barbeiro_id,
                    data: dados.data,
                    hora: dados.hora,
                })
                .update({ disponivel: false })

            return agendamentoCriado.id
        })

        const detalhado = await this.getById(createdId)
        if (!detalhado) {
            throw new Error("O banco não retornou o agendamento cadastrado")
        }
        return detalhado
    }

    async update(id: string, dados: AtualizarAgendamento): Promise<Agendamento | undefined> {
        const [agendamentoAtualizado] = await banco<Agendamento>("agendamentos")
            .where({ id })
            .update(dados)
            .returning("*")

        if (!agendamentoAtualizado) return undefined

        if (dados.status?.toUpperCase() === "CANCELADO") {
            await banco("horarios")
                .where({
                    barbeiro_id: agendamentoAtualizado.barbeiro_id,
                    data: agendamentoAtualizado.data,
                    hora: agendamentoAtualizado.hora,
                })
                .update({ disponivel: true })
        }

        return this.getById(id)
    }

    async conclude(id: string, dados: ConcluirAgendamento): Promise<Agendamento> {
        const requestedItems = new Map<string, number>()
        for (const item of dados.produtos ?? []) {
            if (!item.produto_id || !Number.isInteger(item.quantidade) || item.quantidade <= 0) {
                const err = new Error("Quantidade inválida para produto.")
                err.name = "ValidationError"
                throw err
            }
            requestedItems.set(
                item.produto_id,
                (requestedItems.get(item.produto_id) ?? 0) + item.quantidade
            )
        }

        await banco.transaction(async (trx) => {
            const agendamento = await trx<Agendamento>("agendamentos")
                .where({ id })
                .first("*")

            if (!agendamento) {
                const err = new Error("Agendamento não encontrado")
                err.name = "NotFoundError"
                throw err
            }

            if (agendamento.status.toUpperCase() !== "AGENDADO") {
                const err = new Error("Apenas agendamentos em aberto podem ser concluídos.")
                err.name = "ValidationError"
                throw err
            }

            let valorProdutos = 0

            if (requestedItems.size > 0) {
                const produtoIds = Array.from(requestedItems.keys())
                const produtos = await trx<Produtos>("produtos")
                    .whereIn("id", produtoIds)
                    .select("*")

                const produtoMap = new Map(produtos.map((p) => [p.id, p]))
                const itensVenda: Array<{
                    produto_id: string
                    quantidade: number
                    preco: number
                }> = []

                for (const [produtoId, quantidade] of requestedItems.entries()) {
                    const produto = produtoMap.get(produtoId)
                    if (!produto || !produto.ativo) {
                        const err = new Error("Produto não encontrado ou inativo.")
                        err.name = "ValidationError"
                        throw err
                    }
                    if (Number(produto.estoque) < quantidade) {
                        const err = new Error(`Estoque insuficiente para ${produto.nome}.`)
                        err.name = "ValidationError"
                        throw err
                    }

                    const precoUnitario = Number(produto.preco)
                    valorProdutos += precoUnitario * quantidade
                    itensVenda.push({
                        produto_id: produto.id,
                        quantidade,
                        preco: precoUnitario,
                    })
                }

                const [vendaCriada] = await trx("vendas")
                    .insert({
                        cliente_id: agendamento.cliente_id,
                        valor_total: valorProdutos,
                        forma_pagamento: dados.forma_pagamento ?? null,
                    })
                    .returning("id")

                if (!vendaCriada) {
                    throw new Error("Não foi possível registrar a venda.")
                }

                await trx("venda_itens").insert(
                    itensVenda.map((item) => ({
                        venda_id: vendaCriada.id,
                        produto_id: item.produto_id,
                        quantidade: item.quantidade,
                        preco: item.preco,
                    }))
                )

                for (const item of itensVenda) {
                    await trx("produtos")
                        .where({ id: item.produto_id })
                        .decrement("estoque", item.quantidade)
                }
            }

            const novoValor = Number(agendamento.valor || 0) + valorProdutos

            await trx("agendamentos")
                .where({ id })
                .update({
                    status: "CONCLUIDO",
                    valor: novoValor,
                })
        })

        const atualizado = await this.getById(id)
        if (!atualizado) {
            throw new Error("Agendamento não encontrado")
        }
        return atualizado
    }

    async delete(id: string): Promise<Agendamento | undefined> {
        await banco("agendamento_servicos").where({ agendamento_id: id }).delete()
        const [agendamentoDeletado] = await banco<Agendamento>("agendamentos")
            .where({ id })
            .delete()
            .returning("*")
        return agendamentoDeletado
    }
}

export const agendamentoRepository = new AgendamentoRepository()
