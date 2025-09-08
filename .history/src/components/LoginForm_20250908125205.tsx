// src/components/LoginForm.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";

/**
 * @fileoverview Componente do formulário de login.
 * Este componente gerencia a autenticação do usuário e o redirecionamento após o login.
 * Ele utiliza o NextAuth.js para lidar com o fluxo de credenciais.
 */

/**
 * LoginForm Component
 * * @returns {JSX.Element} O formulário de login renderizado.
 */
export default function LoginForm() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  /**
   * Função para lidar com o envio do formulário.
   * Valida as credenciais e redireciona o usuário para a homepage em caso de sucesso.
   *
   * @param {React.FormEvent} e O evento de formulário.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); // Limpa erros anteriores

    try {
      // Tenta autenticar o usuário com as credenciais fornecidas
      const res = await signIn("credentials", {
        redirect: false, // Evita redirecionamento automático
        login,
        password,
      });

      // Se a resposta contiver um erro, exibe uma mensagem genérica
      if (res?.error) {
        setError("Credenciais inválidas. Verifique seu usuário e senha.");
        return;
      }

      // Se a autenticação for bem-sucedida, redireciona para a página inicial
      router.push("/home");
    } catch (err) {
      console.error("Erro durante o login:", err);
      setError("Ocorreu um erro inesperado. Tente novamente mais tarde.");
    }
  };

  return (
    <div className="bg-dark-background text-dark-text p-8 md:p-10 rounded-lg shadow-2xl w-full max-w-sm flex flex-col items-center">
      {/* Logo da Polícia Judiciária Civil */}
      <Image
        src="/images/policia_civil_logo.png"
        alt="Escudo da Polícia Judiciária Civil"
        width={100}
        height={100}
        className="mb-6"
      />

      <h1 className="text-xl md:text-2xl font-bold text-center mb-2">POLÍCIA JUDICIÁRIA CIVIL</h1>
      <p className="text-sm md:text-base text-center mb-6 text-muted-text">ESTADO DE MATO GROSSO</p>
      <h2 className="text-lg md:text-xl font-semibold text-center mb-8">SISTEMA DE AUTENTICAÇÃO</h2>

      <form onSubmit={handleSubmit} className="w-full space-y-5">
        <div>
          <label htmlFor="login" className="sr-only">
            Usuário
          </label>
          <input
            id="login"
            type="text"
            placeholder="Usuário"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-primary-gold focus:border-primary-gold text-dark-text placeholder-gray-500 transition-colors duration-200"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="sr-only">
            Senha
          </label>
          <input
            id="password"
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-primary-gold focus:border-primary-gold text-dark-text placeholder-gray-500 transition-colors duration-200"
            required
          />
        </div>

        <div className="flex justify-between items-center text-sm">
          <label htmlFor="remember" className="flex items-center text-muted-text">
            <input
              id="remember"
              type="checkbox"
              className="mr-2 h-4 w-4 text-primary-gold bg-gray-800 border-gray-700 rounded focus:ring-primary-gold"
            />
            Lembrar-me
          </label>
          <a href="#" className="text-primary-gold hover:underline">
            Esqueceu a senha?
          </a>
        </div>

        {error && <p className="text-red-500 text-center text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-primary-gold text-dark-background font-semibold hover:bg-yellow-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:ring-offset-2 focus:ring-offset-dark-background"
        >
          ENTRAR
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-gray-700 text-xs text-muted-text text-center space-x-4">
        <span>Acesso seguro e criptografado</span>
        <span>|</span>
        <a href="#" className="hover:underline">Política de Privacidade</a>
        <span>|</span>
        <a href="#" className="hover:underline">Termos de Uso</a>
      </div>
    </div>
  );
}