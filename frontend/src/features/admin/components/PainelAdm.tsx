import { useMemo, useState } from "react";
import { Award, Package, Scissors, Shield, Users } from "lucide-react";

import type { Session } from "../../auth/types/auth.types";
import {
  BannerBoasVindas,
  CalendarioAgendamentos,
  CartaoEstatistica,
  FeedbackConsulta,
  useAgendamentos,
  useAtualizarStatusAgendamento,
} from "../../agendamentos";
import { obterHojeISO } from "../../agendamentos/utils/formatadores";
import {
  usePlanosAdmin,
  useProdutosAdmin,
  useServicosAdmin,
  useUsuariosAdmin,
} from "../hooks/use-admin";
import { AbaPlanos } from "./AbaPlanos";
import { AbaProdutos } from "./AbaProdutos";
import { AbaServicos } from "./AbaServicos";
import { AbaUsuarios } from "./AbaUsuarios";

type AbaAtiva = "servicos" | "planos" | "produtos" | "usuarios" | "agenda";

const ABAS: Array<{ chave: AbaAtiva; rotulo: string }> = [
  { chave: "servicos", rotulo: "Serviços" },
  { chave: "planos", rotulo: "Planos" },
  { chave: "produtos", rotulo: "Produtos" },
  { chave: "usuarios", rotulo: "Usuários & Barbeiros" },
  { chave: "agenda", rotulo: "Agenda Geral" },
];

interface PainelAdmProps {
  sessao: Session;
}

export function PainelAdm({ sessao }: PainelAdmProps) {
  const [abaAtiva, setAbaAtiva] = useState<AbaAtiva>("servicos");
  const [dataSelecionada, setDataSelecionada] = useState(obterHojeISO);

  const { data: servicos = [] } = useServicosAdmin();
  const { data: planos = [] } = usePlanosAdmin();
  const { data: produtos = [] } = useProdutosAdmin();
  const { data: usuarios = [] } = useUsuariosAdmin();
  const {
    data: agendamentos = [],
    isLoading: carregandoAgenda,
    isError: erroAgenda,
  } = useAgendamentos();
  const { mutate: atualizarStatus, isPending: atualizandoAgenda } =
    useAtualizarStatusAgendamento();

  const totalBarbeiros = useMemo(
    () =>
      usuarios.filter((u) => u.tipo.toUpperCase() === "BARBEIRO").length,
    [usuarios]
  );

  return (
    <div className="flex flex-col gap-6">
      <BannerBoasVindas
        iconeBadge={<Shield size={14} className="text-[#ce6a43]" />}
        rotuloBadge="Painel Administrativo"
        classeBadge="bg-[#302a25] text-white"
        primeiroNome={sessao.nome ? sessao.nome.split(" ")[0] : "Administrador"}
        subtitulo="Gerencie serviços, planos, produtos, usuários e cadastre novos barbeiros."
      />

      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <CartaoEstatistica
          compacto
          icone={<Scissors size={16} />}
          rotulo="Serviços"
          valor={servicos.length}
        />
        <CartaoEstatistica
          compacto
          icone={<Award size={16} />}
          rotulo="Planos"
          valor={planos.length}
        />
        <CartaoEstatistica
          compacto
          icone={<Package size={16} />}
          rotulo="Produtos"
          valor={produtos.length}
        />
        <CartaoEstatistica
          compacto
          icone={<Users size={16} />}
          rotulo="Usuários"
          valor={usuarios.length}
          subrotulo={`${totalBarbeiros} barbeiros`}
        />
      </section>

      <div className="flex flex-wrap items-center gap-2">
        {ABAS.map((aba) => {
          const ativa = abaAtiva === aba.chave;
          return (
            <button
              key={aba.chave}
              type="button"
              onClick={() => setAbaAtiva(aba.chave)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                ativa
                  ? "bg-[#302a25] text-white border-[#302a25]"
                  : "bg-white text-[#302a25] border-[#ded8cf] hover:border-[#302a25]"
              }`}
            >
              {aba.rotulo}
            </button>
          );
        })}
      </div>

      {abaAtiva === "servicos" && <AbaServicos />}
      {abaAtiva === "planos" && <AbaPlanos />}
      {abaAtiva === "produtos" && <AbaProdutos />}
      {abaAtiva === "usuarios" && <AbaUsuarios usuarioLogadoId={sessao.id} />}
      {abaAtiva === "agenda" &&
        (carregandoAgenda || erroAgenda ? (
          <FeedbackConsulta
            carregando={carregandoAgenda}
            erro={erroAgenda}
            mensagemCarregando="Carregando agendamentos..."
            mensagemErro="Não foi possível carregar os agendamentos."
          />
        ) : (
          <CalendarioAgendamentos
            agendamentos={agendamentos}
            dataSelecionada={dataSelecionada}
            aoSelecionarData={setDataSelecionada}
            ehBarbeiro
            aoCancelar={(id) => atualizarStatus({ id, status: "CANCELADO" })}
            atualizando={atualizandoAgenda}
            titulo="Agenda Geral da Barbearia"
            subtitulo="Visualize todos os cortes marcados na barbearia."
          />
        ))}
    </div>
  );
}
