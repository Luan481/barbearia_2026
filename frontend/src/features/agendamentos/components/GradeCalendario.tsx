import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { Agendamento } from "../types/agendamento.types";
import {
  DIAS_SEMANA,
  NOMES_MESES,
  normalizarHora,
  obterHojeISO,
  paraDataISO,
} from "../utils/formatadores";

interface GradeCalendarioProps {
  titulo: string;
  subtitulo: string;
  dataSelecionada: string;
  aoSelecionarData: (data: string) => void;
  agendamentosPorData: Map<string, Agendamento[]>;
  ehBarbeiro: boolean;
}

export function GradeCalendario({
  titulo,
  subtitulo,
  dataSelecionada,
  aoSelecionarData,
  agendamentosPorData,
  ehBarbeiro,
}: GradeCalendarioProps) {
  const hojeISO = obterHojeISO();
  const partesIniciais = dataSelecionada.split("-").map(Number);
  const [mesAtual, setMesAtual] = useState(
    () =>
      new Date(
        partesIniciais[0] || new Date().getFullYear(),
        (partesIniciais[1] || new Date().getMonth() + 1) - 1,
        1
      )
  );

  const ano = mesAtual.getFullYear();
  const mes = mesAtual.getMonth();

  const diasCalendario = useMemo(() => {
    const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
    const totalDias = new Date(ano, mes + 1, 0).getDate();
    const celulas: Array<{ dia: number; iso: string } | null> = [];

    for (let i = 0; i < primeiroDiaSemana; i += 1) {
      celulas.push(null);
    }
    for (let dia = 1; dia <= totalDias; dia += 1) {
      celulas.push({
        dia,
        iso: paraDataISO(new Date(ano, mes, dia)),
      });
    }
    return celulas;
  }, [ano, mes]);

  function irParaMesAnterior() {
    setMesAtual(new Date(ano, mes - 1, 1));
  }

  function irParaProximoMes() {
    setMesAtual(new Date(ano, mes + 1, 1));
  }

  function irParaHoje() {
    const agora = new Date();
    setMesAtual(new Date(agora.getFullYear(), agora.getMonth(), 1));
    aoSelecionarData(paraDataISO(agora));
  }

  return (
    <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-extrabold text-[#302a25]">{titulo}</h2>
          <p className="text-xs text-[#6e675f] mt-0.5">{subtitulo}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={irParaMesAnterior}
            aria-label="Mês anterior"
            className="p-2 rounded-xl border border-[#ded8cf] hover:border-[#302a25] text-[#302a25] transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={irParaHoje}
            className="px-3 py-1.5 rounded-xl border border-[#ded8cf] hover:border-[#302a25] text-xs font-bold text-[#302a25] transition-colors"
          >
            Hoje
          </button>
          <button
            type="button"
            onClick={irParaProximoMes}
            aria-label="Próximo mês"
            className="p-2 rounded-xl border border-[#ded8cf] hover:border-[#302a25] text-[#302a25] transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <span className="text-base font-bold text-[#302a25]">
          {NOMES_MESES[mes]} {ano}
        </span>
        <div className="flex items-center gap-3 text-[11px] text-[#6e675f]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ce6a43]" />
            Com horário marcado
          </span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 mb-2">
        {DIAS_SEMANA.map((diaSemana) => (
          <div
            key={diaSemana}
            className="text-center text-[11px] font-bold uppercase tracking-wider text-[#6e675f] py-1"
          >
            {diaSemana}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {diasCalendario.map((celula, indice) => {
          if (!celula) {
            return <div key={`vazio-${indice}`} className="h-16 sm:h-20" />;
          }

          const itensDia = agendamentosPorData.get(celula.iso) ?? [];
          const itensAtivos = itensDia.filter(
            (item) => item.status.toUpperCase() !== "CANCELADO"
          );
          const selecionado = celula.iso === dataSelecionada;
          const ehHoje = celula.iso === hojeISO;

          return (
            <button
              key={celula.iso}
              type="button"
              onClick={() => aoSelecionarData(celula.iso)}
              className={`h-16 sm:h-20 rounded-2xl p-1.5 sm:p-2 flex flex-col justify-between text-left border transition-all ${
                selecionado
                  ? "bg-[#302a25] text-white border-[#302a25] shadow-sm"
                  : ehHoje
                  ? "bg-[#faf8f5] text-[#302a25] border-[#ce6a43]"
                  : "bg-white text-[#302a25] border-[#ded8cf]/70 hover:border-[#ce6a43]"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-xs sm:text-sm font-bold leading-none">
                  {celula.dia}
                </span>
                {itensAtivos.length > 0 && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                      selecionado
                        ? "bg-[#ce6a43] text-white"
                        : "bg-[#ce6a43]/15 text-[#ce6a43]"
                    }`}
                  >
                    {itensAtivos.length}
                  </span>
                )}
              </div>

              {itensAtivos.length > 0 && (
                <div className="hidden sm:flex flex-col gap-0.5 w-full overflow-hidden">
                  {itensAtivos.slice(0, 2).map((item) => (
                    <span
                      key={item.id}
                      className={`text-[10px] font-semibold truncate px-1 py-0.5 rounded ${
                        selecionado
                          ? "bg-white/15 text-white"
                          : "bg-[#f5f2ec] text-[#302a25]"
                      }`}
                    >
                      {normalizarHora(item.hora)}
                      {ehBarbeiro && item.cliente_nome
                        ? ` ${item.cliente_nome.split(" ")[0]}`
                        : ""}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
