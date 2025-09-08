// src/app/auth/login/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from 'next/image'; // Importa o componente Image
import LoginForm from "@/components/LoginForm";

/**
 * @fileoverview Página de login para autenticação de usuários.
 * Este componente implementa a interface de usuário impressionante da tela de login da PJC-MT,
 * gerencia o fluxo de login e redireciona o usuário para a página inicial após a autenticação.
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
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status, router]);

  // Exibe uma tela de carregamento enquanto o status de autenticação é verificado
  if (status === "loading") {
    return <div className="flex justify-center items-center min-h-screen bg-pjc-dark text-pjc-textLight text-lg">Verificando sessão...</div>;
  }

  // Renderiza o formulário de login para usuários não autenticados
  return (
    <main className="flex justify-center items-center min-h-screen bg-pjc-dark login-bg font-roboto">
      <div className="relative z-20 bg-black bg-opacity-85 p-10 md:p-12 rounded-lg shadow-2xl w-full max-w-md text-center border-t-4 border-pjc-yellow">
        {/* Header de Login com Brasão */}
        <div className="mb-8">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Bras%C3%A3o_Pol%C3%ADcia_Civil_Mato_Grosso.svg/1200px-Bras%C3%A3o_Pol%C3%ADcia_Civil_Mato_Grosso.svg.png" // URL do brasão
            alt="Brasão PJC-MT"
            width={100}
            height={100}
            className="mx-auto mb-4"
          />
          <h1 className="text-2xl md:text-3xl font-bold text-pjc-yellow mb-1">POLÍCIA JUDICIÁRIA CIVIL</h1>
          <p className="text-pjc-textLight text-sm md:text-base">ESTADO DE MATO GROSSO</p>
          <h2 className="text-xl md:text-2xl font-semibold text-pjc-textLight mt-2">SISTEMA DE AUTENTICAÇÃO</h2>
        </div>

        {/* Formulário de Login */}
        <LoginForm />

        {/* Links de Rodapé */}
        <div className="mt-8 text-xs md:text-sm text-pjc-textLight text-opacity-70">
          <a href="#" className="hover:text-pjc-yellow transition-colors duration-300 mx-2">Acesso seguro e criptografado</a> |
          <a href="#" className="hover:text-pjc-yellow transition-colors duration-300 mx-2">Política de Privacidade</a> |
          <a href="#" className="hover:text-pjc-yellow transition-colors duration-300 mx-2">Termos de Uso</a>
        </div>
      </div>
    </main>
  );
}