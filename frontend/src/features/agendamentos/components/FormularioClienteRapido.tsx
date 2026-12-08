import { useState } from "react";
import { isAxiosError } from "axios";

import type { OpcaoUsuario } from "../types/agendamento.types";
import { useCriarClienteRapido } from "../hooks/use-agendamentos";

interface FormularioClienteRapidoProps {
  aoCriar: (cliente: OpcaoUsuario) => void;
}

export function FormularioClienteRapido({
  aoCriar,
}: FormularioClienteRapidoProps) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);

  const { mutate: criarClienteRapido, isPending } = useCriarClienteRapido();

  function handleSalvar() {
    setMensagemErro(null);

    if (!nome.trim()) {
      setMensagemErro("Informe o nome do cliente.");
      return;
    }

    criarClienteRapido(
      {
        nome: nome.trim(),
        telefone: telefone.trim() || undefined,
        email: email.trim() || undefined,
        senha: senha.trim() || undefined,
      },
      {
        onSuccess: (criado) => {
          setNome("");
          setTelefone("");
          setEmail("");
          setSenha("");
          aoCriar(criado);
        },
        onError: (err) => {
          const mensagem = isAxiosError<{ error?: string; message?: string }>(
            err
          )
            ? err.response?.data?.error ??
              err.response?.data?.message ??
              "Não foi possível cadastrar o cliente."
            : "Não foi possível cadastrar o cliente.";
          setMensagemErro(mensagem);
        },
      }
    );
  }

  return (
    <div className="rounded-2xl bg-[#faf8f5] border border-[#ded8cf] p-4 flex flex-col gap-3">
      <p className="text-xs font-semibold text-[#6e675f]">
        Cadastre rapidamente um cliente que ainda não tem conta:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="novo-cliente-nome"
            className="block text-xs font-bold text-[#302a25] mb-1"
          >
            Nome completo *
          </label>
          <input
            id="novo-cliente-nome"
            type="text"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            placeholder="Ex: João Pereira"
            className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="novo-cliente-telefone"
            className="block text-xs font-bold text-[#302a25] mb-1"
          >
            Telefone / WhatsApp (opcional)
          </label>
          <input
            id="novo-cliente-telefone"
            type="tel"
            value={telefone}
            onChange={(event) => setTelefone(event.target.value)}
            placeholder="(11) 99999-9999"
            className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="novo-cliente-email"
            className="block text-xs font-bold text-[#302a25] mb-1"
          >
            E-mail (opcional)
          </label>
          <input
            id="novo-cliente-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="cliente@email.com"
            className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="novo-cliente-senha"
            className="block text-xs font-bold text-[#302a25] mb-1"
          >
            Senha inicial (opcional)
          </label>
          <input
            id="novo-cliente-senha"
            type="password"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            placeholder="Automática se deixar vazio"
            className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm text-[#302a25] focus:border-[#ce6a43] focus:outline-none"
          />
        </div>
      </div>

      {mensagemErro && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
          {mensagemErro}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          disabled={isPending}
          onClick={handleSalvar}
          className="bg-[#ce6a43] hover:bg-[#a94827] text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors disabled:opacity-60"
        >
          {isPending ? "Salvando..." : "Salvar e selecionar"}
        </button>
      </div>
    </div>
  );
}
