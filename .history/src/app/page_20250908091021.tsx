// src/app/page.tsx
"use client";

import { useState, useEffect } from "react";
import { fetchDesaparecidos } from "@/lib/api";
import DesaparecidoCard from "@/components/DesaparecidoCard";

// Mock de dados para simular a resposta da API enquanto você não tem os dados reais.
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

export default function HomePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getDesaparecidos = async () => {
      try {
        const result = await fetchDesaparecidos(); // Use a API real aqui
        // const result = mockData; // Use o mock para testar o layout
        setData(result);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    getDesaparecidos();
  }, []);

  if (loading) {
    return <div className="text-center mt-20 text-lg">Carregando dados...</div>;
  }

  if (error || !data) {
    return <div className="text-center mt-20 text-lg text-red-600">Erro ao carregar os dados.</div>;
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold mb-8">Pessoas Desaparecidas</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.data.map((item: any) => (
          <DesaparecidoCard
            key={item.id}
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