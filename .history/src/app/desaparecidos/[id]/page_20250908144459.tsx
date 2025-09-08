// src/app/desaparecidos/[id]/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaSpinner } from "react-icons/fa";
import FormularioAvistamento from "../../../components/FormularioAvistamento";

/**
 * @fileoverview Componente da página de detalhes de um registro de pessoa desaparecida.
 * Esta página busca e exibe os dados completos de um registro e fornece um formulário
 * para o cidadão enviar informações sobre um avistamento.
 */

interface Desaparecido {
  id: string;
  foto_url: string;
  nome: string;
  idade: number;
  data_desaparecimento: string;
  status: 'Desaparecido' | 'Localizado';
  descricao: string;
  // Adicione outros campos necessários aqui, como 'detalhes', 'local_desaparecimento', etc.
}

/**
 * Página de Detalhes de Desaparecido
 * @param {Object} params - Os parâmetros de navegação, contendo o ID.
 * @param {string} params.id - O ID do registro.
 * @returns {JSX.Element} O componente da página de detalhes renderizado.
 */
export default function DesaparecidoDetalhesPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data: session, status } = useSession();
  const router = useRouter();

  const [data, setData] = useState<Desaparecido | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  useEffect(() => {
    const fetchData = async () => {
      if (status !== "authenticated" || !id) return;
      setLoading(true);
      setError(false);

      const accessToken = (session as { accessToken?: string })?.accessToken;
      if (!accessToken) {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        const url = `${process.env.NEXT_PUBLIC_API_URL}/v1/registros/${id}`;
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
        setData(data);
      } catch (err) {
        console.error("Falha ao buscar dados:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, session, status]);

  if (status === "loading" || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl text-primary-gold animate-pulse">
        <FaSpinner className="animate-spin mr-2" /> Carregando detalhes...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-8 bg-gray-50">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Registro não encontrado</h1>
        <p className="text-gray-700">Ocorreu um erro ou o registro não foi localizado.</p>
        <Link href="/desaparecidos" passHref>
          <div className="mt-6 px-4 py-2 border rounded-lg text-gray-700 bg-white hover:bg-gray-100 transition shadow-sm">
            Voltar para a lista
          </div>
        </Link>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-12 lg:p-24 bg-gray-50">
      <div className="w-full max-w-4xl bg-white p-8 rounded-lg shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Detalhes do Registro</h1>
          <Link href="/desaparecidos" passHref>
            <div className="text-primary-gold font-medium hover:underline flex items-center gap-2">
              &larr; Voltar para a lista
            </div>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Imagem da Pessoa */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-lg shadow-lg overflow-hidden">
            <Image
              src={data.foto_url}
              alt={`Foto de ${data.nome}`}
              layout="fill"
              objectFit="cover"
            />
          </div>

          {/* Informações */}
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-4">
                <span className={`px-4 py-1 rounded-full text-sm font-semibold uppercase ${
                    data.status === "Desaparecido" ? "bg-red-500 text-white" : "bg-green-500 text-white"
                }`}>
                    {data.status}
                </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">{data.nome}</h2>
            <p className="text-lg text-gray-700">
                <span className="font-semibold">Idade:</span> {data.idade} anos
            </p>
            <p className="text-lg text-gray-700">
                <span className="font-semibold">Data do Desaparecimento:</span> {new Date(data.data_desaparecimento).toLocaleDateString()}
            </p>
            <p className="text-lg text-gray-700">
                <span className="font-semibold">Descrição:</span> {data.descricao}
            </p>

            {/* Formulário de Avistamento */}
            <h3 className="text-2xl font-bold text-gray-800 mt-8 pt-4 border-t border-gray-200">
              Enviar Informações Adicionais
            </h3>
            <FormularioAvistamento registroId={data.id} />
          </div>
        </div>
      </div>
    </main>
  );
}