// src/components/LoginForm.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";

/**
 * @fileoverview Componente do formulário de login (LoginForm).
 *
 * Este componente renderiza a interface completa de login,
 * incluindo o logo, textos de boas-vindas e os campos para
 * usuário e senha, juntamente com opções de "Lembrar-me" e
 * "Esqueceu a senha?". Ele gerencia o estado local para as
 * credenciais do usuário e mensagens de erro, e orquestra
 * a autenticação via NextAuth.js.
 *
 * Após uma autenticação bem-sucedida, o usuário é redirecionado
 * para a página "/home" (o hub de ações).
 *
 * @remarks
 * As cores, espaçamentos e estilos são aplicados para corresponder
 * **identicamente** ao arquivo de imagem de referência fornecido.
 * Para isso, são utilizadas classes Tailwind CSS e cores customizadas
 * definidas em `tailwind.config.js`.
 */

/**
 * LoginForm Component
 *
 * @returns {JSX.Element} O formulário de login completo, estilizado para ser idêntico à imagem.
 */
export default function LoginForm() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  /**
   * Manipula o evento de submissão do formulário de login.
   * Tenta autenticar o usuário usando NextAuth.js.
   * Em caso de sucesso, redireciona para a página inicial (/home).
   * Em caso de falha, exibe uma mensagem de erro.
   *
   * @param {React.FormEvent} e O evento de formulário nativo.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); // Limpa quaisquer erros anteriores

    try {
      const res = await signIn("credentials", {
        redirect: false,
        login,
        password,
      });

      if (res?.error) {
        setError("Credenciais inválidas. Verifique seu usuário e senha.");
        return;
      }

      router.push("/home");
    } catch (err) {
      console.error("Erro inesperado durante o login:", err);
      setError("Ocorreu um erro inesperado. Tente novamente mais tarde.");
    }
  };

  return (
    <div className="bg-form-bg text-dark-text p-8 md:p-10 rounded-lg shadow-2xl w-full max-w-sm flex flex-col items-center">
      {/* Imagem do escudo da Polícia Judiciária Civil */}
      <Image
        src="/images/policia_civil_logo.png" // Verifique este caminho no seu `public/images`
        alt="Escudo da Polícia Judiciária Civil - Mato Grosso"
        width={100}
        height={100}
        className="mb-6 object-contain"
        priority
      />

      {/* Título principal e subtítulo */}
      <h1 className="text-xl md:text-2xl font-bold text-center mb-1 text-dark-text tracking-wide uppercase">
        POLÍCIA JUDICIÁRIA CIVIL
      </h1>
      <p className="text-sm md:text-base text-center mb-6 text-muted-text uppercase tracking-wider">
        ESTADO DE MATO GROSSO
      </p>
      <h2 className="text-lg md:text-xl font-semibold text-center mb-8 text-dark-text tracking-wide uppercase">
        SISTEMA DE AUTENTICAÇÃO
      </h2>

      {/* Formulário de login */}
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
            className="w-full p-3 rounded-lg bg-input-bg border border-input-border focus:ring-primary-gold focus:border-primary-gold text-dark-text placeholder-placeholder-text transition-colors duration-200 shadow-inner outline-none"
            required
            autoComplete="username"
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
            className="w-full p-3 rounded-lg bg-input-bg border border-input-border focus:ring-primary-gold focus:border-primary-gold text-dark-text placeholder-placeholder-text transition-colors duration-200 shadow-inner outline-none"
            required
            autoComplete="current-password"
          />
        </div>

        {/* Seção "Lembrar-me" e "Esqueceu a senha?" */}
        <div className="flex justify-between items-center text-sm mt-5 mb-5">
          <label htmlFor="remember" className="flex items-center text-muted-text cursor-pointer">
            <input
              id="remember"
              type="checkbox"
              className="mr-2 h-4 w-4 text-primary-gold bg-input-bg border-input-border rounded focus:ring-primary-gold accent-primary-gold cursor-pointer"
            />
            Lembrar-me
          </label>
          <a href="#" className="text-primary-gold hover:underline text-sm font-medium">
            Esqueceu a senha?
          </a>
        </div>

        {/* Exibição de mensagens de erro */}
        {error && <p className="text-red-500 text-center text-sm mt-4">{error}</p>}

        {/* Botão ENTRAR */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-gold text-dark-background font-semibold hover:opacity-90 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:ring-offset-2 focus:ring-offset-form-bg shadow-lg"
        >
          ENTRAR
        </button>
      </form>

      {/* Seção de rodapé com informações de segurança e termos */}
      <div className="mt-8 pt-6 border-t border-gray-700 text-xs text-muted-text text-center space-x-4 flex flex-wrap justify-center items-center">
        <span>Acesso seguro e criptografado</span>
        <span>|</span>
        <a href="#" className="hover:underline">Política de Privacidade</a>
        <span>|</span>
        <a href="#" className="hover:underline">Termos de Uso</a>
      </div>
    </div>
  );
}