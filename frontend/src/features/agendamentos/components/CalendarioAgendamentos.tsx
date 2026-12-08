import { useMemo } from "react";

import type { Agendamento } from "../types/agendamento.types";
import { normalizarData, normalizarHora } from "../utils/formatadores";
import { GradeCalendario } from "./GradeCalendario";
import { PainelAgendamentosDia } from "./PainelAgendamentosDia";

interface CalendarioAgendamentosProps {
  agendamentos: Agendamento[];
  dataSelecionada: string;
  aoSelecionarData: (data: string) => void;
  ehBarbeiro: boolean;
  aoCancelar?: (id: string) => void;
  aoConcluir?: (agendamento: Agendamento) => void;
  atualizando?: boolean;
  titulo: string;
  subtitulo: string;
}

export function CalendarioAgendamentos({
  agendamentos,
  dataSelecionada,
  aoSelecionarData,
  ehBarbeiro,
  aoCancelar,
  aoConcluir,
  atualizando = false,
  titulo,
  subtitulo,
}: CalendarioAgendamentosProps) {
  const agendamentosPorData = useMemo(() => {
    const mapa = new Map<string, Agendamento[]>();
    for (const item of agendamentos) {
      const chaveData = normalizarData(item.data);
      const lista = mapa.get(chaveData) ?? [];
      lista.push(item);
      mapa.set(chaveData, lista);
    }
    for (const [, lista] of mapa) {
      lista.sort((a, b) =>
        normalizarHora(a.hora).localeCompare(normalizarHora(b.hora))
      );
    }
    return mapa;
  }, [agendamentos]);

  const agendamentosSelecionados =
    agendamentosPorData.get(dataSelecionada) ?? [];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <GradeCalendario
        titulo={titulo}
        subtitulo={subtitulo}
        dataSelecionada={dataSelecionada}
        aoSelecionarData={aoSelecionarData}
        agendamentosPorData={agendamentosPorData}
        ehBarbeiro={ehBarbeiro}
      />

      <PainelAgendamentosDia
        dataSelecionada={dataSelecionada}
        agendamentos={agendamentosSelecionados}
        ehBarbeiro={ehBarbeiro}
        aoCancelar={aoCancelar}
        aoConcluir={aoConcluir}
        atualizando={atualizando}
      />
    </section>
  );
}
