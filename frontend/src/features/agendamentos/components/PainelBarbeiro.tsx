import { useMemo, useState } from "react";
import { Scissors } from "lucide-react";

import type { Session } from "../../auth/types/auth.types";
import type { Agendamento } from "../types/agendamento.types";
import {
  useAgendamentos,
  useAtualizarStatusAgendamento,
  useItensVenda,
} from "../hooks/use-agendamentos";
import { calcularResumoFinanceiro } from "../utils/financeiro";
import { normalizarData, obterHojeISO } from "../utils/formatadores";
import { BannerBoasVindas } from "./BannerBoasVindas";
import { CalendarioAgendamentos } from "./CalendarioAgendamentos";
import { CartaoLucro, type PeriodoLucro } from "./CartaoLucro";
import { FeedbackConsulta } from "./FeedbackConsulta";
import { FiltroEscopoBarbeiro } from "./FiltroEscopoBarbeiro";
import { MetricasBarbeiro } from "./MetricasBarbeiro";
import { ModalConcluirAgendamento } from "./ModalConcluirAgendamento";

interface PainelBarbeiroProps {
  sessao: Session;
}

export function PainelBarbeiro({ sessao }: PainelBarbeiroProps) {
  const [dataSelecionada, setDataSelecionada] = useState(obterHojeISO);
  const [apenasMeus, setApenasMeus] = useState(false);
  const [periodoLucro, setPeriodoLucro] = useState<PeriodoLucro>("diario");
  const [agendamentoConcluindo, setAgendamentoConcluindo] =
    useState<Agendamento | null>(null);

  const { data: agendamentos = [], isLoading, isError } = useAgendamentos();
  const { data: itensVenda = [] } = useItensVenda();
  const { mutate: atualizarStatus, isPending: atualizando } =
    useAtualizarStatusAgendamento();

  const agendamentosVisiveis = useMemo(() => {
    if (!apenasMeus || !sessao.id) return agendamentos;
    return agendamentos.filter((item) => item.barbeiro_id === sessao.id);
  }, [agendamentos, apenasMeus, sessao.id]);

  const hojeISO = obterHojeISO();

  const estatisticas = useMemo(() => {
    let cortesHoje = 0;
    let agendados = 0;
    let concluidos = 0;

    for (const item of agendamentosVisiveis) {
      const status = item.status.toUpperCase();
      if (normalizarData(item.data) === hojeISO && status !== "CANCELADO") {
        cortesHoje += 1;
      }
      if (status === "AGENDADO") agendados += 1;
      if (status === "CONCLUIDO") concluidos += 1;
    }

    return { cortesHoje, agendados, concluidos };
  }, [agendamentosVisiveis, hojeISO]);

  const resumoVendas = useMemo(() => {
    let totalItens = 0;
    let valorTotal = 0;
    for (const item of itensVenda) {
      const qtd = Number(item.quantidade || 0);
      totalItens += qtd;
      valorTotal += qtd * Number(item.preco || 0);
    }
    return { totalItens, valorTotal };
  }, [itensVenda]);

  const financeiro = useMemo(
    () => calcularResumoFinanceiro(agendamentosVisiveis, dataSelecionada),
    [agendamentosVisiveis, dataSelecionada]
  );

  function handleCancelar(id: string) {
    atualizarStatus({ id, status: "CANCELADO" });
  }

  return (
    <div className="flex flex-col gap-6">
      <BannerBoasVindas
        iconeBadge={<Scissors size={14} className="text-[#ce6a43]" />}
        rotuloBadge="Painel do Barbeiro"
        classeBadge="bg-[#302a25] text-white"
        primeiroNome={sessao.nome ? sessao.nome.split(" ")[0] : "Barbeiro"}
        subtitulo="Acompanhe os cortes marcados e o faturamento da barbearia."
      />

      <FiltroEscopoBarbeiro
        apenasMeus={apenasMeus}
        aoAlterarApenasMeus={setApenasMeus}
        podeFiltrarMeus={Boolean(sessao.id)}
        dataSelecionada={dataSelecionada}
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <CartaoLucro
          financeiro={financeiro}
          dataSelecionada={dataSelecionada}
          periodoLucro={periodoLucro}
          aoAlterarPeriodo={setPeriodoLucro}
        />

        <MetricasBarbeiro
          cortesHoje={estatisticas.cortesHoje}
          agendados={estatisticas.agendados}
          concluidos={estatisticas.concluidos}
          totalItensVendidos={resumoVendas.totalItens}
          valorTotalVendas={resumoVendas.valorTotal}
        />
      </section>

      {isLoading || isError ? (
        <FeedbackConsulta
          carregando={isLoading}
          erro={isError}
          mensagemCarregando="Carregando agenda da barbearia..."
          mensagemErro="Não foi possível carregar os agendamentos. Verifique se a API está ativa."
        />
      ) : (
        <CalendarioAgendamentos
          agendamentos={agendamentosVisiveis}
          dataSelecionada={dataSelecionada}
          aoSelecionarData={setDataSelecionada}
          ehBarbeiro
          aoConcluir={setAgendamentoConcluindo}
          aoCancelar={handleCancelar}
          atualizando={atualizando}
          titulo="Calendário de Cortes"
          subtitulo="Todos os cortes marcados na barbearia. Selecione um dia para concluir ou cancelar."
        />
      )}

      {agendamentoConcluindo && (
        <ModalConcluirAgendamento
          agendamento={agendamentoConcluindo}
          aoFechar={() => setAgendamentoConcluindo(null)}
        />
      )}
    </div>
  );
}
