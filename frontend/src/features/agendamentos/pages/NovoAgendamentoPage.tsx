import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { ArrowLeft } from "lucide-react";

import { CabecalhoApp } from "../../../components/CabecalhoApp";
import { useAuth } from "../../auth";
import {
  useBarbeiros,
  useClientes,
  useCriarAgendamento,
  useHorariosOcupados,
  useServicos,
} from "../hooks/use-agendamentos";
import {
  calcularHorariosIndisponiveis,
  ehDataHoraPassada,
  obterHojeISO,
} from "../utils/formatadores";
import { BarraResumoAgendamento } from "../components/BarraResumoAgendamento";
import { SecaoDataHorario } from "../components/SecaoDataHorario";
import { SecaoSelecionarBarbeiro } from "../components/SecaoSelecionarBarbeiro";
import { SecaoSelecionarCliente } from "../components/SecaoSelecionarCliente";
import { SecaoSelecionarServicos } from "../components/SecaoSelecionarServicos";

export default function NovoAgendamentoPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const tipoUsuario = session?.tipo?.toUpperCase();
  const ehBarbeiro =
    tipoUsuario === "BARBEIRO" ||
    tipoUsuario === "ADM" ||
    tipoUsuario === "ADMIN";

  const [clienteSelecionadoId, setClienteSelecionadoId] = useState("");
  const [barbeiroSelecionadoId, setBarbeiroSelecionadoId] = useState(() =>
    tipoUsuario === "BARBEIRO" && session?.id ? session.id : ""
  );
  const [servicosSelecionadosIds, setServicosSelecionadosIds] = useState<
    string[]
  >([]);
  const [data, setData] = useState(obterHojeISO);
  const [hora, setHora] = useState("");
  const [erroFormulario, setErroFormulario] = useState<string | null>(null);

  const { data: barbeiros = [], isLoading: carregandoBarbeiros } =
    useBarbeiros();
  const { data: servicos = [], isLoading: carregandoServicos } = useServicos();
  const { data: clientes = [], isLoading: carregandoClientes } =
    useClientes(ehBarbeiro);

  const barbeiroAtivoId = barbeiroSelecionadoId || barbeiros[0]?.id || "";
  const clienteAtivoId = ehBarbeiro
    ? clienteSelecionadoId || clientes[0]?.id || ""
    : session?.id || "";

  const { data: horariosOcupados = [], isFetching: carregandoHorarios } =
    useHorariosOcupados(barbeiroAtivoId, data);

  const {
    mutate: criarAgendamento,
    isPending,
    error: erroMutacao,
  } = useCriarAgendamento();

  const servicosSelecionados = useMemo(
    () =>
      servicos.filter((servico) =>
        servicosSelecionadosIds.includes(servico.id)
      ),
    [servicos, servicosSelecionadosIds]
  );

  const precoTotal = useMemo(
    () =>
      servicosSelecionados.reduce(
        (soma, servico) => soma + Number(servico.preco),
        0
      ),
    [servicosSelecionados]
  );

  const duracaoTotal = useMemo(
    () =>
      servicosSelecionados.reduce(
        (soma, servico) => soma + Number(servico.duracao),
        0
      ),
    [servicosSelecionados]
  );

  // Um horário fica indisponível se o atendimento (com a duração dos
  // serviços escolhidos) sobrepõe algum atendimento já marcado.
  const conjuntoOcupados = useMemo(
    () => calcularHorariosIndisponiveis(horariosOcupados, duracaoTotal),
    [horariosOcupados, duracaoTotal]
  );

  function alternarServico(servicoId: string) {
    setServicosSelecionadosIds((prev) =>
      prev.includes(servicoId)
        ? prev.filter((id) => id !== servicoId)
        : [...prev, servicoId]
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErroFormulario(null);

    if (!barbeiroAtivoId) {
      setErroFormulario("Selecione um barbeiro.");
      return;
    }
    if (ehBarbeiro && !clienteAtivoId) {
      setErroFormulario("Selecione um cliente.");
      return;
    }
    if (servicosSelecionadosIds.length === 0) {
      setErroFormulario("Selecione pelo menos um serviço.");
      return;
    }
    if (!data || !hora) {
      setErroFormulario("Escolha a data e o horário do corte.");
      return;
    }
    if (ehDataHoraPassada(data, hora)) {
      setErroFormulario("Escolha um horário posterior ao momento atual.");
      return;
    }
    if (conjuntoOcupados.has(hora)) {
      setErroFormulario("Este horário já está ocupado. Escolha outro.");
      return;
    }

    criarAgendamento(
      {
        cliente_id: clienteAtivoId || undefined,
        barbeiro_id: barbeiroAtivoId,
        data,
        hora,
        servico_ids: servicosSelecionadosIds,
        valor: precoTotal,
      },
      {
        onSuccess: () => navigate("/"),
      }
    );
  }

  const mensagemErroApi = isAxiosError<{ error?: string; message?: string }>(
    erroMutacao
  )
    ? erroMutacao.response?.data?.error ??
      erroMutacao.response?.data?.message ??
      "Não foi possível concluir o agendamento."
    : erroMutacao
    ? "Não foi possível concluir o agendamento."
    : null;

  const erroExibido = erroFormulario ?? mensagemErroApi;

  return (
    <div className="min-h-screen bg-[#f5f2ec] text-[#302a25] flex flex-col">
      <CabecalhoApp
        larguraMaxima="max-w-4xl"
        mostrarSubtituloLogo={false}
        conteudoDireita={
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-[#ded8cf] hover:border-[#302a25] hover:bg-[#302a25] hover:text-white transition-all duration-200"
          >
            <ArrowLeft size={14} />
            <span>Voltar ao painel</span>
          </Link>
        }
      />

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#302a25] tracking-tight">
            Novo Agendamento
          </h1>
          <p className="text-sm text-[#6e675f] mt-1">
            Escolha o profissional, os serviços, a data e o melhor horário.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {ehBarbeiro && (
            <SecaoSelecionarCliente
              clientes={clientes}
              carregando={carregandoClientes}
              clienteSelecionadoId={clienteAtivoId}
              aoSelecionarCliente={setClienteSelecionadoId}
            />
          )}

          <SecaoSelecionarBarbeiro
            barbeiros={barbeiros}
            carregando={carregandoBarbeiros}
            barbeiroSelecionadoId={barbeiroAtivoId}
            aoSelecionarBarbeiro={(barbeiroId) => {
              setBarbeiroSelecionadoId(barbeiroId);
              setHora("");
            }}
          />

          <SecaoSelecionarServicos
            servicos={servicos}
            carregando={carregandoServicos}
            servicosSelecionadosIds={servicosSelecionadosIds}
            aoAlternarServico={alternarServico}
          />

          <SecaoDataHorario
            data={data}
            hora={hora}
            conjuntoOcupados={conjuntoOcupados}
            carregandoHorarios={carregandoHorarios}
            aoAlterarData={(novaData) => {
              setData(novaData);
              setHora("");
            }}
            aoSelecionarHora={setHora}
          />

          <BarraResumoAgendamento
            precoTotal={precoTotal}
            duracaoTotal={duracaoTotal}
            enviando={isPending}
          />

          {erroExibido && (
            <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
              {erroExibido}
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
