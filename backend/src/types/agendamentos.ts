export interface AgendamentoServicoResumo {
    id: string
    nome: string
    preco: number
    duracao: number
}

export interface Agendamento {
    id: string
    cliente_id: string
    barbeiro_id: string
    data: string
    hora: string
    status: string
    valor: number
    cliente_nome?: string
    cliente_telefone?: string | null
    barbeiro_nome?: string
    servicos?: AgendamentoServicoResumo[]
}

export interface CriarAgendamento {
    cliente_id: string
    barbeiro_id: string
    data: string
    hora: string
    status?: string
    valor?: number
    servico_ids?: string[]
}

export interface ProdutoConclusao {
    produto_id: string
    quantidade: number
}

export interface ConcluirAgendamento {
    produtos?: ProdutoConclusao[]
    forma_pagamento?: string | null
}

export type AtualizarAgendamento = Partial<Pick<Agendamento, "status" | "valor">>

export interface IntervaloOcupado {
    inicio: string
    fim: string
}
