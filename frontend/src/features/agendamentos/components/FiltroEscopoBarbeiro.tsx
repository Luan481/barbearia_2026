import { formatarDataBR } from "../utils/formatadores";

interface FiltroEscopoBarbeiroProps {
  apenasMeus: boolean;
  aoAlterarApenasMeus: (apenasMeus: boolean) => void;
  podeFiltrarMeus: boolean;
  dataSelecionada: string;
}

export function FiltroEscopoBarbeiro({
  apenasMeus,
  aoAlterarApenasMeus,
  podeFiltrarMeus,
  dataSelecionada,
}: FiltroEscopoBarbeiroProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => aoAlterarApenasMeus(false)}
          className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
            !apenasMeus
              ? "bg-[#302a25] text-white border-[#302a25]"
              : "bg-white text-[#302a25] border-[#ded8cf] hover:border-[#302a25]"
          }`}
        >
          Todos os cortes
        </button>
        {podeFiltrarMeus && (
          <button
            type="button"
            onClick={() => aoAlterarApenasMeus(true)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
              apenasMeus
                ? "bg-[#302a25] text-white border-[#302a25]"
                : "bg-white text-[#302a25] border-[#ded8cf] hover:border-[#302a25]"
            }`}
          >
            Apenas meus cortes
          </button>
        )}
      </div>

      <span className="text-xs text-[#6e675f]">
        Dia selecionado:{" "}
        <strong className="text-[#302a25]">
          {formatarDataBR(dataSelecionada)}
        </strong>
      </span>
    </div>
  );
}
