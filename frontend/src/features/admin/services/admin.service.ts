import { api } from "../../../lib/api";
import type {
  PayloadAtualizarUsuario,
  PayloadNovoBarbeiro,
  PayloadPlano,
  PayloadProduto,
  PayloadServico,
  PlanoAdmin,
  ProdutoAdmin,
  ServicoAdmin,
  UsuarioAdmin,
} from "../types/admin.types";

export async function buscarTodosServicos(): Promise<ServicoAdmin[]> {
  const response = await api.get<ServicoAdmin[]>("/services");
  return response.data;
}

export async function criarServico(
  payload: PayloadServico
): Promise<ServicoAdmin> {
  const response = await api.post<ServicoAdmin>("/services", payload);
  return response.data;
}

export async function atualizarServico(
  id: string,
  payload: Partial<PayloadServico>
): Promise<ServicoAdmin> {
  const response = await api.patch<ServicoAdmin>(`/services/${id}`, payload);
  return response.data;
}

export async function alternarStatusServico(
  id: string,
  ativo: boolean
): Promise<ServicoAdmin> {
  const acao = ativo ? "inativar" : "ativar";
  const response = await api.patch<ServicoAdmin>(`/services/${acao}/${id}`);
  return response.data;
}

export async function excluirServico(id: string): Promise<void> {
  await api.delete(`/services/${id}`);
}

export async function buscarTodosPlanos(): Promise<PlanoAdmin[]> {
  const response = await api.get<PlanoAdmin[]>("/plans");
  return response.data;
}

export async function criarPlano(payload: PayloadPlano): Promise<PlanoAdmin> {
  const response = await api.post<PlanoAdmin>("/plans", payload);
  return response.data;
}

export async function atualizarPlano(
  id: string,
  payload: Partial<PayloadPlano>
): Promise<PlanoAdmin> {
  const response = await api.patch<PlanoAdmin>(`/plans/${id}`, payload);
  return response.data;
}

export async function alternarStatusPlano(
  id: string,
  ativo: boolean
): Promise<PlanoAdmin> {
  const acao = ativo ? "inativar" : "ativar";
  const response = await api.patch<PlanoAdmin>(`/plans/${acao}/${id}`);
  return response.data;
}

export async function excluirPlano(id: string): Promise<void> {
  await api.delete(`/plans/${id}`);
}

export async function buscarTodosProdutos(): Promise<ProdutoAdmin[]> {
  const response = await api.get<ProdutoAdmin[]>("/products");
  return response.data;
}

export async function criarProduto(
  payload: PayloadProduto
): Promise<ProdutoAdmin> {
  const response = await api.post<ProdutoAdmin>("/products", payload);
  return response.data;
}

export async function atualizarProduto(
  id: string,
  payload: Partial<PayloadProduto>
): Promise<ProdutoAdmin> {
  const response = await api.patch<ProdutoAdmin>(`/products/${id}`, payload);
  return response.data;
}

export async function alternarStatusProduto(
  id: string,
  ativo: boolean
): Promise<ProdutoAdmin> {
  const acao = ativo ? "inativar" : "ativar";
  const response = await api.patch<ProdutoAdmin>(`/products/${acao}/${id}`);
  return response.data;
}

export async function excluirProduto(id: string): Promise<void> {
  await api.delete(`/products/${id}`);
}

export async function buscarTodosUsuarios(): Promise<UsuarioAdmin[]> {
  const response = await api.get<UsuarioAdmin[]>("/users/gerenciar");
  return response.data;
}

export async function cadastrarBarbeiro(
  payload: PayloadNovoBarbeiro
): Promise<UsuarioAdmin> {
  const response = await api.post<UsuarioAdmin>("/users/barbeiros", payload);
  return response.data;
}

export async function atualizarUsuario(
  id: string,
  payload: PayloadAtualizarUsuario
): Promise<UsuarioAdmin> {
  const response = await api.patch<UsuarioAdmin>(`/users/${id}`, payload);
  return response.data;
}

export async function alternarStatusUsuario(
  id: string,
  ativo: boolean
): Promise<UsuarioAdmin> {
  const acao = ativo ? "inativar" : "ativar";
  const response = await api.patch<UsuarioAdmin>(`/users/${acao}/${id}`);
  return response.data;
}

export async function excluirUsuario(id: string): Promise<void> {
  await api.delete(`/users/${id}`);
}
