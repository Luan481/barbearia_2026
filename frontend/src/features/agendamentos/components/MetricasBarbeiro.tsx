import { Calendar, CheckCircle2, Clock, Package } from "lucide-react";

import { formatarMoeda } from "../utils/formatadores";
import { CartaoEstatistica } from "./CartaoEstatistica";

interface MetricasBarbeiroProps {
  cortesHoje: number;
  agendados: number;
  concluidos: number;
  totalItensVendidos: number;
  valorTotalVendas: number;
}

export function MetricasBarbeiro({
  cortesHoje,
  agendados,
  concluidos,
  totalItensVendidos,
  valorTotalVendas,
}: MetricasBarbeiroProps) {
  return (
    <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
      <CartaoEstatistica
        compacto
        icone={<Clock size={16} />}
        rotulo="Cortes Hoje"
        valor={cortesHoje}
      />
      <CartaoEstatistica
        compacto
        icone={<Calendar size={16} />}
        rotulo="Agendados"
        valor={agendados}
      />
      <CartaoEstatistica
        compacto
        icone={<CheckCircle2 size={16} />}
        rotulo="Concluídos"
        valor={concluidos}
        classeFundoIcone="bg-emerald-50 text-emerald-700"
      />
      <CartaoEstatistica
        compacto
        icone={<Package size={16} />}
        rotulo="Itens Vendidos"
        valor={totalItensVendidos}
        subrotulo={formatarMoeda(valorTotalVendas)}
        classeFundoIcone="bg-[#f7e3da] text-[#a94827]"
      />
    </div>
  );
}
