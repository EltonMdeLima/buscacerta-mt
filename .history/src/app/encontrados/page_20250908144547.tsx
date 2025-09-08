// src/app/encontrados/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import DesaparecidoCard from "@/components/DesaparecidoCard";
import Link from "next/link";
import { FaSpinner } from "react-icons/fa";

/**
 * @fileoverview Componente da página de Pessoas Encontradas.
 * Este componente gerencia o estado da aplicação para a busca e exibição de
 * registros de pessoas localizadas, incluindo paginação, um campo de busca
 * com debounce e um botão de logout.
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
 * Componente da página Encontrados.
 *
 * @returns {JSX.Element} O componente renderizado.
 */
export default function EncontradosPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Estados da aplicação
  const [apiData, setApiData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false); // Inicia como false para não carregar de cara
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const totalPages = apiData ? Math.ceil(apiData.total / apiData.pageSize) : 1;

  // Gerencia o redirecionamento de usuários
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  // Função para buscar dados da API
  const fetchData = async () => {
    if (status !== "authenticated") return;
    setLoading(true); // Ativa o estado de carregamento antes de buscar

    // Use o accessToken para autenticar a requisição
    const accessToken = (session as { accessToken?: string })?.accessToken;
    if (!accessToken) {
      console.error("Access Token não encontrado.");
      setError(true);
      setLoading(false);
      return;
    }

    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        pageSize: "12",
        searchTerm: searchTerm,
        status: "Localizado" // Filtro para buscar apenas registros "Localizado"
      });

      const url = `${process.env.NEXT_PUBLIC_API_URL}/v1/registros?${queryParams.toString()}`;

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status}`);
      }

      const data = await response.json();
      setApiData(data);
      setError(false);
    } catch (err) {
      console.error("Falha ao buscar dados:", err);
      setError(true);
    } finally {
      setLoading(false); // Desativa o estado de carregamento
    }
  };

  // Debounce para a pesquisa: a busca só é ativada após a digitação
  useEffect(() => {
    // Se o termo de busca estiver vazio, não faz a requisição inicial
    if (searchTerm === "" && page === 1) {
        setApiData(null); // Limpa os dados
        setLoading(false);
        return;
    }

    const handler = setTimeout(() => {
      setPage(1); // Reseta a página para 1 em cada nova busca
      fetchData();
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, session]);

  // Atualiza os dados quando a página muda
  useEffect(() => {
    fetchData();
  }, [page]);
  
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/auth/login" });
  };

  // Exibe tela de carregamento ou erro
  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl text-primary-gold animate-pulse">
        <FaSpinner className="animate-spin mr-2" /> Verificando sessão...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-8 bg-gray-50">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Erro ao carregar os dados</h1>
        <p className="text-gray-700">Não foi possível conectar com o servidor. Por favor, tente novamente mais tarde.</p>
        <button
          onClick={handleSignOut}
          className="mt-6 px-4 py-2 border rounded-lg text-gray-700 bg-white hover:bg-gray-100 transition shadow-sm"
        >
          Sair
        </button>
      </div>
    );
  }

  if (!session) {
    return null; // O redirecionamento já está sendo tratado no useEffect
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-12 lg:p-24 bg-gray-50">
      <div className="w-full max-w-6xl mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Pessoas Encontradas</h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={handleSignOut}
            className="px-4 py-2 border rounded-lg text-gray-700 bg-white hover:bg-gray-100 transition shadow-sm"
          >
            Sair
          </button>
        </div>
      </div>

      <div className="w-full max-w-6xl mb-8">
        <input
          type="text"
          placeholder="Pesquisar por nome ou CPF..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-gold transition-shadow shadow-sm"
        />
      </div>

      {/* Navegação de retorno para o hub */}
      <div className="w-full max-w-6xl mb-8">
        <Link href="/home" passHref>
          <div className="text-primary-gold font-medium hover:underline flex items-center gap-2">
            &larr; Voltar para o hub de ações
          </div>
        </Link>
      </div>

      {loading && (
        <div className="flex justify-center items-center h-48">
          <FaSpinner className="animate-spin text-3xl text-primary-gold" />
        </div>
      )}

      {!loading && (
        <div className="w-full max-w-6xl">
            {apiData?.data && apiData.data.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {apiData?.data.map((item) => (
                        <DesaparecidoCard
                            key={item.id}
                            id={item.id}
                            fotoUrl={item.foto_url}
                            nome={item.nome}
                            idade={item.idade}
                            dataDesaparecimento={item.data_desaparecimento}
                            status={item.status}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-500 mt-12">Nenhum registro encontrado.</p>
            )}
        </div>
      )}

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-12 gap-4">
          <button
            onClick={() => setPage(prev => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 border rounded-lg text-primary-gold bg-white hover:bg-gray-100 disabled:opacity-50 transition"
          >
            Anterior
          </button>
          <span className="text-gray-700">Página {page} de {totalPages}</span>
          <button
            onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages}
            className="px-4 py-2 border rounded-lg text-primary-gold bg-white hover:bg-gray-100 disabled:opacity-50 transition"
          >
            Próxima
          </button>
        </div>
      )}
    </main>
  );
}