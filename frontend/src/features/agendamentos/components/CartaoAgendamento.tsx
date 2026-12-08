import { Check, Clock, Phone, Scissors, User, X } from "lucide-react";

import type { Agendamento } from "../types/agendamento.types";
import { formatarMoeda, normalizarHora } from "../utils/formatadores";

interface CartaoAgendamentoProps {
  agendamento: Agendamento;
  ehBarbeiro: boolean;
  aoCancelar?: (id: string) => void;
  aoConcluir?: (agendamento: Agendamento) => void;
  atualizando?: boolean;
}

function obterBadgeStatus(status: string) {
  const maiusculo = status.toUpperCase();
  if (maiusculo === "CONCLUIDO") {
    return {
      rotulo: "Concluído",
      classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
    };
  }
  if (maiusculo === "CANCELADO") {
    return {
      rotulo: "Cancelado",
      classes: "bg-red-50 text-red-700 border-red-200",
    };
  }
  return {
    rotulo: "Agendado",
    classes: "bg-[#faf8f5] text-[#ce6a43] border-[#ce6a43]/30",
  };
}

export function CartaoAgendamento({
  agendamento,
  ehBarbeiro,
  aoCancelar,
  aoConcluir,
  atualizando = false,
}: CartaoAgendamentoProps) {
  const badge = obterBadgeStatus(agendamento.status);
  const estaAgendado = agendamento.status.toUpperCase() === "AGENDADO";

  return (
    <div className="rounded-2xl border border-[#ded8cf] bg-[#faf8f5] p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#302a25]">
            <Clock size={14} className="text-[#ce6a43]" />
            {normalizarHora(agendamento.hora)}
          </span>
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badge.classes}`}
          >
            {badge.rotulo}
          </span>
        </div>

        <span className="text-sm font-extrabold text-[#302a25]">
          {formatarMoeda(agendamento.valor)}
        </span>
      </div>

      <div className="flex flex-col gap-1 text-xs text-[#6e675f]">
        {ehBarbeiro && (
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#302a25]">
              <User size={13} className="text-[#ce6a43]" />
              Cliente: {agendamento.cliente_nome || "Não informado"}
            </span>
            {agendamento.cliente_telefone && (
              <span className="inline-flex items-center gap-1 text-[#6e675f]">
                <Phone size={12} />
                {agendamento.cliente_telefone}
              </span>
            )}
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <Scissors size={13} className="text-[#ce6a43]" />
          <span>
            Barbeiro:{" "}
            <strong className="text-[#302a25]">
              {agendamento.barbeiro_nome || "Barbeiro"}
            </strong>
          </span>
        </div>

        {agendamento.servicos && agendamento.servicos.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {agendamento.servicos.map((servico) => (
              <span
                key={servico.id}
                className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-white border border-[#ded8cf] text-[#302a25]"
              >
                {servico.nome}
              </span>
            ))}
          </div>
        )}
      </div>

      {estaAgendado && (aoCancelar || (ehBarbeiro && aoConcluir)) && (
        <div className="flex items-center gap-2 pt-2 border-t border-[#ded8cf]/70">
          {ehBarbeiro && aoConcluir && (
            <button
              type="button"
              disabled={atualizando}
              onClick={() => aoConcluir(agendamento)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors disabled:opacity-50"
            >
              <Check size={14} />
              Concluir
            </button>
          )}
          {aoCancelar && (
            <button
              type="button"
              disabled={atualizando}
              onClick={() => aoCancelar(agendamento.id)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-700 transition-colors disabled:opacity-50"
            >
              <X size={14} />
              Cancelar
            </button>
          )}
        </div>
      )}
    </div>
  );
}
