import type { ReactNode } from "react";

interface CartaoEstatisticaProps {
  icone: ReactNode;
  rotulo: string;
  valor: string | number;
  subrotulo?: string;
  classeFundoIcone?: string;
  compacto?: boolean;
}

export function CartaoEstatistica({
  icone,
  rotulo,
  valor,
  subrotulo,
  classeFundoIcone = "bg-[#f5f2ec] text-[#ce6a43]",
  compacto = false,
}: CartaoEstatisticaProps) {
  if (compacto) {
    return (
      <div className="bg-white rounded-2xl p-4 border border-[#ded8cf] shadow-xs flex flex-col justify-between">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${classeFundoIcone}`}
        >
          {icone}
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#6e675f]">{rotulo}</p>
          <p className="text-xl font-extrabold text-[#302a25]">{valor}</p>
          {subrotulo && (
            <p className="text-[10px] font-semibold text-[#6e675f]">
              {subrotulo}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#ded8cf] shadow-xs">
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${classeFundoIcone}`}
        >
          {icone}
        </div>
        <div>
          <p className="text-xs font-semibold text-[#6e675f]">{rotulo}</p>
          <p className="text-sm font-extrabold text-[#302a25]">{valor}</p>
          {subrotulo && (
            <p className="text-[11px] font-semibold text-[#6e675f]">
              {subrotulo}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
