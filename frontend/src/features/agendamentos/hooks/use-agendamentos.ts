import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  atualizarStatusAgendamento,
  buscarAgendamentos,
  buscarBarbeiros,
  buscarClientes,
  buscarHorariosOcupados,
  buscarItensVenda,
  buscarProdutos,
  buscarServicos,
  concluirAgendamento,
  criarAgendamento,
  criarClienteRapido,
} from "../services/agendamentos.service";
import type {
  ConcluirAgendamentoPayload,
  StatusAgendamento,
} from "../types/agendamento.types";

export const CHAVE_AGENDAMENTOS = ["agendamentos"];
const TEMPO_CACHE = 6 * 60 * 1000; // 6 minutos de cache

export function useAgendamentos() {
  return useQuery({
    queryKey: CHAVE_AGENDAMENTOS,
    queryFn: buscarAgendamentos,
    staleTime: TEMPO_CACHE,
  });
}

export function useServicos() {
  return useQuery({
    queryKey: ["servicos"],
    queryFn: buscarServicos,
    staleTime: TEMPO_CACHE,
  });
}

export function useProdutos(habilitado = true) {
  return useQuery({
    queryKey: ["produtos"],
    queryFn: buscarProdutos,
    enabled: habilitado,
    staleTime: TEMPO_CACHE,
  });
}

export function useItensVenda(habilitado = true) {
  return useQuery({
    queryKey: ["itens-venda"],
    queryFn: buscarItensVenda,
    enabled: habilitado,
    staleTime: TEMPO_CACHE,
  });
}

export function useBarbeiros() {
  return useQuery({
    queryKey: ["barbeiros"],
    queryFn: buscarBarbeiros,
    staleTime: TEMPO_CACHE,
  });
}

export function useClientes(habilitado = true) {
  return useQuery({
    queryKey: ["clientes"],
    queryFn: buscarClientes,
    enabled: habilitado,
    staleTime: TEMPO_CACHE,
  });
}

export function useCriarClienteRapido() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: criarClienteRapido,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clientes"] });
    },
  });
}

export function useHorariosOcupados(barbeiroId: string, data: string) {
  return useQuery({
    queryKey: ["horarios-ocupados", barbeiroId, data],
    queryFn: () => buscarHorariosOcupados(barbeiroId, data),
    enabled: Boolean(barbeiroId && data),
    staleTime: TEMPO_CACHE,
  });
}

export function useCriarAgendamento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: criarAgendamento,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CHAVE_AGENDAMENTOS });
      queryClient.invalidateQueries({ queryKey: ["horarios-ocupados"] });
    },
  });
}

export function useAtualizarStatusAgendamento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: StatusAgendamento }) =>
      atualizarStatusAgendamento(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CHAVE_AGENDAMENTOS });
      queryClient.invalidateQueries({ queryKey: ["horarios-ocupados"] });
    },
  });
}

export function useConcluirAgendamento() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: ConcluirAgendamentoPayload;
    }) => concluirAgendamento(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CHAVE_AGENDAMENTOS });
      queryClient.invalidateQueries({ queryKey: ["horarios-ocupados"] });
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
      queryClient.invalidateQueries({ queryKey: ["itens-venda"] });
    },
  });
}
