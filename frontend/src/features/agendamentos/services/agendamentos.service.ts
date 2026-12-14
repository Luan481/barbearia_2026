import { api } from "../../../lib/api";
import type {
  Agendamento,
  ConcluirAgendamentoPayload,
  CriarAgendamentoPayload,
  CriarClienteRapidoPayload,
  IntervaloOcupado,
  ItemVenda,
  OpcaoProduto,
  OpcaoServico,
  OpcaoUsuario,
  StatusAgendamento,
} from "../types/agendamento.types";

export async function buscarAgendamentos(): Promise<Agendamento[]> {
  const response = await api.get<Agendamento[]>("/appointments");
  return response.data;
}

export async function criarAgendamento(
  payload: CriarAgendamentoPayload
): Promise<Agendamento> {
  const response = await api.post<Agendamento>("/appointments", payload);
  return response.data;
}

export async function atualizarStatusAgendamento(
  id: string,
  status: StatusAgendamento
): Promise<Agendamento> {
  const response = await api.patch<Agendamento>(`/appointments/${id}`, {
    status,
  });
  return response.data;
}

export async function concluirAgendamento(
  id: string,
  payload: ConcluirAgendamentoPayload
): Promise<Agendamento> {
  const response = await api.post<Agendamento>(
    `/appointments/${id}/concluir`,
    payload
  );
  return response.data;
}

export async function buscarProdutos(): Promise<OpcaoProduto[]> {
  const response = await api.get<OpcaoProduto[]>("/products");
  return response.data.filter((item) => item.ativo);
}

export async function buscarItensVenda(): Promise<ItemVenda[]> {
  const response = await api.get<ItemVenda[]>("/sale-items");
  return response.data;
}

export async function buscarHorariosOcupados(
  barbeiroId: string,
  data: string
): Promise<IntervaloOcupado[]> {
  const response = await api.get<IntervaloOcupado[]>("/appointments/ocupados", {
    params: { barbeiro_id: barbeiroId, data },
  });
  return response.data;
}

export async function buscarServicos(): Promise<OpcaoServico[]> {
  const response = await api.get<OpcaoServico[]>("/services");
  return response.data.filter((item) => item.ativo);
}

export async function buscarBarbeiros(): Promise<OpcaoUsuario[]> {
  const response = await api.get<OpcaoUsuario[]>("/users/barbeiros");
  return response.data;
}

export async function buscarClientes(): Promise<OpcaoUsuario[]> {
  const response = await api.get<OpcaoUsuario[]>("/users/clientes");
  return response.data;
}

export async function criarClienteRapido(
  payload: CriarClienteRapidoPayload
): Promise<OpcaoUsuario> {
  const response = await api.post<OpcaoUsuario>("/users/clientes", payload);
  return response.data;
}
