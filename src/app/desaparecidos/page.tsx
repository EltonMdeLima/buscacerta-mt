"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import DesaparecidoCard from "@/components/DesaparecidoCard";
import Link from "next/link";
import Image from "next/image"; // Importar Image para o placeholder
import { FaSpinner } from "react-icons/fa"; // Você precisará instalar esta biblioteca: npm install react-icons

/**
 * @fileoverview Componente da página de Pessoas Desaparecidas.
 * Este componente gerencia o estado da aplicação para a busca e exibição de
 * registros de pessoas desaparecidas, incluindo paginação, um campo de busca
 * com debounce e um botão de logout. Em caso de erro ou ausência de dados,
 * exibe um carrossel de imagens placeholder.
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

// URL da imagem de placeholder
const PLACEHOLDER_IMAGE_URL = "/images/desaparecido.png";

/**
 * Componente da página Desaparecidos.
 *
 * @returns {JSX.Element} O componente renderizado.
 */
export default function DesaparecidosPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Estados da aplicação
  const [apiData, setApiData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [searchLoading, setSearchLoading] = useState(false);

  /**
   * Função para buscar os dados da API.
   * Envia o termo de busca e a página atual como parâmetros.
   */
  const fetchApiData = async (currentPage: number, currentSearchTerm: string) => {
    if (status !== "authenticated") {
      // Se não autenticado, apenas define o erro e para
      setError(true);
      setLoading(false);
      return;
    }

    const accessToken = session?.accessToken;

    if (!accessToken) {
      setError(true);
      setLoading(false);
      return;
    }

    try {
      if (!loading) { // Apenas mostra o spinner de busca se não for o carregamento inicial da página
        setSearchLoading(true);
      }
      setLoading(true); // Sempre mostra o indicador de carregamento principal
      setError(false); // Reseta o estado de erro antes de uma nova tentativa

      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
        query: currentSearchTerm,
      }).toString();

      const url = `https://abitus-api.geia.vip/v1/ocorrencias/informacoes-desaparecido?${params}`;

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
        console.error("Erro na resposta da API:", response.status, response.statusText);
        setError(true); // Define erro em caso de resposta não OK
        setApiData(null); // Limpa os dados se houver erro
      }
    } catch (err) {
      console.error("Erro ao carregar dados da API:", err);
      setError(true); // Define erro em caso de exceção de rede/fetch
      setApiData(null); // Limpa os dados se houver erro
    } finally {
      setLoading(false); // Finaliza o carregamento principal
      setSearchLoading(false); // Finaliza o spinner de busca
    }
  };

  /**
   * Hook para gerenciar o fluxo de autenticação e a busca inicial dos dados.
   * Redireciona para o login se não autenticado.
   */
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    } else if (status === "authenticated") {
      fetchApiData(page, searchTerm);
    }
  }, [status, router]); // Dependências: status de autenticação e objeto router

  /**
   * Efeito para re-executar a busca sempre que a página ou o termo de busca mudarem.
   * Utiliza um debounce de 500ms para evitar requisições excessivas enquanto o usuário digita.
   */
  useEffect(() => {
    if (status === "authenticated") {
      const timeoutId = setTimeout(() => {
        fetchApiData(page, searchTerm);
      }, 500);
      return () => clearTimeout(timeoutId); // Limpa o timeout anterior se o termo ou página mudarem novamente
    }
  }, [page, searchTerm, status]); // Dependências: página, termo de busca e status de autenticação

  /**
   * Função para realizar o logout do usuário.
   * Redireciona para a página de login após o logout.
   */
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/auth/login" });
  };
  
  // Exibe uma tela de carregamento de sessão em tela cheia enquanto o NextAuth verifica o status
  if (status === "loading") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
        <div className="text-center mt-20 text-lg">Carregando sessão...</div>
      </main>
    );
  }

  // Calcula o total de páginas, com fallback para evitar divisão por zero
  const totalPages = Math.ceil((apiData?.total || 0) / (apiData?.pageSize || 10));
  
  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-12 lg:p-24 bg-gray-50">
      <div className="w-full flex justify-between items-center mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-primary-500">Pessoas Desaparecidas</h1>
        <button
          onClick={handleSignOut}
          className="px-4 py-2 border rounded-lg text-gray-700 bg-white hover:bg-gray-100 transition"
        >
          Sair
        </button>
      </div>

      {/* Barra de Busca com feedback visual */}
      <div className="w-full max-w-xl mb-8 relative">
        <input
          type="text"
          placeholder="Buscar por nome ou detalhes..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1); // Reseta a página para 1 ao mudar o termo de busca
          }}
          className="w-full p-3 border rounded-lg focus:ring-primary-500 focus:border-primary-500 transition-colors pr-10"
        />
        {searchLoading && (
          <FaSpinner className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-500 animate-spin" />
        )}
      </div>

      {/* Área de exibição dos cards, placeholders ou a única foto centralizada */}
      {loading ? ( // Exibe mensagem de carregamento enquanto os dados estão sendo buscados
        <p className="text-center text-gray-500 col-span-full">Carregando dados...</p>
      ) : error || !apiData?.data || apiData.data.length === 0 ? (
        // Se houver erro, ou dados vazios, mostra o carrossel de placeholders
        <>
          {error && ( // Mensagem de erro apenas se houver um erro real
            <p className="text-center text-red-600 col-span-full mb-4">
              Erro ao carregar os dados. Exibindo informações de exemplo.
            </p>
          )}
          {!error && (!apiData?.data || apiData.data.length === 0) && ( // Mensagem de nenhum registro encontrado se não houver erro
            <p className="text-center text-gray-500 col-span-full mb-4">Nenhum registro encontrado. Exibindo informações de exemplo.</p>
          )}
          <div className="flex overflow-x-auto gap-4 py-4 w-full justify-start md:justify-center">
            {Array.from({ length: 10 }).map((_, index) => (
              <div key={index} className="flex-shrink-0 w-48 h-64 bg-gray-200 rounded-lg shadow-md overflow-hidden flex flex-col items-center justify-center p-2">
                <Image
                  src={PLACEHOLDER_IMAGE_URL}
                  alt="Pessoa desaparecida (exemplo)"
                  width={150}
                  height={150}
                  objectFit="contain"
                  className="rounded-full mb-2"
                />
                <p className="text-sm font-semibold text-gray-700 text-center">Pessoa Desconhecida</p>
                <p className="text-xs text-gray-500 text-center">Data: --/--/----</p>
              </div>
            ))}
          </div>
        </>
      ) : apiData?.data.length === 1 ? (
        // Nova condição: Se houver apenas um resultado, exibe centralizado
        <div className="flex justify-center w-full">
          <DesaparecidoCard
            key={apiData.data[0].id}
            id={apiData.data[0].id}
            fotoUrl={apiData.data[0].foto_url}
            nome={apiData.data[0].nome}
            idade={apiData.data[0].idade}
            dataDesaparecimento={apiData.data[0].data_desaparecimento}
            status={apiData.data[0].status}
          />
        </div>
      ) : (
        // Se os dados foram carregados com sucesso e há vários itens, exibe a grade
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {apiData.data.map((item) => (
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
      )}

      {/* Paginação */}
      {totalPages > 1 && !loading && !error && apiData?.data && apiData.data.length > 0 && ( // Paginação só aparece se não estiver carregando, sem erro e com dados
        <div className="flex justify-center items-center mt-12 gap-4">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 border rounded-lg text-primary-500 bg-white hover:bg-gray-100 disabled:opacity-50 transition"
            aria-label="Página anterior"
          >
            Anterior
          </button>
          <span className="text-gray-700">
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages}
            className="px-4 py-2 border rounded-lg text-primary-500 bg-white hover:bg-gray-100 disabled:opacity-50 transition"
            aria-label="Próxima página"
          >
            Próxima
          </button>
        </div>
      )}
    </main>
  );
}