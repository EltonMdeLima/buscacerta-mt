// src/app/api/auth/[...nextauth]/route.ts

import NextAuth from "next-auth";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// --- Definição de Tipos Personalizados para o Token e a Sessão ---
declare module "next-auth" {
  interface Session {
    accessToken?: string;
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

// Função auxiliar para renovar o token
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch(`${process.env.API_URL}/v1/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });
    const refreshedTokens = await response.json();
    if (!response.ok) {
      console.error("Erro da API ao renovar o token:", refreshedTokens);
      throw refreshedTokens;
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
        // --- CÓDIGO TEMPORÁRIO PARA TESTE USANDO VARIÁVEIS DE AMBIENTE ---
        const TEST_LOGIN = process.env.TEST_LOGIN;
        const TEST_PASSWORD = process.env.TEST_PASSWORD;

        if (credentials?.login === TEST_LOGIN && credentials?.password === TEST_PASSWORD) {
          // Se as credenciais de teste forem válidas, retorne um objeto de usuário.
          return {
            id: 'test-user-id',
            name: 'Usuário de Teste',
            email: 'teste@example.com',
            accessToken: 'fake-access-token',
            refreshToken: 'fake-refresh-token',
          };
        }

        // --- FIM DO CÓDIGO TEMPORÁRIO ---

        // Comente o código de teste acima e descomente o código abaixo
        // quando tiver as credenciais reais da API.
        /*
        try {
          const res = await fetch(`${process.env.API_URL}/v1/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ login: credentials?.login, password: credentials?.password }),
          });

          const user = await res.json();
          if (res.ok && user) {
            return {
              id: user.login,
              accessToken: user.accessToken,
              refreshToken: user.refreshToken,
            };
          }
          return null;
        } catch (error) {
          console.error("Erro no login:", error);
          return null;
        }
        */
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const typedUser = user as { accessToken?: string; refreshToken?: string };
        token.accessToken = typedUser.accessToken;
        token.refreshToken = typedUser.refreshToken;
        token.expiresAt = Date.now() + 60 * 60 * 1000;
      }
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
      session.accessToken = token.accessToken;
      return session;
    },
  },
  pages: { signIn: "/auth/login" },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };