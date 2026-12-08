import { formatarMoeda } from "../utils/formatadores";

interface BarraResumoAgendamentoProps {
  precoTotal: number;
  duracaoTotal: number;
  enviando: boolean;
}

export function BarraResumoAgendamento({
  precoTotal,
  duracaoTotal,
  enviando,
}: BarraResumoAgendamentoProps) {
  return (
    <section className="bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <p className="text-xs font-semibold text-[#6e675f]">
          Resumo do Agendamento
        </p>
        <p className="text-lg font-extrabold text-[#302a25]">
          {formatarMoeda(precoTotal)}
          {duracaoTotal > 0 && (
            <span className="text-xs font-semibold text-[#6e675f] ml-2">
              ({duracaoTotal} min)
            </span>
          )}
        </p>
      </div>

      <button
        type="submit"
        disabled={enviando}
        className="bg-[#302a25] hover:bg-[#1f1b18] text-white font-semibold text-sm px-8 py-3.5 rounded-full transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {enviando ? "Agendando..." : "Confirmar Agendamento"}
      </button>
    </section>
  );
}
