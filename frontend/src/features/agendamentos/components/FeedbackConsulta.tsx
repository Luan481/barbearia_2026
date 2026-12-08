interface FeedbackConsultaProps {
  carregando: boolean;
  erro: boolean;
  mensagemCarregando: string;
  mensagemErro: string;
}

export function FeedbackConsulta({
  carregando,
  erro,
  mensagemCarregando,
  mensagemErro,
}: FeedbackConsultaProps) {
  if (carregando) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-[#ded8cf] text-center text-sm text-[#6e675f]">
        {mensagemCarregando}
      </div>
    );
  }

  if (erro) {
    return (
      <div className="bg-red-50 rounded-3xl p-6 border border-red-200 text-center text-sm font-semibold text-red-700">
        {mensagemErro}
      </div>
    );
  }

  return null;
}
