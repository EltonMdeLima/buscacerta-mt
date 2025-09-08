// src/app/auth/login/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import LoginForm from "@/components/LoginForm";

/**
 * @fileoverview Componente da página de login.
 * Esta página gerencia o fluxo de login e redireciona o usuário para a
 * página inicial após a autenticação bem-sucedida.
 */

/**
 * Componente da página de login.
 *
 * @returns {JSX.Element} O componente renderizado.
 */
export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  /**
   * Hook useEffect para gerenciar o redirecionamento de usuários autenticados.
   * Se o usuário já estiver logado (status === "authenticated"), ele é
   * redirecionado para a página inicial (/).
   */
  useEffect(() => {
    // Redireciona para a página inicial se o usuário já estiver autenticado
    if (status === "authenticated") {
      router.push("/home"); // Redireciona para o hub de ações
    }
  }, [status, router]);

  // Exibe uma tela de carregamento enquanto o status de autenticação é verificado
  if (status === "loading") {
    return <div className="text-center mt-20 text-lg">Verificando sessão...</div>;
  }

  // Renderiza o formulário de login para usuários não autenticados
  return (
    <main
      className="relative flex min-h-screen flex-col items-center justify-center bg-city-bg bg-cover bg-center"
    >
      {/* Overlay para escurecer a imagem de fundo e melhorar o contraste */}
      <div className="absolute inset-0 bg-black opacity-70"></div>
      
      {/* O formulário de login será centralizado sobre o overlay */}
      <div className="relative z-10 p-4 w-full flex justify-center">
        <LoginForm />
      </div>
    </main>
  );
}