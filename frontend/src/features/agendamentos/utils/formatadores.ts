export const HORARIOS_PADRAO = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

export const NOMES_MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export const DIAS_SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function paraDataISO(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function obterHojeISO(): string {
  return paraDataISO(new Date());
}

export function obterHoraAtualHHMM(): string {
  const agora = new Date();
  const horas = String(agora.getHours()).padStart(2, "0");
  const minutos = String(agora.getMinutes()).padStart(2, "0");
  return `${horas}:${minutos}`;
}

export function ehDataHoraPassada(dataISO: string, horaHHMM: string): boolean {
  const hoje = obterHojeISO();
  if (dataISO < hoje) return true;
  if (dataISO > hoje) return false;
  return horaHHMM.slice(0, 5) <= obterHoraAtualHHMM();
}

export function normalizarData(valor: string): string {
  return valor ? valor.slice(0, 10) : "";
}

export function normalizarHora(valor: string): string {
  return valor ? valor.slice(0, 5) : "";
}

export function formatarMoeda(valor: number): string {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatarDataBR(dataISO: string): string {
  const normalizada = normalizarData(dataISO);
  if (!normalizada) return "";
  const [ano, mes, dia] = normalizada.split("-");
  return `${dia}/${mes}/${ano}`;
}

// Duração assumida quando nenhum serviço foi escolhido ainda (intervalo entre horários).
export const DURACAO_PADRAO_MIN = 60;

function paraMinutos(hora: string): number {
  const [h, m] = hora.slice(0, 5).split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

/**
 * Horários da grade em que um atendimento de `duracao` minutos
 * sobreporia algum intervalo já ocupado.
 */
export function calcularHorariosIndisponiveis(
  ocupados: Array<{ inicio: string; fim: string }>,
  duracao: number
): Set<string> {
  const duracaoFinal = duracao > 0 ? duracao : DURACAO_PADRAO_MIN;
  const indisponiveis = new Set<string>();

  for (const horario of HORARIOS_PADRAO) {
    const inicio = paraMinutos(horario);
    const fim = inicio + duracaoFinal;
    const conflita = ocupados.some(
      (intervalo) =>
        inicio < paraMinutos(intervalo.fim) && paraMinutos(intervalo.inicio) < fim
    );
    if (conflita) indisponiveis.add(horario);
  }

  return indisponiveis;
}
