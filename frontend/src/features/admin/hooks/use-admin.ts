import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  alternarStatusPlano,
  alternarStatusProduto,
  alternarStatusServico,
  alternarStatusUsuario,
  atualizarPlano,
  atualizarProduto,
  atualizarServico,
  atualizarUsuario,
  buscarTodosPlanos,
  buscarTodosProdutos,
  buscarTodosServicos,
  buscarTodosUsuarios,
  cadastrarBarbeiro,
  criarPlano,
  criarProduto,
  criarServico,
  excluirPlano,
  excluirProduto,
  excluirServico,
  excluirUsuario,
} from "../services/admin.service";
import type {
  PayloadAtualizarUsuario,
  PayloadPlano,
  PayloadProduto,
  PayloadServico,
} from "../types/admin.types";

const TEMPO_CACHE = 6 * 60 * 1000;

export function useServicosAdmin() {
  return useQuery({
    queryKey: ["admin", "servicos"],
    queryFn: buscarTodosServicos,
    staleTime: TEMPO_CACHE,
  });
}

export function useCriarServico() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: criarServico,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "servicos"] });
      queryClient.invalidateQueries({ queryKey: ["servicos"] });
    },
  });
}

export function useAtualizarServico() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<PayloadServico>;
    }) => atualizarServico(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "servicos"] });
      queryClient.invalidateQueries({ queryKey: ["servicos"] });
    },
  });
}

export function useAlternarStatusServico() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ativo }: { id: string; ativo: boolean }) =>
      alternarStatusServico(id, ativo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "servicos"] });
      queryClient.invalidateQueries({ queryKey: ["servicos"] });
    },
  });
}

export function useExcluirServico() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: excluirServico,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "servicos"] });
      queryClient.invalidateQueries({ queryKey: ["servicos"] });
    },
  });
}

export function usePlanosAdmin() {
  return useQuery({
    queryKey: ["admin", "planos"],
    queryFn: buscarTodosPlanos,
    staleTime: TEMPO_CACHE,
  });
}

export function useCriarPlano() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: criarPlano,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "planos"] });
    },
  });
}

export function useAtualizarPlano() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<PayloadPlano>;
    }) => atualizarPlano(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "planos"] });
    },
  });
}

export function useAlternarStatusPlano() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ativo }: { id: string; ativo: boolean }) =>
      alternarStatusPlano(id, ativo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "planos"] });
    },
  });
}

export function useExcluirPlano() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: excluirPlano,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "planos"] });
    },
  });
}

export function useProdutosAdmin() {
  return useQuery({
    queryKey: ["admin", "produtos"],
    queryFn: buscarTodosProdutos,
    staleTime: TEMPO_CACHE,
  });
}

export function useCriarProduto() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: criarProduto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "produtos"] });
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
    },
  });
}

export function useAtualizarProduto() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<PayloadProduto>;
    }) => atualizarProduto(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "produtos"] });
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
    },
  });
}

export function useAlternarStatusProduto() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ativo }: { id: string; ativo: boolean }) =>
      alternarStatusProduto(id, ativo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "produtos"] });
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
    },
  });
}

export function useExcluirProduto() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: excluirProduto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "produtos"] });
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
    },
  });
}

export function useUsuariosAdmin() {
  return useQuery({
    queryKey: ["admin", "usuarios"],
    queryFn: buscarTodosUsuarios,
    staleTime: TEMPO_CACHE,
  });
}

export function useCadastrarBarbeiro() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: cadastrarBarbeiro,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] });
      queryClient.invalidateQueries({ queryKey: ["barbeiros"] });
    },
  });
}

export function useAtualizarUsuario() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: PayloadAtualizarUsuario;
    }) => atualizarUsuario(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] });
      queryClient.invalidateQueries({ queryKey: ["barbeiros"] });
      queryClient.invalidateQueries({ queryKey: ["clientes"] });
    },
  });
}

export function useAlternarStatusUsuario() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ativo }: { id: string; ativo: boolean }) =>
      alternarStatusUsuario(id, ativo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] });
      queryClient.invalidateQueries({ queryKey: ["barbeiros"] });
      queryClient.invalidateQueries({ queryKey: ["clientes"] });
    },
  });
}

export function useExcluirUsuario() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: excluirUsuario,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] });
      queryClient.invalidateQueries({ queryKey: ["barbeiros"] });
      queryClient.invalidateQueries({ queryKey: ["clientes"] });
    },
  });
}
