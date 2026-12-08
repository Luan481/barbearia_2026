import { useState } from "react";
import { User, UserPlus, X } from "lucide-react";

import type { OpcaoUsuario } from "../types/agendamento.types";
import { FormularioClienteRapido } from "./FormularioClienteRapido";

interface SecaoSelecionarClienteProps {
  clientes: OpcaoUsuario[];
  carregando: boolean;
  clienteSelecionadoId: string;
  aoSelecionarCliente: (clienteId: string) => void;
}

export function SecaoSelecionarCliente({
  clientes,
  carregando,
  clienteSelecionadoId,
  aoSelecionarCliente,
}: SecaoSelecionarClienteProps) {
  const [mostrarNovoFormulario, setMostrarNovoFormulario] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);

  function handleClienteCriado(criado: OpcaoUsuario) {
    aoSelecionarCliente(criado.id);
    setMostrarNovoFormulario(false);
    setMensagemSucesso(`Cliente "${criado.nome}" cadastrado e selecionado.`);
  }

  return (
    <section className="bg-white rounded-3xl p-6 border border-[#ded8cf] shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <label
          htmlFor="cliente"
          className="flex items-center gap-2 text-sm font-extrabold text-[#302a25]"
        >
          <User size={16} className="text-[#ce6a43]" />
          <span>Cliente</span>
        </label>

        <button
          type="button"
          onClick={() => {
            setMostrarNovoFormulario((prev) => !prev);
            setMensagemSucesso(null);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#ce6a43] text-[#ce6a43] hover:bg-[#ce6a43] hover:text-white transition-colors"
        >
          {mostrarNovoFormulario ? (
            <>
              <X size={13} />
              <span>Cancelar cadastro</span>
            </>
          ) : (
            <>
              <UserPlus size={13} />
              <span>Cadastrar novo cliente</span>
            </>
          )}
        </button>
      </div>

      {mensagemSucesso && (
        <div className="mb-3 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-700">
          {mensagemSucesso}
        </div>
      )}

      {mostrarNovoFormulario ? (
        <FormularioClienteRapido aoCriar={handleClienteCriado} />
      ) : carregando ? (
        <p className="text-xs text-[#6e675f]">Carregando clientes...</p>
      ) : clientes.length === 0 ? (
        <p className="text-xs text-[#6e675f]">
          Nenhum cliente ativo cadastrado. Clique em &quot;Cadastrar novo
          cliente&quot; acima.
        </p>
      ) : (
        <select
          id="cliente"
          value={clienteSelecionadoId}
          onChange={(event) => aoSelecionarCliente(event.target.value)}
          className="w-full bg-[#faf8f5] border border-[#ded8cf] rounded-xl px-4 py-3 text-sm font-medium text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
        >
          {clientes.map((cliente) => (
            <option key={cliente.id} value={cliente.id}>
              {cliente.nome}
              {cliente.telefone ? ` • ${cliente.telefone}` : ""}
              {!cliente.email.endsWith("@sememail.local")
                ? ` (${cliente.email})`
                : ""}
            </option>
          ))}
        </select>
      )}
    </section>
  );
}
