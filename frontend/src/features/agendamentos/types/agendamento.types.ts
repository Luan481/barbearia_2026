export type StatusAgendamento = "AGENDADO" | "CONCLUIDO" | "CANCELADO";

export interface ItemServicoAgendamento {
  id: string;
  nome: string;
  preco: number;
  duracao: number;
}

export interface Agendamento {
  id: string;
  cliente_id: string;
  barbeiro_id: string;
  data: string;
  hora: string;
  status: string;
  valor: number;
  cliente_nome?: string;
  cliente_telefone?: string | null;
  barbeiro_nome?: string;
  servicos?: ItemServicoAgendamento[];
}

export interface CriarAgendamentoPayload {
  cliente_id?: string;
  barbeiro_id: string;
  data: string;
  hora: string;
  servico_ids: string[];
  valor?: number;
}

export interface OpcaoUsuario {
  id: string;
  nome: string;
  email: string;
  telefone: string | null;
  tipo: string;
  ativo: boolean;
}

export interface CriarClienteRapidoPayload {
  nome: string;
  telefone?: string;
  email?: string;
  senha?: string;
}

export interface OpcaoServico {
  id: string;
  nome: string;
  descricao: string | null;
  duracao: number;
  preco: number;
  ativo: boolean;
}

export interface OpcaoProduto {
  id: string;
  nome: string;
  preco: number;
  estoque: number;
  ativo: boolean;
}

export interface ProdutoConclusaoItem {
  produto_id: string;
  quantidade: number;
}

export interface ConcluirAgendamentoPayload {
  produtos: ProdutoConclusaoItem[];
  forma_pagamento?: string | null;
}

export interface ItemVenda {
  id: string;
  venda_id: string;
  produto_id: string;
  quantidade: number;
  preco: number;
}

export interface IntervaloOcupado {
  inicio: string;
  fim: string;
}
