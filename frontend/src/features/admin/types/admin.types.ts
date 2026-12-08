export interface ServicoAdmin {
  id: string;
  nome: string;
  descricao: string | null;
  duracao: number;
  preco: number;
  ativo: boolean;
}

export interface PayloadServico {
  nome: string;
  descricao?: string | null;
  duracao: number;
  preco: number;
  ativo?: boolean;
}

export interface PlanoAdmin {
  id: string;
  nome: string;
  quantidade_cortes: number;
  preco: number;
  ativo: boolean;
}

export interface PayloadPlano {
  nome: string;
  quantidade_cortes: number;
  preco: number;
  ativo?: boolean;
}

export interface ProdutoAdmin {
  id: string;
  nome: string;
  preco: number;
  estoque: number;
  ativo: boolean;
}

export interface PayloadProduto {
  nome: string;
  preco: number;
  estoque: number;
  ativo?: boolean;
}

export type TipoUsuario = "CLIENTE" | "BARBEIRO" | "ADM";

export interface UsuarioAdmin {
  id: string;
  nome: string;
  email: string;
  telefone: string | null;
  data_nascimento: string | null;
  tipo: string;
  ativo: boolean;
}

export interface PayloadNovoBarbeiro {
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
}

export interface PayloadAtualizarUsuario {
  nome?: string;
  email?: string;
  telefone?: string | null;
  tipo?: string;
  ativo?: boolean;
}
