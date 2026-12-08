import { Pencil, Power, Trash2 } from "lucide-react";

interface BotoesAcaoLinhaProps {
  ativo: boolean;
  desabilitado?: boolean;
  aoEditar?: () => void;
  aoAlternarStatus: () => void;
  aoExcluir: () => void;
}

export function BotoesAcaoLinha({
  ativo,
  desabilitado = false,
  aoEditar,
  aoAlternarStatus,
  aoExcluir,
}: BotoesAcaoLinhaProps) {
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      {aoEditar && (
        <button
          type="button"
          onClick={aoEditar}
          disabled={desabilitado}
          title="Editar"
          className="p-2 rounded-xl border border-[#ded8cf] bg-white text-[#302a25] hover:border-[#ce6a43] hover:text-[#ce6a43] transition-colors disabled:opacity-50"
        >
          <Pencil size={14} />
        </button>
      )}
      <button
        type="button"
        onClick={aoAlternarStatus}
        disabled={desabilitado}
        title={ativo ? "Inativar" : "Ativar"}
        className={`p-2 rounded-xl border bg-white transition-colors disabled:opacity-50 ${
          ativo
            ? "border-[#ded8cf] text-[#6e675f] hover:border-amber-400 hover:text-amber-700"
            : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
        }`}
      >
        <Power size={14} />
      </button>
      <button
        type="button"
        onClick={aoExcluir}
        disabled={desabilitado}
        title="Excluir"
        className="p-2 rounded-xl border border-red-200 bg-white text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
