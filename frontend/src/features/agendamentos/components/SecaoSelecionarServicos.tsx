import { Check, Scissors } from "lucide-react";

import type { OpcaoServico } from "../types/agendamento.types";
import { formatarMoeda } from "../utils/formatadores";

interface SecaoSelecionarServicosProps {
  servicos: OpcaoServico[];
  carregando: boolean;
  servicosSelecionadosIds: string[];
  aoAlternarServico: (servicoId: string) => void;
}

export function SecaoSelecionarServicos({
  servicos,
  carregando,
  servicosSelecionadosIds,
  aoAlternarServico,
}: SecaoSelecionarServicosProps) {
  return (
    <section className="bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs">
      <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#302a25] mb-4">
        <Scissors size={16} className="text-[#ce6a43]" />
        <span>2. Escolha os Serviços</span>
      </h2>

      {carregando ? (
        <p className="text-xs text-[#6e675f]">Carregando serviços...</p>
      ) : servicos.length === 0 ? (
        <p className="text-xs text-[#6e675f]">
          Nenhum serviço ativo cadastrado no momento.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {servicos.map((servico) => {
            const selecionado = servicosSelecionadosIds.includes(servico.id);
            return (
              <button
                key={servico.id}
                type="button"
                onClick={() => aoAlternarServico(servico.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                  selecionado
                    ? "bg-[#faf8f5] border-[#ce6a43] ring-2 ring-[#ce6a43]/20"
                    : "bg-[#faf8f5] border-[#ded8cf] hover:border-[#ce6a43]"
                }`}
              >
                <div>
                  <div className="font-bold text-sm text-[#302a25]">
                    {servico.nome}
                  </div>
                  {servico.descricao && (
                    <p className="text-xs text-[#6e675f] mt-0.5">
                      {servico.descricao}
                    </p>
                  )}
                  <p className="text-xs font-semibold text-[#6e675f] mt-2">
                    {servico.duracao} min •{" "}
                    <span className="text-[#302a25]">
                      {formatarMoeda(Number(servico.preco))}
                    </span>
                  </p>
                </div>

                <div
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                    selecionado
                      ? "bg-[#ce6a43] border-[#ce6a43] text-white"
                      : "bg-white border-[#ded8cf]"
                  }`}
                >
                  {selecionado && <Check size={13} />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
