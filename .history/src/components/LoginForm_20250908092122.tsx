// src/components/LoginForm.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

/**
 * @fileoverview Componente de formulário de login.
 * Este componente gerencia o estado do formulário e a lógica de autenticação
 * do usuário via NextAuth.js com a API.
 */

export default function LoginForm() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  /**
   * Manipula a submissão do formulário de login.
   * @param e - O evento de submissão do formulário.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result = await signIn("credentials", {
      redirect: false,
      login,
      password,
    });

    setLoading(false);

    if (result?.ok) {
      router.push("/");
    } else {
      console.error("Login failed:", result?.error);
      alert("Credenciais inválidas. Tente novamente.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-8 border rounded-lg shadow-lg max-w-sm mx-auto mt-20 bg-white">
      <h2 className="text-2xl font-bold text-center text-primary-500">Login</h2>
      <input
        type="text"
        placeholder="Login"
        value={login}
        onChange={(e) => setLogin(e.target.value)}
        className="p-2 border rounded focus:ring-primary-500 focus:border-primary-500"
        required
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 border rounded focus:ring-primary-500 focus:border-primary-500"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-primary-500 text-white p-2 rounded hover:bg-primary-600 transition duration-300 disabled:opacity-50"
      >
        {loading ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}