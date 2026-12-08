import { Minus, Plus } from "lucide-react";

import type { OpcaoProduto } from "../types/agendamento.types";
import { formatarMoeda } from "../utils/formatadores";

interface LinhaQuantidadeProdutoProps {
  produto: OpcaoProduto;
  quantidade: number;
  aoAlterarQuantidade: (delta: number) => void;
}

export function LinhaQuantidadeProduto({
  produto,
  quantidade,
  aoAlterarQuantidade,
}: LinhaQuantidadeProdutoProps) {
  const estoqueMaximo = Number(produto.estoque);

  return (
    <div
      className={`rounded-2xl border p-3 flex items-center justify-between gap-3 transition-colors ${
        quantidade > 0
          ? "bg-[#faf8f5] border-[#ce6a43]"
          : "bg-white border-[#ded8cf]"
      }`}
    >
      <div className="min-w-0">
        <p className="text-sm font-bold text-[#302a25] truncate">
          {produto.nome}
        </p>
        <p className="text-xs text-[#6e675f]">
          {formatarMoeda(Number(produto.preco))} • Estoque: {produto.estoque}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => aoAlterarQuantidade(-1)}
          disabled={quantidade === 0}
          aria-label={`Remover ${produto.nome}`}
          className="w-7 h-7 rounded-lg border border-[#ded8cf] flex items-center justify-center text-[#302a25] hover:border-[#302a25] disabled:opacity-40"
        >
          <Minus size={13} />
        </button>
        <span className="w-6 text-center text-sm font-extrabold text-[#302a25]">
          {quantidade}
        </span>
        <button
          type="button"
          onClick={() => aoAlterarQuantidade(1)}
          disabled={quantidade >= estoqueMaximo}
          aria-label={`Adicionar ${produto.nome}`}
          className="w-7 h-7 rounded-lg border border-[#ded8cf] flex items-center justify-center text-[#302a25] hover:border-[#ce6a43] disabled:opacity-40"
        >
          <Plus size={13} />
        </button>
      </div>
    </div>
  );
}
