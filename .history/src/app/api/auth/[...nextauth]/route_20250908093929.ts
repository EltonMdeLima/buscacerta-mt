// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";

// Função auxiliar para renovar o token
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch("https://abitus-api.geia.vip/v1/refresh-token", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    const data = await response.json();

    if (response.ok) {
      return {
        ...data, // Retorna accessToken e refreshToken
        expiresIn: Date.now() + 15 * 60 * 1000, // Define uma nova validade para o token (15 minutos)
      };
    }
    return null;
  } catch (error) {
    console.error("Erro ao renovar o token:", error);
    return null;
  }
}

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        login: { label: "Login", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.login || !credentials?.password) {
          return null;
        }

        try {
          const response = await fetch("https://abitus-api.geia.vip/v1/login", {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ login: credentials.login, password: credentials.password }),
          });

          if (response.ok) {
            const data = await response.json();
            return {
              id: data.accessToken,
              name: credentials.login,
              email: `${credentials.login}@email.com`,
              accessToken: data.accessToken,
              refreshToken: data.refreshToken,
              // Adiciona um tempo de expiração para o token (15 minutos a partir de agora)
              expiresIn: Date.now() + 15 * 60 * 1000,
            };
          } else {
            return null;
          }
        } catch (error) {
          console.error("Erro na requisição de login para a API:", error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      // Se o usuário fez login (primeira vez), salva os tokens
      if (user) {
        token.accessToken = (user as any).accessToken;
        token.refreshToken = (user as any).refreshToken;
        token.expiresIn = (user as any).expiresIn;
      }
      
      // Se o token ainda é válido, não faz nada
      if (Date.now() < (token as any).expiresIn) {
        return token;
      }

      // Se o token expirou, tenta renová-lo
      const newToken = await refreshAccessToken(token.refreshToken as string);
      
      if (newToken) {
        return newToken;
      }

      // Se a renovação falhou, retorna o token antigo
      return token;
    },
    async session({ session, token }) {
      // Adiciona o accessToken à sessão para ser usado nos componentes
      (session as any).accessToken = token.accessToken;
      return session;
    },
  },
});

export { handler as GET, handler as POST };