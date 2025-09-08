// src/app/api/auth/[...nextauth]/route.ts

import NextAuth from "next-auth";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// --- Definição de Tipos Personalizados para o Token e a Sessão ---
declare module "next-auth" {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
  }
  interface User {
    accessToken?: string;
    refreshToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
  }
}

// URL base da API
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

// Função auxiliar para renovar o token
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch(`${API_URL}/v1/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });
    const refreshedTokens = await response.json();
    if (!response.ok) {
      console.error("Erro da API ao renovar o token:", refreshedTokens);
      return null;
    }
    return {
      ...refreshedTokens,
      expiresAt: Date.now() + 60 * 60 * 1000,
    };
  } catch (error) {
    console.error("Erro ao refrescar o token de acesso:", error);
    return null;
  }
}

// Opções de autenticação principal
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        login: { label: "Login", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Assegura que as credenciais existam antes de prosseguir
        if (!credentials) {
          return null;
        }

        try {
          // Chama o endpoint de login da sua API
          const res = await fetch(`${API_URL}/api/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ login: credentials.login, password: credentials.password }),
          });

          // Se a resposta da API for OK, extrai o usuário e seus tokens
          if (res.ok) {
            const user = await res.json();
            // Retorna o objeto de usuário esperado pelo NextAuth.js
            return {
              id: user.login,
              accessToken: user.accessToken,
              refreshToken: user.refreshToken,
            };
          }

          // Retorna null em caso de falha de autenticação
          return null;
        } catch (error) {
          console.error("Erro no login:", error);
          // Em caso de erro, retorna null para indicar a falha
          return null;
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      // O 'user' é um objeto que só é passado na primeira vez que o token JWT é criado
      if (user) {
        const typedUser = user as { accessToken?: string; refreshToken?: string };
        token.accessToken = typedUser.accessToken;
        token.refreshToken = typedUser.refreshToken;
        // Define uma data de expiração para o token no JWT
        token.expiresAt = Date.now() + 60 * 60 * 1000;
      }
      // Se o token estiver expirado, tenta renová-lo
      if (Date.now() > (token.expiresAt || 0)) {
        const refreshedTokens = await refreshAccessToken(token.refreshToken as string);
        if (refreshedTokens) {
          return {
            ...token,
            accessToken: refreshedTokens.accessToken,
            refreshToken: refreshedTokens.refreshToken,
            expiresAt: refreshedTokens.expiresAt,
          };
        }
      }
      return token;
    },
    async session({ session, token }) {
      // Copia o accessToken do token para a sessão
      session.accessToken = token.accessToken;
      return session;
    },
  },
  pages: { signIn: "/auth/login" },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
