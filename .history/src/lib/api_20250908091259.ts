// src/lib/api.ts
import axios from 'axios';

// Crie uma instância do Axios para reutilização e configuração da URL base
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Busca a lista de pessoas desaparecidas na API.
 * @param page - O número da página a ser buscada.
 * @param termoBusca - O termo de busca para filtrar os resultados.
 */
export async function fetchDesaparecidos(page: number = 1, termoBusca: string = '') {
  try {
    const params = {
      page: page,
      // O nome do parâmetro de busca pode variar na API,
      // aqui usamos 'q' como um exemplo comum.
      q: termoBusca
    };

    const response = await apiClient.get('/v1/ocorrencias/informacoes-desaparecido', { params });
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar dados de desaparecidos:", error);
    throw error;
  }
}