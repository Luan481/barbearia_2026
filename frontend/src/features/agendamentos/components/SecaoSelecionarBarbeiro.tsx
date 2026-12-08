import { Check, User } from "lucide-react";

import type { OpcaoUsuario } from "../types/agendamento.types";

interface SecaoSelecionarBarbeiroProps {
  barbeiros: OpcaoUsuario[];
  carregando: boolean;
  barbeiroSelecionadoId: string;
  aoSelecionarBarbeiro: (barbeiroId: string) => void;
}

export function SecaoSelecionarBarbeiro({
  barbeiros,
  carregando,
  barbeiroSelecionadoId,
  aoSelecionarBarbeiro,
}: SecaoSelecionarBarbeiroProps) {
  return (
    <section className="bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs">
      <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#302a25] mb-4">
        <User size={16} className="text-[#ce6a43]" />
        <span>1. Escolha o Barbeiro</span>
      </h2>

      {carregando ? (
        <p className="text-xs text-[#6e675f]">Carregando barbeiros...</p>
      ) : barbeiros.length === 0 ? (
        <p className="text-xs text-[#6e675f]">
          Nenhum barbeiro cadastrado no momento.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {barbeiros.map((barbeiro) => {
            const selecionado = barbeiroSelecionadoId === barbeiro.id;
            return (
              <button
                key={barbeiro.id}
                type="button"
                onClick={() => aoSelecionarBarbeiro(barbeiro.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  selecionado
                    ? "bg-[#302a25] text-white border-[#302a25]"
                    : "bg-[#faf8f5] text-[#302a25] border-[#ded8cf] hover:border-[#ce6a43]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">{barbeiro.nome}</span>
                  {selecionado && <Check size={16} className="text-[#ce6a43]" />}
                </div>
                {barbeiro.telefone && (
                  <p
                    className={`text-xs mt-1 ${
                      selecionado ? "text-white/75" : "text-[#6e675f]"
                    }`}
                  >
                    {barbeiro.telefone}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
