import { Calendar, Clock } from "lucide-react";

import {
  HORARIOS_PADRAO,
  ehDataHoraPassada,
  obterHojeISO,
} from "../utils/formatadores";

interface SecaoDataHorarioProps {
  data: string;
  hora: string;
  conjuntoOcupados: Set<string>;
  carregandoHorarios: boolean;
  aoAlterarData: (data: string) => void;
  aoSelecionarHora: (hora: string) => void;
}

export function SecaoDataHorario({
  data,
  hora,
  conjuntoOcupados,
  carregandoHorarios,
  aoAlterarData,
  aoSelecionarHora,
}: SecaoDataHorarioProps) {
  const semHorariosRestantes = HORARIOS_PADRAO.every(
    (horario) =>
      conjuntoOcupados.has(horario) || ehDataHoraPassada(data, horario)
  );

  return (
    <section className="bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs">
      <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#302a25] mb-4">
        <Calendar size={16} className="text-[#ce6a43]" />
        <span>3. Escolha a Data e o Horário</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-4">
          <label
            htmlFor="data"
            className="block text-xs font-bold text-[#6e675f] uppercase tracking-wider mb-2"
          >
            Data
          </label>
          <input
            id="data"
            type="date"
            min={obterHojeISO()}
            value={data}
            onChange={(event) => aoAlterarData(event.target.value)}
            required
            className="w-full bg-[#faf8f5] border border-[#ded8cf] rounded-xl px-4 py-3 text-sm font-semibold text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
          />
        </div>

        <div className="md:col-span-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#6e675f] uppercase tracking-wider">
              Horários Disponíveis
            </span>
            {carregandoHorarios && (
              <span className="text-xs text-[#6e675f]">Atualizando...</span>
            )}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {HORARIOS_PADRAO.map((horario) => {
              const estaOcupado = conjuntoOcupados.has(horario);
              const jaPassou = ehDataHoraPassada(data, horario);
              const indisponivel = estaOcupado || jaPassou;
              const selecionado = hora === horario;

              return (
                <button
                  key={horario}
                  type="button"
                  disabled={indisponivel}
                  onClick={() => aoSelecionarHora(horario)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    indisponivel
                      ? "bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed line-through"
                      : selecionado
                      ? "bg-[#ce6a43] border-[#ce6a43] text-white shadow-xs"
                      : "bg-[#faf8f5] border-[#ded8cf] text-[#302a25] hover:border-[#ce6a43]"
                  }`}
                  title={
                    jaPassou
                      ? "Horário já passou"
                      : estaOcupado
                      ? "Horário ocupado"
                      : "Selecionar"
                  }
                >
                  <Clock size={12} />
                  <span>{horario}</span>
                </button>
              );
            })}
          </div>

          {semHorariosRestantes && (
            <p className="text-xs text-[#6e675f] mt-3">
              Não há horários disponíveis para esta data. Selecione outro dia.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
