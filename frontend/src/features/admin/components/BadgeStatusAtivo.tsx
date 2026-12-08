interface BadgeStatusAtivoProps {
  ativo: boolean;
}

export function BadgeStatusAtivo({ ativo }: BadgeStatusAtivoProps) {
  return (
    <span
      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
        ativo
          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
          : "bg-stone-100 text-stone-600 border-stone-200"
      }`}
    >
      {ativo ? "Ativo" : "Inativo"}
    </span>
  );
}
