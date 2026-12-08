import { useMemo, useState } from "react";
import { isAxiosError } from "axios";
import { UserPlus, Users, X } from "lucide-react";

import {
  useAlternarStatusUsuario,
  useAtualizarUsuario,
  useExcluirUsuario,
  useUsuariosAdmin,
} from "../hooks/use-admin";
import type { UsuarioAdmin } from "../types/admin.types";
import { BadgeStatusAtivo } from "./BadgeStatusAtivo";
import { BotoesAcaoLinha } from "./BotoesAcaoLinha";
import { FormularioNovoBarbeiro } from "./FormularioNovoBarbeiro";

interface AbaUsuariosProps {
  usuarioLogadoId?: string;
}

const OPCOES_TIPO = [
  { valor: "CLIENTE", rotulo: "Cliente" },
  { valor: "BARBEIRO", rotulo: "Barbeiro" },
  { valor: "ADM", rotulo: "Administrador" },
];

export function AbaUsuarios({ usuarioLogadoId }: AbaUsuariosProps) {
  const { data: usuarios = [], isLoading } = useUsuariosAdmin();
  const { mutate: atualizarUsuario, isPending: atualizando } =
    useAtualizarUsuario();
  const { mutate: alternarStatus, isPending: alternando } =
    useAlternarStatusUsuario();
  const { mutate: excluir, isPending: excluindo } = useExcluirUsuario();

  const [mostrarNovoBarbeiro, setMostrarNovoBarbeiro] = useState(false);
  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("TODOS");
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);

  const usuariosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return usuarios.filter((usuario) => {
      const tipoNormalizado = usuario.tipo.toUpperCase();
      if (filtroTipo !== "TODOS") {
        if (filtroTipo === "ADM") {
          if (tipoNormalizado !== "ADM" && tipoNormalizado !== "ADMIN") {
            return false;
          }
        } else if (tipoNormalizado !== filtroTipo) {
          return false;
        }
      }

      if (!termo) return true;
      return (
        usuario.nome.toLowerCase().includes(termo) ||
        usuario.email.toLowerCase().includes(termo)
      );
    });
  }, [usuarios, busca, filtroTipo]);

  function handleErro(err: unknown, padrao: string) {
    const msg = isAxiosError<{ error?: string }>(err)
      ? err.response?.data?.error ?? padrao
      : padrao;
    setErro(msg);
  }

  function handleAlterarTipo(usuario: UsuarioAdmin, novoTipo: string) {
    setErro(null);
    setSucesso(null);

    atualizarUsuario(
      { id: usuario.id, payload: { tipo: novoTipo } },
      {
        onSuccess: () =>
          setSucesso(
            `Perfil de "${usuario.nome}" alterado para ${novoTipo}.`
          ),
        onError: (err) =>
          handleErro(err, "Erro ao alterar tipo do usuário."),
      }
    );
  }

  function handleExcluir(usuario: UsuarioAdmin) {
    setErro(null);
    setSucesso(null);
    if (usuario.id === usuarioLogadoId) {
      setErro("Você não pode excluir o próprio usuário logado.");
      return;
    }

    excluir(usuario.id, {
      onSuccess: () => setSucesso(`Usuário "${usuario.nome}" excluído.`),
      onError: (err) => handleErro(err, "Erro ao excluir usuário."),
    });
  }

  const ocupado = atualizando || alternando || excluindo;

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#f5f2ec] flex items-center justify-center text-[#ce6a43]">
            <Users size={18} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#302a25]">
              Usuários & Barbeiros
            </h2>
            <p className="text-xs text-[#6e675f]">
              Altere o tipo dos usuários cadastrados, gerencie acessos ou
              cadastre novos barbeiros.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMostrarNovoBarbeiro((prev) => !prev);
            setErro(null);
            setSucesso(null);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full bg-[#ce6a43] hover:bg-[#a94827] text-white transition-colors"
        >
          {mostrarNovoBarbeiro ? <X size={14} /> : <UserPlus size={14} />}
          <span>
            {mostrarNovoBarbeiro ? "Fechar" : "Cadastrar Barbeiro"}
          </span>
        </button>
      </div>

      {mostrarNovoBarbeiro && (
        <FormularioNovoBarbeiro
          aoConcluir={() => {
            setMostrarNovoBarbeiro(false);
            setSucesso("Barbeiro cadastrado com sucesso!");
          }}
          aoCancelar={() => setMostrarNovoBarbeiro(false)}
        />
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome ou e-mail..."
          className="flex-1 bg-[#faf8f5] border border-[#ded8cf] rounded-xl px-3.5 py-2 text-sm text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
        />
        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value)}
          className="bg-[#faf8f5] border border-[#ded8cf] rounded-xl px-3.5 py-2 text-sm font-semibold text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
        >
          <option value="TODOS">Todos os perfis</option>
          <option value="CLIENTE">Clientes</option>
          <option value="BARBEIRO">Barbeiros</option>
          <option value="ADM">Administradores</option>
        </select>
      </div>

      {sucesso && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-700">
          {sucesso}
        </div>
      )}

      {erro && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
          {erro}
        </div>
      )}

      {isLoading ? (
        <p className="text-xs text-[#6e675f]">Carregando usuários...</p>
      ) : usuariosFiltrados.length === 0 ? (
        <p className="text-xs text-[#6e675f]">Nenhum usuário encontrado.</p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {usuariosFiltrados.map((usuario) => {
            const tipoAtual =
              usuario.tipo.toUpperCase() === "ADMIN"
                ? "ADM"
                : usuario.tipo.toUpperCase();

            return (
              <div
                key={usuario.id}
                className="rounded-2xl border border-[#ded8cf] bg-[#faf8f5] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#302a25]">
                      {usuario.nome}
                    </span>
                    <BadgeStatusAtivo ativo={usuario.ativo} />
                    {usuario.id === usuarioLogadoId && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#302a25] text-white">
                        Você
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#6e675f] mt-0.5 truncate">
                    {usuario.email}
                    {usuario.telefone ? ` • ${usuario.telefone}` : ""}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label={`Tipo de ${usuario.nome}`}
                    value={tipoAtual}
                    disabled={ocupado}
                    onChange={(e) => handleAlterarTipo(usuario, e.target.value)}
                    className="bg-white border border-[#ded8cf] rounded-xl px-3 py-1.5 text-xs font-bold text-[#302a25] focus:border-[#ce6a43] focus:outline-none disabled:opacity-50"
                  >
                    {OPCOES_TIPO.map((opcao) => (
                      <option key={opcao.valor} value={opcao.valor}>
                        {opcao.rotulo}
                      </option>
                    ))}
                  </select>

                  <BotoesAcaoLinha
                    ativo={usuario.ativo}
                    desabilitado={ocupado}
                    aoAlternarStatus={() =>
                      alternarStatus({ id: usuario.id, ativo: usuario.ativo })
                    }
                    aoExcluir={() => handleExcluir(usuario)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
