// src/components/FormularioAvistamento.tsx
"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FaPaperPlane, FaSpinner } from "react-icons/fa";

interface FormularioAvistamentoProps {
  registroId: string;
}

/**
 * @fileoverview Componente de formulário para envio de informações adicionais sobre um avistamento.
 * Este componente coleta a localização e fotos e as envia para a API.
 */

/**
 * FormularioAvistamento Component
 * @param {FormularioAvistamentoProps} props - As propriedades do formulário, incluindo o ID do registro.
 * @returns {JSX.Element} O componente de formulário renderizado.
 */
export default function FormularioAvistamento({ registroId }: FormularioAvistamentoProps) {
  const [localizacao, setLocalizacao] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [fotos, setFotos] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const accessToken = (session as { accessToken?: string })?.accessToken;
    if (!accessToken) {
      setError("Você precisa estar logado para enviar informações.");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("registro_id", registroId);
    formData.append("localizacao", localizacao);
    formData.append("observacoes", observacoes);
    if (fotos) {
      for (let i = 0; i < fotos.length; i++) {
        formData.append("fotos", fotos[i]);
      }
    }

    try {
      // Endpoint de envio de informações, conforme o Projeto Prático
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/informacoes`, {
        method: "POST",
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          // 'Content-Type': 'multipart/form-data' é tratado automaticamente pelo navegador com FormData
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erro ao enviar as informações.");
      }

      setSuccess(true);
      setLocalizacao("");
      setObservacoes("");
      setFotos(null);
    } catch (err: unknown) {
      console.error("Erro no envio:", err);
      if (err instanceof Error) {
        setError(err.message || "Ocorreu um erro inesperado.");
      } else {
        setError("Ocorreu um erro inesperado.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6">
      <div>
        <label htmlFor="localizacao" className="block text-sm font-medium text-gray-700">
          Localização do avistamento
        </label>
        <input
          id="localizacao"
          type="text"
          value={localizacao}
          onChange={(e) => setLocalizacao(e.target.value)}
          placeholder="Ex: Rua A, Bairro C, perto do mercado X"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-gold focus:ring-primary-gold"
          required
        />
      </div>

      <div>
        <label htmlFor="observacoes" className="block text-sm font-medium text-gray-700">
          Observações
        </label>
        <textarea
          id="observacoes"
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
          rows={4}
          placeholder="Descreva o que viu (roupas, comportamento, etc.)"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-gold focus:ring-primary-gold"
          required
        />
      </div>

      <div>
        <label htmlFor="fotos" className="block text-sm font-medium text-gray-700">
          Anexar Fotos
        </label>
        <input
          id="fotos"
          type="file"
          accept="image/*"
          onChange={(e) => setFotos(e.target.files)}
          multiple
          className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-gold file:text-white hover:file:bg-yellow-600"
        />
      </div>

      {loading && (
        <div className="flex items-center justify-center text-primary-gold">
          <FaSpinner className="animate-spin mr-2" /> Enviando...
        </div>
      )}

      {success && (
        <p className="text-green-600 font-semibold text-center">
          Informações enviadas com sucesso! Obrigado pela sua ajuda.
        </p>
      )}

      {error && (
        <p className="text-red-600 font-semibold text-center">
          Erro: {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-4 rounded-lg bg-primary-gold text-white font-semibold hover:bg-yellow-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
      >
        <FaPaperPlane />
        Enviar Informações
      </button>
    </form>
  );
}