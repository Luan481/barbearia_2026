import { useState } from "react";
import type { FormEvent } from "react";
import { isAxiosError } from "axios";

import { useCadastrarBarbeiro } from "../hooks/use-admin";

interface FormularioNovoBarbeiroProps {
  aoConcluir: () => void;
  aoCancelar: () => void;
}

export function FormularioNovoBarbeiro({
  aoConcluir,
  aoCancelar,
}: FormularioNovoBarbeiroProps) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  const { mutate: cadastrar, isPending } = useCadastrarBarbeiro();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErro(null);

    if (!nome.trim() || !email.trim() || !senha.trim()) {
      setErro("Nome, e-mail e senha são obrigatórios.");
      return;
    }

    cadastrar(
      {
        nome: nome.trim(),
        email: email.trim(),
        telefone: telefone.trim() || undefined,
        senha,
      },
      {
        onSuccess: () => {
          setNome("");
          setEmail("");
          setTelefone("");
          setSenha("");
          aoConcluir();
        },
        onError: (err) => {
          const msg = isAxiosError<{ error?: string }>(err)
            ? err.response?.data?.error ?? "Erro ao cadastrar barbeiro."
            : "Erro ao cadastrar barbeiro.";
          setErro(msg);
        },
      }
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#faf8f5] border border-[#ded8cf] p-5 flex flex-col gap-3"
    >
      <h3 className="text-sm font-extrabold text-[#302a25]">
        Cadastrar Novo Barbeiro
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-[#302a25] mb-1">
            Nome completo *
          </label>
          <input
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Lucas Andrade"
            className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#302a25] mb-1">
            E-mail *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="barbeiro@forja.com"
            className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#302a25] mb-1">
            Telefone / WhatsApp (opcional)
          </label>
          <input
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(11) 99999-9999"
            className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#302a25] mb-1">
            Senha de acesso *
          </label>
          <input
            type="password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Crie uma senha"
            className="w-full bg-white border border-[#ded8cf] rounded-xl px-3.5 py-2.5 text-sm focus:border-[#ce6a43] focus:outline-none"
          />
        </div>
      </div>

      {erro && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
          {erro}
        </div>
      )}

      <div className="flex justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={aoCancelar}
          className="px-4 py-2 rounded-full border border-[#ded8cf] text-xs font-bold text-[#302a25]"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="px-5 py-2 rounded-full bg-[#302a25] hover:bg-[#1f1b18] text-white text-xs font-bold disabled:opacity-60"
        >
          {isPending ? "Cadastrando..." : "Cadastrar Barbeiro"}
        </button>
      </div>
    </form>
  );
}
