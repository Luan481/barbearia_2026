import { Calendar as IconeCalendario, Scissors } from "lucide-react";

import type { Agendamento } from "../types/agendamento.types";
import { formatarDataBR } from "../utils/formatadores";
import { CartaoAgendamento } from "./CartaoAgendamento";

interface PainelAgendamentosDiaProps {
  dataSelecionada: string;
  agendamentos: Agendamento[];
  ehBarbeiro: boolean;
  aoCancelar?: (id: string) => void;
  aoConcluir?: (agendamento: Agendamento) => void;
  atualizando?: boolean;
}

export function PainelAgendamentosDia({
  dataSelecionada,
  agendamentos,
  ehBarbeiro,
  aoCancelar,
  aoConcluir,
  atualizando = false,
}: PainelAgendamentosDiaProps) {
  return (
    <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#ded8cf]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#f5f2ec] flex items-center justify-center text-[#ce6a43]">
            <IconeCalendario size={18} />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#302a25]">
              {formatarDataBR(dataSelecionada)}
            </h3>
            <p className="text-xs text-[#6e675f]">
              {agendamentos.length}{" "}
              {agendamentos.length === 1
                ? "agendamento neste dia"
                : "agendamentos neste dia"}
            </p>
          </div>
        </div>
      </div>

      {agendamentos.length === 0 ? (
        <div className="py-10 text-center">
          <Scissors size={28} className="mx-auto text-[#ded8cf] mb-3" />
          <p className="text-sm font-semibold text-[#302a25]">
            Nenhum corte marcado para esta data
          </p>
          <p className="text-xs text-[#6e675f] mt-1">
            Selecione outro dia no calendário ou faça um novo agendamento.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {agendamentos.map((agendamento) => (
            <CartaoAgendamento
              key={agendamento.id}
              agendamento={agendamento}
              ehBarbeiro={ehBarbeiro}
              aoCancelar={aoCancelar}
              aoConcluir={aoConcluir}
              atualizando={atualizando}
            />
          ))}
        </div>
      )}
    </div>
  );
}
