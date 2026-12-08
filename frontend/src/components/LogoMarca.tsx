import { Flame } from "lucide-react";

interface LogoMarcaProps {
  tamanho?: "sm" | "md";
  mostrarSubtitulo?: boolean;
}

export function LogoMarca({
  tamanho = "sm",
  mostrarSubtitulo = true,
}: LogoMarcaProps) {
  const tamanhoIcone = tamanho === "md" ? 28 : 24;
  const classeTexto = tamanho === "md" ? "text-2xl" : "text-xl";

  return (
    <div className="flex items-center gap-2">
      <Flame size={tamanhoIcone} className="text-[#ce6a43]" aria-hidden="true" />
      <span className={`${classeTexto} font-black tracking-tight text-[#302a25]`}>
        forja<span className="text-[#ce6a43]">.</span>
      </span>
      {mostrarSubtitulo && (
        <span className="ml-1 border-l border-[#ded8cf] pl-2.5 text-[10px] font-bold tracking-[0.16em] uppercase text-[#6e675f]">
          Barbearia
        </span>
      )}
    </div>
  );
}
