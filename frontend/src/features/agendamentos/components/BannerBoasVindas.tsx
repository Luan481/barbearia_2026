import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";

interface BannerBoasVindasProps {
  iconeBadge: ReactNode;
  rotuloBadge: string;
  classeBadge?: string;
  primeiroNome: string;
  subtitulo: string;
}

export function BannerBoasVindas({
  iconeBadge,
  rotuloBadge,
  classeBadge = "bg-[#f5f2ec] text-[#ce6a43]",
  primeiroNome,
  subtitulo,
}: BannerBoasVindasProps) {
  return (
    <section className="bg-white rounded-3xl p-6 sm:p-7 border border-[#ded8cf] shadow-xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-2.5 ${classeBadge}`}
          >
            {iconeBadge}
            <span>{rotuloBadge}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#302a25] tracking-tight">
            Olá, {primeiroNome}!
          </h1>
          <p className="text-[#6e675f] text-sm mt-1">{subtitulo}</p>
        </div>

        <Link
          to="/agendar"
          className="inline-flex items-center justify-center gap-2 bg-[#ce6a43] hover:bg-[#a94827] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-200 shadow-xs hover:shadow"
        >
          <Calendar size={16} />
          <span>Novo Agendamento</span>
        </Link>
      </div>
    </section>
  );
}
