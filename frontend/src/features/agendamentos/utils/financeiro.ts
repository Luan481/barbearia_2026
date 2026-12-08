import type { Agendamento } from "../types/agendamento.types";
import {
  NOMES_MESES,
  formatarDataBR,
  normalizarData,
  paraDataISO,
} from "./formatadores";

export interface GanhosPeriodo {
  ganho: number;
  previsto: number;
  quantidadeConcluidos: number;
  quantidadeAgendados: number;
}

export interface ResumoFinanceiro {
  diario: GanhosPeriodo;
  semanal: GanhosPeriodo;
  mensal: GanhosPeriodo;
  inicioSemanaISO: string;
  fimSemanaISO: string;
  rotuloMes: string;
  ticketMedio: number;
}

function periodoVazio(): GanhosPeriodo {
  return {
    ganho: 0,
    previsto: 0,
    quantidadeConcluidos: 0,
    quantidadeAgendados: 0,
  };
}

function somarAoPeriodo(periodo: GanhosPeriodo, agendamento: Agendamento) {
  const status = agendamento.status.toUpperCase();
  const valor = Number(agendamento.valor || 0);

  if (status === "CONCLUIDO") {
    periodo.ganho += valor;
    periodo.quantidadeConcluidos += 1;
  } else if (status === "AGENDADO") {
    periodo.previsto += valor;
    periodo.quantidadeAgendados += 1;
  }
}

export function calcularResumoFinanceiro(
  agendamentos: Agendamento[],
  dataReferenciaISO: string
): ResumoFinanceiro {
  const [ano, mes, dia] = dataReferenciaISO.split("-").map(Number);
  const dataRef = new Date(ano, mes - 1, dia);
  const diaSemana = dataRef.getDay();

  const inicioSemanaISO = paraDataISO(new Date(ano, mes - 1, dia - diaSemana));
  const fimSemanaISO = paraDataISO(
    new Date(ano, mes - 1, dia + (6 - diaSemana))
  );
  const prefixoMes = dataReferenciaISO.slice(0, 7);

  const diario = periodoVazio();
  const semanal = periodoVazio();
  const mensal = periodoVazio();

  for (const item of agendamentos) {
    const dataItem = normalizarData(item.data);
    if (!dataItem) continue;

    if (dataItem === dataReferenciaISO) {
      somarAoPeriodo(diario, item);
    }
    if (dataItem >= inicioSemanaISO && dataItem <= fimSemanaISO) {
      somarAoPeriodo(semanal, item);
    }
    if (dataItem.startsWith(prefixoMes)) {
      somarAoPeriodo(mensal, item);
    }
  }

  const ticketMedio =
    mensal.quantidadeConcluidos > 0
      ? mensal.ganho / mensal.quantidadeConcluidos
      : 0;

  return {
    diario,
    semanal,
    mensal,
    inicioSemanaISO,
    fimSemanaISO,
    rotuloMes: `${NOMES_MESES[(mes || 1) - 1]} ${ano}`,
    ticketMedio,
  };
}

export function formatarIntervaloCurtoBR(
  inicioISO: string,
  fimISO: string
): string {
  const inicio = formatarDataBR(inicioISO).slice(0, 5);
  const fim = formatarDataBR(fimISO).slice(0, 5);
  return `${inicio} a ${fim}`;
}
