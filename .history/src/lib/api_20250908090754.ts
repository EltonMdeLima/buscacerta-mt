// src/lib/api.ts
import axios from 'axios';

// Você também pode usar a API nativa fetch, mas o Axios é popular e robusto.
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchDesaparecidos(page: number = 1, termoBusca: string = '') {
  try {
    const params = {
      page: page,
      // Supondo que a API suporta um parâmetro 'q' para busca
      q: termoBusca
    };

    const response = await apiClient.get('/v1/ocorrencias/informacoes-desaparecido', { params });
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar dados de desaparecidos:", error);
    // Tratar erros de requisição
    throw error;
  }
}