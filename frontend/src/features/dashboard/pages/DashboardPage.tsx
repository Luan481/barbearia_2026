import { LogOut } from "lucide-react";
import { CabecalhoApp } from "../../../components/CabecalhoApp";
import { useAuth } from "../../auth";
import { PainelAdm } from "../../admin";
import { PainelBarbeiro, PainelCliente } from "../../agendamentos";

export default function DashboardPage() {
  const { session, signOut } = useAuth();
  const tipoUsuario = session?.tipo?.toUpperCase();
  const ehAdm = tipoUsuario === "ADM" || tipoUsuario === "ADMIN";
  const ehBarbeiro = tipoUsuario === "BARBEIRO";

  return (
    <div className="min-h-screen bg-[#f5f2ec] text-[#302a25] flex flex-col">
      <CabecalhoApp
        conteudoDireita={
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-sm font-bold text-[#302a25]">
                {session?.nome ?? "Usuário"}
              </span>
              <span className="text-xs text-[#6e675f]">{session?.email}</span>
            </div>

            <button
              onClick={signOut}
              className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-[#ded8cf] hover:border-[#302a25] hover:bg-[#302a25] hover:text-white transition-all duration-200"
              title="Encerrar sessão"
            >
              <LogOut size={14} />
              <span>Sair</span>
            </button>
          </div>
        }
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10">
        {session &&
          (ehAdm ? (
            <PainelAdm sessao={session} />
          ) : ehBarbeiro ? (
            <PainelBarbeiro sessao={session} />
          ) : (
            <PainelCliente sessao={session} />
          ))}
      </main>

      <footer className="border-t border-[#ded8cf] py-6 text-center text-xs text-[#6e675f]">
        © 2026 Forja Barbearia. Todos os direitos reservados.
      </footer>
    </div>
  );
}
