import { useMemo, useState } from "react";
import { isAxiosError } from "axios";
import { Check, Package, X } from "lucide-react";

import type { Agendamento } from "../types/agendamento.types";
import {
  useConcluirAgendamento,
  useProdutos,
} from "../hooks/use-agendamentos";
import {
  formatarDataBR,
  formatarMoeda,
  normalizarHora,
} from "../utils/formatadores";
import { LinhaQuantidadeProduto } from "./LinhaQuantidadeProduto";

interface ModalConcluirAgendamentoProps {
  agendamento: Agendamento;
  aoFechar: () => void;
}

const FORMAS_PAGAMENTO = [
  "Dinheiro",
  "Pix",
  "Cartão de Débito",
  "Cartão de Crédito",
];

export function ModalConcluirAgendamento({
  agendamento,
  aoFechar,
}: ModalConcluirAgendamentoProps) {
  const [quantidades, setQuantidades] = useState<Record<string, number>>({});
  const [formaPagamento, setFormaPagamento] = useState("Pix");

  const { data: produtos = [], isLoading: carregandoProdutos } = useProdutos();
  const { mutate: concluir, isPending, error } = useConcluirAgendamento();

  const produtosDisponiveis = useMemo(
    () => produtos.filter((produto) => Number(produto.estoque) > 0),
    [produtos]
  );

  const itensSelecionados = useMemo(
    () =>
      produtosDisponiveis
        .map((produto) => ({
          produto,
          quantidade: quantidades[produto.id] ?? 0,
        }))
        .filter((entrada) => entrada.quantidade > 0),
    [produtosDisponiveis, quantidades]
  );

  const totalProdutos = useMemo(
    () =>
      itensSelecionados.reduce(
        (soma, entrada) =>
          soma + Number(entrada.produto.preco) * entrada.quantidade,
        0
      ),
    [itensSelecionados]
  );

  const quantidadeProdutos = useMemo(
    () =>
      itensSelecionados.reduce((soma, entrada) => soma + entrada.quantidade, 0),
    [itensSelecionados]
  );

  const valorBase = Number(agendamento.valor || 0);
  const totalFinal = valorBase + totalProdutos;

  function atualizarQuantidade(
    produtoId: string,
    delta: number,
    estoqueMaximo: number
  ) {
    setQuantidades((prev) => {
      const atual = prev[produtoId] ?? 0;
      const proximo = Math.max(0, Math.min(estoqueMaximo, atual + delta));
      return { ...prev, [produtoId]: proximo };
    });
  }

  function handleConfirmar() {
    concluir(
      {
        id: agendamento.id,
        payload: {
          produtos: itensSelecionados.map((entrada) => ({
            produto_id: entrada.produto.id,
            quantidade: entrada.quantidade,
          })),
          forma_pagamento:
            itensSelecionados.length > 0 ? formaPagamento : null,
        },
      },
      { onSuccess: aoFechar }
    );
  }

  const mensagemErro = isAxiosError<{ error?: string; message?: string }>(error)
    ? error.response?.data?.error ??
      error.response?.data?.message ??
      "Erro ao concluir agendamento."
    : error
    ? "Erro ao concluir agendamento."
    : null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-[#ded8cf] shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#ded8cf] flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-[#302a25]">
              Concluir Atendimento
            </h3>
            <p className="text-xs text-[#6e675f]">
              {agendamento.cliente_nome || "Cliente"} •{" "}
              {formatarDataBR(agendamento.data)} às{" "}
              {normalizarHora(agendamento.hora)}
            </p>
          </div>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar"
            className="p-2 rounded-full text-[#6e675f] hover:text-[#302a25] hover:bg-[#f5f2ec] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex flex-col gap-5">
          <div className="rounded-2xl bg-[#faf8f5] border border-[#ded8cf] p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#6e675f] uppercase tracking-wider">
                Serviços do agendamento
              </p>
              <p className="text-sm font-semibold text-[#302a25] mt-0.5">
                {agendamento.servicos && agendamento.servicos.length > 0
                  ? agendamento.servicos.map((s) => s.nome).join(", ")
                  : "Corte / Atendimento"}
              </p>
            </div>
            <span className="text-base font-extrabold text-[#302a25]">
              {formatarMoeda(valorBase)}
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Package size={16} className="text-[#ce6a43]" />
              <h4 className="text-sm font-extrabold text-[#302a25]">
                Produtos levados pelo cliente (opcional)
              </h4>
            </div>

            {carregandoProdutos ? (
              <p className="text-xs text-[#6e675f]">Carregando produtos...</p>
            ) : produtosDisponiveis.length === 0 ? (
              <p className="text-xs text-[#6e675f] rounded-2xl bg-[#faf8f5] border border-[#ded8cf] p-4">
                Nenhum produto ativo em estoque no momento. Você pode concluir
                apenas com o valor dos serviços.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {produtosDisponiveis.map((produto) => (
                  <LinhaQuantidadeProduto
                    key={produto.id}
                    produto={produto}
                    quantidade={quantidades[produto.id] ?? 0}
                    aoAlterarQuantidade={(delta) =>
                      atualizarQuantidade(
                        produto.id,
                        delta,
                        Number(produto.estoque)
                      )
                    }
                  />
                ))}
              </div>
            )}
          </div>

          {itensSelecionados.length > 0 && (
            <div>
              <label
                htmlFor="forma-pagamento"
                className="block text-xs font-bold text-[#6e675f] uppercase tracking-wider mb-1.5"
              >
                Forma de pagamento da venda
              </label>
              <select
                id="forma-pagamento"
                value={formaPagamento}
                onChange={(event) => setFormaPagamento(event.target.value)}
                className="w-full bg-[#faf8f5] border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
              >
                {FORMAS_PAGAMENTO.map((opcao) => (
                  <option key={opcao} value={opcao}>
                    {opcao}
                  </option>
                ))}
              </select>
            </div>
          )}

          {mensagemErro && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
              {mensagemErro}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#ded8cf] bg-[#faf8f5] flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs text-[#6e675f]">
            <span>
              Produtos ({quantidadeProdutos}{" "}
              {quantidadeProdutos === 1 ? "item" : "itens"}):
            </span>
            <span className="font-bold text-[#302a25]">
              {formatarMoeda(totalProdutos)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#302a25]">
              Total Final
            </span>
            <span className="text-xl font-black text-[#ce6a43]">
              {formatarMoeda(totalFinal)}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={aoFechar}
              disabled={isPending}
              className="flex-1 py-2.5 rounded-full border border-[#ded8cf] text-xs font-bold text-[#302a25] hover:border-[#302a25] transition-colors"
            >
              Voltar
            </button>
            <button
              type="button"
              onClick={handleConfirmar}
              disabled={isPending}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors disabled:opacity-60"
            >
              <Check size={14} />
              <span>{isPending ? "Concluindo..." : "Confirmar Conclusão"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
