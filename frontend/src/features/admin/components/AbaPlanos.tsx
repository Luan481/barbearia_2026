import { useState } from "react";
import type { FormEvent } from "react";
import { isAxiosError } from "axios";
import { Award, Plus, X } from "lucide-react";

import { formatarMoeda } from "../../agendamentos/utils/formatadores";
import {
  useAlternarStatusPlano,
  useAtualizarPlano,
  useCriarPlano,
  useExcluirPlano,
  usePlanosAdmin,
} from "../hooks/use-admin";
import type { PlanoAdmin } from "../types/admin.types";
import { BadgeStatusAtivo } from "./BadgeStatusAtivo";
import { BotoesAcaoLinha } from "./BotoesAcaoLinha";

export function AbaPlanos() {
  const { data: planos = [], isLoading } = usePlanosAdmin();
  const { mutate: criar, isPending: criando } = useCriarPlano();
  const { mutate: atualizar, isPending: atualizando } = useAtualizarPlano();
  const { mutate: alternarStatus, isPending: alternando } =
    useAlternarStatusPlano();
  const { mutate: excluir, isPending: excluindo } = useExcluirPlano();

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [editando, setEditando] = useState<PlanoAdmin | null>(null);
  const [nome, setNome] = useState("");
  const [quantidadeCortes, setQuantidadeCortes] = useState("4");
  const [preco, setPreco] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  function abrirNovo() {
    setEditando(null);
    setNome("");
    setQuantidadeCortes("4");
    setPreco("");
    setErro(null);
    setMostrarFormulario(true);
  }

  function abrirEdicao(plano: PlanoAdmin) {
    setEditando(plano);
    setNome(plano.nome);
    setQuantidadeCortes(String(plano.quantidade_cortes));
    setPreco(String(plano.preco));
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

    const cortesNum = Number(quantidadeCortes);
    const precoNum = Number(preco);

    if (!nome.trim() || cortesNum <= 0 || precoNum < 0 || Number.isNaN(precoNum)) {
      setErro("Preencha nome, quantidade de cortes e preço válidos.");
      return;
    }

    const payload = {
      nome: nome.trim(),
      quantidade_cortes: cortesNum,
      preco: precoNum,
    };

    if (editando) {
      atualizar(
        { id: editando.id, payload },
        {
          onSuccess: fecharFormulario,
          onError: (err) => handleErro(err, "Erro ao atualizar plano."),
        }
      );
      return;
    }

    criar(payload, {
      onSuccess: fecharFormulario,
      onError: (err) => handleErro(err, "Erro ao cadastrar plano."),
    });
  }

  function handleExcluir(plano: PlanoAdmin) {
    setErro(null);
    excluir(plano.id, {
      onError: (err) => handleErro(err, "Erro ao excluir plano."),
    });
  }

  const ocupado = criando || atualizando || alternando || excluindo;

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#f5f2ec] flex items-center justify-center text-[#ce6a43]">
            <Award size={18} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#302a25]">Planos</h2>
            <p className="text-xs text-[#6e675f]">
              Gerencie os planos de assinatura e quantidade de cortes mensais.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={mostrarFormulario ? fecharFormulario : abrirNovo}
          className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full bg-[#ce6a43] hover:bg-[#a94827] text-white transition-colors"
        >
          {mostrarFormulario ? <X size={14} /> : <Plus size={14} />}
          <span>{mostrarFormulario ? "Fechar" : "Novo Plano"}</span>
        </button>
      </div>

      {mostrarFormulario && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#faf8f5] border border-[#ded8cf] p-5 flex flex-col gap-3"
        >
          <h3 className="text-sm font-extrabold text-[#302a25]">
            {editando ? `Editando: ${editando.nome}` : "Cadastrar Novo Plano"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#302a25] mb-1">
                Nome do plano *
              </label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: Clube Forja Mensal"
                className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#302a25] mb-1">
                Quantidade de cortes *
              </label>
              <input
                type="number"
                min={1}
                required
                value={quantidadeCortes}
                onChange={(e) => setQuantidadeCortes(e.target.value)}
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
                placeholder="149.90"
                className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
              />
            </div>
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
              {editando ? "Salvar Alterações" : "Cadastrar Plano"}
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
        <p className="text-xs text-[#6e675f]">Carregando planos...</p>
      ) : planos.length === 0 ? (
        <p className="text-xs text-[#6e675f]">Nenhum plano cadastrado.</p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {planos.map((plano) => (
            <div
              key={plano.id}
              className="rounded-2xl border border-[#ded8cf] bg-[#faf8f5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-[#302a25]">
                    {plano.nome}
                  </span>
                  <BadgeStatusAtivo ativo={plano.ativo} />
                </div>
                <p className="text-xs font-semibold text-[#302a25] mt-1">
                  {plano.quantidade_cortes}{" "}
                  {plano.quantidade_cortes === 1 ? "corte" : "cortes"} •{" "}
                  {formatarMoeda(Number(plano.preco))}
                </p>
              </div>

              <BotoesAcaoLinha
                ativo={plano.ativo}
                desabilitado={ocupado}
                aoEditar={() => abrirEdicao(plano)}
                aoAlternarStatus={() =>
                  alternarStatus({ id: plano.id, ativo: plano.ativo })
                }
                aoExcluir={() => handleExcluir(plano)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
