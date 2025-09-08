"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import DesaparecidoCard from "@/components/DesaparecidoCard";

/**
 * @fileoverview Componente da página inicial.
 * Este componente gerencia o estado da aplicação para a busca e exibição de
 * registros de pessoas desaparecidas ou localizadas, incluindo paginação e
 * um campo de busca.
 */

// Define os tipos para a resposta da API e para um registro individual
interface ApiResponse {
  data: Desaparecido[];
  total: number;
  page: number;
  pageSize: number;
}

interface Desaparecido {
  id: string;
  foto_url: string;
  nome: string;
  idade: number;
  data_desaparecimento: string;
  status: 'Desaparecido' | 'Localizado';
}

/**
 * Componente da HomePage.
 *
 * @returns {JSX.Element} O componente renderizado.
 */
export default function HomePage() {
  interface SessionWithToken {
    accessToken?: string;
    [key: string]: unknown;
  }
  const { data: session, status } = useSession() as { data: SessionWithToken | null, status: string };
  const router = useRouter();

  // Estados da aplicação
  const [apiData, setApiData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  /**
   * Função para buscar os dados da API.
   * Envia o termo de busca e a página atual como parâmetros.
   */
  const fetchApiData = async (currentPage: number, currentSearchTerm: string) => {
    const accessToken = session?.accessToken;
    if (status !== "authenticated") return;

    if (!accessToken) {
      setError(true);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);

      // Parâmetros para a requisição de busca e paginação
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10', // Padrão de 10 registros por página
        query: currentSearchTerm,
      }).toString();

      const url = `https://abitus-api.geia.vip/v1/pessoas-desaparecidas?${params}`;

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data: ApiResponse = await response.json();
        setApiData(data);
      } else {
        // Trata erros de requisição
        console.error("Erro na resposta da API:", response.status, response.statusText);
        setError(true);
      }
    } catch (err) {
      console.error("Erro ao carregar dados da API:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Hook para gerenciar o fluxo de autenticação e a busca inicial dos dados.
   */
  useEffect(() => {
    if (status === "unauthenticated") {
      // Redireciona para a página de login se não estiver autenticado
      router.push("/auth/login");
    } else if (status === "authenticated") {
      // Se autenticado, busca os dados da API
      fetchApiData(page, searchTerm);
    }
  }, [status, router]);

  /**
   * Efeito para re-renderizar a busca sempre que a página ou o termo de busca mudarem.
   */
  useEffect(() => {
    // Impede a chamada dupla na renderização inicial
    if (status === "authenticated") {
      const timeoutId = setTimeout(() => {
        fetchApiData(page, searchTerm);
      }, 500); // Debounce de 500ms para evitar requisições excessivas
      return () => clearTimeout(timeoutId);
    }
  }, [page, searchTerm]);

  // Exibe a tela de carregamento
  if (status === "loading" || loading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
        <div className="text-center mt-20 text-lg">Carregando dados...</div>
      </main>
    );
  }

  // Exibe mensagem de erro
  if (error || !apiData) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
        <div className="text-center mt-20 text-lg text-red-600">
          Erro ao carregar os dados. Tente novamente mais tarde.
        </div>
      </main>
    );
  }

  // Conteúdo principal da página
  const totalPages = Math.ceil(apiData.total / apiData.pageSize);

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-12 lg:p-24 bg-gray-50">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-primary-500 text-center">Pessoas Desaparecidas</h1>

      {/* Barra de Busca */}
      <div className="w-full max-w-xl mb-8">
        <input
          type="text"
          placeholder="Buscar por nome ou detalhes..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1); // Reinicia a página para 1 em cada nova busca
          }}
          className="w-full p-3 border rounded-lg focus:ring-primary-500 focus:border-primary-500 transition-colors"
        />
      </div>

      {/* Lista de Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {apiData.data.length > 0 ? (
          apiData.data.map((item) => (
            <DesaparecidoCard
              key={item.id}
              id={item.id}
              fotoUrl={item.foto_url}
              nome={item.nome}
              idade={item.idade}
              dataDesaparecimento={item.data_desaparecimento}
              status={item.status}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">Nenhum registro encontrado.</p>
        )}
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-12 gap-4">
          <button
            onClick={() => setPage(prev => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 border rounded-lg text-primary-500 bg-white hover:bg-gray-100 disabled:opacity-50 transition"
          >
            Anterior
          </button>
          <span className="text-gray-700">Página {page} de {totalPages}</span>
          <button
            onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages}
            className="px-4 py-2 border rounded-lg text-primary-500 bg-white hover:bg-gray-100 disabled:opacity-50 transition"
          >
            Próxima
          </button>
        </div>
      )}
    </main>
  );
}