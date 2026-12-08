import { useMemo, useState } from "react";
import { Calendar, Clock, Scissors, UserCheck } from "lucide-react";

import type { Session } from "../../auth/types/auth.types";
import {
  useAgendamentos,
  useAtualizarStatusAgendamento,
} from "../hooks/use-agendamentos";
import {
  formatarDataBR,
  normalizarData,
  normalizarHora,
  obterHojeISO,
} from "../utils/formatadores";
import { BannerBoasVindas } from "./BannerBoasVindas";
import { CalendarioAgendamentos } from "./CalendarioAgendamentos";
import { CartaoEstatistica } from "./CartaoEstatistica";
import { FeedbackConsulta } from "./FeedbackConsulta";

interface PainelClienteProps {
  sessao: Session;
}

export function PainelCliente({ sessao }: PainelClienteProps) {
  const [dataSelecionada, setDataSelecionada] = useState(obterHojeISO);
  const { data: agendamentos = [], isLoading, isError } = useAgendamentos();
  const { mutate: atualizarStatus, isPending: atualizando } =
    useAtualizarStatusAgendamento();

  const proximosAgendamentos = useMemo(() => {
    const hoje = obterHojeISO();
    return agendamentos.filter(
      (item) =>
        item.status.toUpperCase() === "AGENDADO" &&
        normalizarData(item.data) >= hoje
    );
  }, [agendamentos]);

  const proximoAgendamento = proximosAgendamentos[0];

  function handleCancelar(id: string) {
    atualizarStatus({ id, status: "CANCELADO" });
  }

  return (
    <div className="flex flex-col gap-8">
      <BannerBoasVindas
        iconeBadge={<UserCheck size={14} />}
        rotuloBadge="Área do Cliente"
        primeiroNome={sessao.nome ? sessao.nome.split(" ")[0] : "Cliente"}
        subtitulo="Acompanhe seus cortes marcados no calendário ou agende um novo horário."
      />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <CartaoEstatistica
          icone={<Clock size={20} />}
          rotulo="Próximo Corte"
          valor={
            proximoAgendamento
              ? `${formatarDataBR(proximoAgendamento.data)} às ${normalizarHora(proximoAgendamento.hora)}`
              : "Nenhum marcado"
          }
        />
        <CartaoEstatistica
          icone={<Calendar size={20} />}
          rotulo="Cortes Agendados"
          valor={`${proximosAgendamentos.length} ${
            proximosAgendamentos.length === 1 ? "horário" : "horários"
          }`}
        />
        <CartaoEstatistica
          icone={<Scissors size={20} />}
          rotulo="Total no Histórico"
          valor={`${agendamentos.length} ${
            agendamentos.length === 1 ? "agendamento" : "agendamentos"
          }`}
        />
      </section>

      {isLoading || isError ? (
        <FeedbackConsulta
          carregando={isLoading}
          erro={isError}
          mensagemCarregando="Carregando seus agendamentos..."
          mensagemErro="Não foi possível carregar seus agendamentos. Verifique se a API está ativa."
        />
      ) : (
        <CalendarioAgendamentos
          agendamentos={agendamentos}
          dataSelecionada={dataSelecionada}
          aoSelecionarData={setDataSelecionada}
          ehBarbeiro={false}
          aoCancelar={handleCancelar}
          atualizando={atualizando}
          titulo="Meus Cortes Agendados"
          subtitulo="Clique em um dia para visualizar detalhes ou cancelar um horário."
        />
      )}
    </div>
  );
}
