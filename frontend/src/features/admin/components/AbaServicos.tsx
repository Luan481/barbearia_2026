import { useState } from "react";
import type { FormEvent } from "react";
import { isAxiosError } from "axios";
import { Plus, Scissors, X } from "lucide-react";

import { formatarMoeda } from "../../agendamentos/utils/formatadores";
import {
  useAlternarStatusServico,
  useAtualizarServico,
  useCriarServico,
  useExcluirServico,
  useServicosAdmin,
} from "../hooks/use-admin";
import type { ServicoAdmin } from "../types/admin.types";
import { BadgeStatusAtivo } from "./BadgeStatusAtivo";
import { BotoesAcaoLinha } from "./BotoesAcaoLinha";

export function AbaServicos() {
  const { data: servicos = [], isLoading } = useServicosAdmin();
  const { mutate: criar, isPending: criando } = useCriarServico();
  const { mutate: atualizar, isPending: atualizando } = useAtualizarServico();
  const { mutate: alternarStatus, isPending: alternando } =
    useAlternarStatusServico();
  const { mutate: excluir, isPending: excluindo } = useExcluirServico();

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [editando, setEditando] = useState<ServicoAdmin | null>(null);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [duracao, setDuracao] = useState("45");
  const [preco, setPreco] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  function abrirNovo() {
    setEditando(null);
    setNome("");
    setDescricao("");
    setDuracao("45");
    setPreco("");
    setErro(null);
    setMostrarFormulario(true);
  }

  function abrirEdicao(servico: ServicoAdmin) {
    setEditando(servico);
    setNome(servico.nome);
    setDescricao(servico.descricao ?? "");
    setDuracao(String(servico.duracao));
    setPreco(String(servico.preco));
    setErro(null);
    setMostrarFormulario(true);
  }

  function fecharFormulario() {
    setMostrarFormulario(false);
    setEditando(null);
    setErro(null);
  }

  function handleErro(err: unknown, padrao: string) {
    const msg = isAxiosError<{ error?: string }>(err)
      ? err.response?.data?.error ?? padrao
      : padrao;
    setErro(msg);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErro(null);

    const duracaoNum = Number(duracao);
    const precoNum = Number(preco);

    if (!nome.trim() || duracaoNum <= 0 || precoNum < 0 || Number.isNaN(precoNum)) {
      setErro("Preencha nome, duração e preço válidos.");
      return;
    }

    const payload = {
      nome: nome.trim(),
      descricao: descricao.trim() || null,
      duracao: duracaoNum,
      preco: precoNum,
    };

    if (editando) {
      atualizar(
        { id: editando.id, payload },
        {
          onSuccess: fecharFormulario,
          onError: (err) => handleErro(err, "Erro ao atualizar serviço."),
        }
      );
      return;
    }

    criar(payload, {
      onSuccess: fecharFormulario,
      onError: (err) => handleErro(err, "Erro ao cadastrar serviço."),
    });
  }

  function handleExcluir(servico: ServicoAdmin) {
    setErro(null);
    excluir(servico.id, {
      onError: (err) => handleErro(err, "Erro ao excluir serviço."),
    });
  }

  const ocupado = criando || atualizando || alternando || excluindo;

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#f5f2ec] flex items-center justify-center text-[#ce6a43]">
            <Scissors size={18} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#302a25]">Serviços</h2>
            <p className="text-xs text-[#6e675f]">
              Cadastre, edite, ative/inative ou exclua os serviços da barbearia.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={mostrarFormulario ? fecharFormulario : abrirNovo}
          className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full bg-[#ce6a43] hover:bg-[#a94827] text-white transition-colors"
        >
          {mostrarFormulario ? <X size={14} /> : <Plus size={14} />}
          <span>{mostrarFormulario ? "Fechar" : "Novo Serviço"}</span>
        </button>
      </div>

      {mostrarFormulario && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#faf8f5] border border-[#ded8cf] p-5 flex flex-col gap-3"
        >
          <h3 className="text-sm font-extrabold text-[#302a25]">
            {editando ? `Editando: ${editando.nome}` : "Cadastrar Novo Serviço"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-1">
              <label className="block text-xs font-bold text-[#302a25] mb-1">
                Nome *
              </label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: Corte Degradê"
                className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#302a25] mb-1">
                Duração (min) *
              </label>
              <input
                type="number"
                min={5}
                required
                value={duracao}
                onChange={(e) => setDuracao(e.target.value)}
                className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#302a25] mb-1">
                Preço (R$) *
              </label>
              <input
                type="number"
                step="0.01"
                min={0}
                required
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                placeholder="60.00"
                className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#302a25] mb-1">
              Descrição (opcional)
            </label>
            <input
              type="text"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Detalhes do atendimento"
              className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={fecharFormulario}
              className="px-4 py-2 rounded-full border border-[#ded8cf] text-xs font-bold text-[#302a25]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={criando || atualizando}
              className="px-5 py-2 rounded-full bg-[#302a25] hover:bg-[#1f1b18] text-white text-xs font-bold disabled:opacity-60"
            >
              {editando ? "Salvar Alterações" : "Cadastrar Serviço"}
            </button>
          </div>
        </form>
      )}

      {erro && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
          {erro}
        </div>
      )}

      {isLoading ? (
        <p className="text-xs text-[#6e675f]">Carregando serviços...</p>
      ) : servicos.length === 0 ? (
        <p className="text-xs text-[#6e675f]">Nenhum serviço cadastrado.</p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {servicos.map((servico) => (
            <div
              key={servico.id}
              className="rounded-2xl border border-[#ded8cf] bg-[#faf8f5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-[#302a25]">
                    {servico.nome}
                  </span>
                  <BadgeStatusAtivo ativo={servico.ativo} />
                </div>
                {servico.descricao && (
                  <p className="text-xs text-[#6e675f] mt-0.5">
                    {servico.descricao}
                  </p>
                )}
                <p className="text-xs font-semibold text-[#302a25] mt-1">
                  {servico.duracao} min • {formatarMoeda(Number(servico.preco))}
                </p>
              </div>

              <BotoesAcaoLinha
                ativo={servico.ativo}
                desabilitado={ocupado}
                aoEditar={() => abrirEdicao(servico)}
                aoAlternarStatus={() =>
                  alternarStatus({ id: servico.id, ativo: servico.ativo })
                }
                aoExcluir={() => handleExcluir(servico)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
