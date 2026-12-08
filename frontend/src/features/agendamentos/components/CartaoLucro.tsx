import { useMemo } from "react";
import { DollarSign } from "lucide-react";

import type { ResumoFinanceiro } from "../utils/financeiro";
import { formatarIntervaloCurtoBR } from "../utils/financeiro";
import { formatarDataBR, formatarMoeda } from "../utils/formatadores";

export type PeriodoLucro = "diario" | "semanal" | "mensal";

const OPCOES_PERIODO: Array<{ chave: PeriodoLucro; rotulo: string }> = [
  { chave: "diario", rotulo: "Diário" },
  { chave: "semanal", rotulo: "Semanal" },
  { chave: "mensal", rotulo: "Mensal" },
];

interface CartaoLucroProps {
  financeiro: ResumoFinanceiro;
  dataSelecionada: string;
  periodoLucro: PeriodoLucro;
  aoAlterarPeriodo: (periodo: PeriodoLucro) => void;
}

export function CartaoLucro({
  financeiro,
  dataSelecionada,
  periodoLucro,
  aoAlterarPeriodo,
}: CartaoLucroProps) {
  const financeiroAtivo = useMemo(() => {
    if (periodoLucro === "semanal") {
      return {
        rotuloPeriodo: formatarIntervaloCurtoBR(
          financeiro.inicioSemanaISO,
          financeiro.fimSemanaISO
        ),
        ...financeiro.semanal,
      };
    }
    if (periodoLucro === "mensal") {
      return {
        rotuloPeriodo: financeiro.rotuloMes,
        ...financeiro.mensal,
      };
    }
    return {
      rotuloPeriodo: formatarDataBR(dataSelecionada),
      ...financeiro.diario,
    };
  }, [financeiro, periodoLucro, dataSelecionada]);

  return (
    <div className="lg:col-span-5 rounded-2xl p-5 bg-[#302a25] text-white border border-[#302a25] flex flex-col justify-between gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <DollarSign size={16} className="text-[#ce6a43]" />
          <span className="text-xs font-bold uppercase tracking-wider text-white/80">
            Lucro ({financeiroAtivo.rotuloPeriodo})
          </span>
        </div>

        <div className="inline-flex rounded-full bg-white/10 p-0.5">
          {OPCOES_PERIODO.map((opcao) => {
            const ativo = periodoLucro === opcao.chave;
            return (
              <button
                key={opcao.chave}
                type="button"
                onClick={() => aoAlterarPeriodo(opcao.chave)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                  ativo
                    ? "bg-[#ce6a43] text-white"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {opcao.rotulo}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-2xl sm:text-3xl font-black text-white">
          {formatarMoeda(financeiroAtivo.ganho)}
        </p>
        <div className="text-xs text-white/75 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>
            {financeiroAtivo.quantidadeConcluidos}{" "}
            {financeiroAtivo.quantidadeConcluidos === 1
              ? "concluído"
              : "concluídos"}
          </span>
          <span className="text-[#f1c7b4] font-semibold">
            Previsto: {formatarMoeda(financeiroAtivo.previsto)}
          </span>
          {periodoLucro === "mensal" &&
            financeiro.mensal.quantidadeConcluidos > 0 && (
              <span>
                Ticket médio: {formatarMoeda(financeiro.ticketMedio)}
              </span>
            )}
        </div>
      </div>
    </div>
  );
}
