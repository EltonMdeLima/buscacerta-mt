// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Função auxiliar para refrescar o token
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch("https://abitus-api.geia.vip/v1/refresh-token", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    });

    const refreshedTokens = await response.json();

    if (!response.ok) {
      throw refreshedTokens;
    }

    // Retorna os novos tokens
    return {
      accessToken: refreshedTokens.accessToken,
      refreshToken: refreshedTokens.refreshToken ?? refreshToken,
      expiresAt: Date.now() + 60 * 60 * 1000, // Ajuste para a validade do seu token
    };
  } catch (error) {
    console.error("Erro ao refrescar o token de acesso:", error);
    return null;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        login: { label: "Login", type: "text" }, // Mudado de 'username' para 'login'
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        try {
          // Envia a requisição para a API de login com 'login' e 'password'
          const res = await fetch("https://abitus-api.geia.vip/v1/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              login: credentials?.login,
              password: credentials?.password,
            }),
          });

          const user = await res.json();

          if (res.ok && user) {
            // A API retorna accessToken e refreshToken
            return {
              ...user,
              id: user.login, // O NextAuth.js precisa de um ID. Use o 'login' como ID.
            };
          }
          return null;
        } catch (error) {
          console.error("Erro no login:", error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      // Login inicial
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        // O NextAuth.js usa `exp` (expiração) para saber quando o token precisa ser atualizado.
        // A API da PCJ não fornece, então vamos estimar uma validade de 1 hora.
        token.exp = Math.floor(Date.now() / 1000) + 60 * 60; 
      }

      // Se o token ainda é válido, retorna ele mesmo
      const isTokenExpired = Date.now() / 1000 > token.exp;
      if (!isTokenExpired) {
        return token;
      }

      // Se o token expirou, tenta refrescar
      if (token.refreshToken) {
        const refreshedTokens = await refreshAccessToken(token.refreshToken);
        if (refreshedTokens) {
          // Retorna o token atualizado com o novo accessToken e refreshToken
          return {
            ...token,
            accessToken: refreshedTokens.accessToken,
            refreshToken: refreshedTokens.refreshToken,
            exp: refreshedTokens.expiresAt,
          };
        }
      }

      // Se não for possível refrescar, o token é invalidado, forçando um novo login
      return { ...token, error: "RefreshAccessTokenError" };
    },
    async session({ session, token }) {
      // Repassa o accessToken para a sessão do cliente
      session.accessToken = token.accessToken;
      return session;
    },
  },
  pages: {
    signIn: "/auth/login", // Página de login customizada
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };