import type { ReactNode } from "react";
import { LogoMarca } from "./LogoMarca";

interface CabecalhoAppProps {
  larguraMaxima?: string;
  mostrarSubtituloLogo?: boolean;
  conteudoDireita?: ReactNode;
}

export function CabecalhoApp({
  larguraMaxima = "max-w-6xl",
  mostrarSubtituloLogo = true,
  conteudoDireita,
}: CabecalhoAppProps) {
  return (
    <header className="border-b border-[#ded8cf] bg-[#f5f2ec]/90 backdrop-blur-md sticky top-0 z-20">
      <div
        className={`${larguraMaxima} mx-auto px-6 py-4 flex items-center justify-between`}
      >
        <LogoMarca mostrarSubtitulo={mostrarSubtituloLogo} />
        {conteudoDireita}
      </div>
    </header>
  );
}
