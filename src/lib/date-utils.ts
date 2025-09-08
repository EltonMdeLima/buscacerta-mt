// src/lib/date-utils.ts

/**
 * @fileoverview Funções utilitárias para formatação de datas.
 */

/**
 * Formata uma string de data ISO 8601 (por exemplo, "2023-10-27T10:00:00Z")
 * para o formato de data local (por exemplo, "27/10/2023").
 *
 * @param {string} dateString - A string de data a ser formatada.
 * @returns {string} A data formatada como string. Retorna uma string vazia se a entrada for inválida.
 */
export function formatDate(dateString: string): string {
  if (!dateString) {
    return '';
  }
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return '';
    }
    return date.toLocaleDateString();
  } catch (error) {
    console.error("Erro ao formatar a data:", error);
    return '';
  }
}