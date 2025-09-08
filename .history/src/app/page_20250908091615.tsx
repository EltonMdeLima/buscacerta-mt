// src/app/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { fetchDesaparecidos } from "@/lib/api"; // Importa a função de API
import DesaparecidoCard from "@/components/DesaparecidoCard"; // Importa o componente do card

/**
 * @fileoverview Componente da página inicial para exibir a lista de pessoas desaparecidas.
 * Este componente gerencia a autenticação do usuário e a busca dos dados da API pública
 * de desaparecidos, exibindo-os em cards responsivos.
 */

// Estrutura de dados simulada para teste (remova em produção)
const mockData = {
  data: [
    {
      id: "1",
      foto_url: "/placeholder.png",
      nome: "Maria da Silva",
      idade: 25,
      data_desaparecimento: "10/08/2024",
      status: "Desaparecido"
    },
    {
      id: "2",
      foto_url: "/placeholder.png",
      nome: "João Pereira",
      idade: 18,
      data_desaparecimento: "01/05/2023",
      status: "Localizado"
    },
  ],
  total: 2,
  page: 1,
  pageSize: 10,
};

/**
 * Componente da página inicial.
 *
 * @returns {JSX.Element} O componente renderizado.
 */
export default function HomePage() {
  // Hook para gerenciar a sessão de autenticação do usuário
  const { data: session, status } = useSession();
  const router = useRouter();

  // Estados para gerenciar o carregamento e os dados da API
  const [apiData, setApiData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  /**
   * Hook useEffect para gerenciar o fluxo de autenticação e busca de dados.
   *
   * 1. Redireciona o usuário para a tela de login se não estiver autenticado.
   * 2. Se a autenticação estiver ok, busca os dados da API de desaparecidos.
   */
  useEffect(() => {
    // Verifica o status da sessão para gerenciar a autenticação
    if (status === "unauthenticated") {
      // Redireciona para a página de login se o usuário não estiver logado
      router.push("/auth/login");
    }
    
    const getDesaparecidos = async () => {
      // Sai da função se ainda estiver autenticando ou se já houver dados
      if (status !== "authenticated" || apiData) {
        return;
      }
      
      try {
        // Inicia o estado de carregamento
        setLoading(true);
        // Busca os dados da API pública
        const result = await fetchDesaparecidos(); 
        
        // Alternativa para usar mock data:
        // const result = mockData;
        
        setApiData(result);
      } catch (err) {
        // Trata erros de requisição
        console.error("Erro ao carregar dados da API:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    getDesaparecidos();
  }, [status, router, apiData]);

  // Exibe tela de carregamento enquanto a sessão e os dados são processados
  if (status === "loading" || loading) {
    return <div className="text-center mt-20 text-lg">Carregando dados...</div>;
  }

  // Exibe tela de erro se a busca de dados falhar
  if (error || !apiData) {
    return <div className="text-center mt-20 text-lg text-red-600">Erro ao carregar os dados. Tente novamente mais tarde.</div>;
  }

  // Renderiza o conteúdo da página após o carregamento bem-sucedido
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold mb-8">Pessoas Desaparecidas</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {apiData.data.map((item: any) => (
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
    </main>
  );
}