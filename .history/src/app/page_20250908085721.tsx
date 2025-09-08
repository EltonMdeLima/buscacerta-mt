// src/app/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <div className="text-center mt-20">Carregando...</div>;
  }

  // Se o usuário está autenticado, exibe o conteúdo da página inicial
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Bem-vindo, {session?.user?.name}!</h1>
      <p className="mt-4 text-lg">Você está logado. Agora pode ver os dados.</p>
    </main>
  );
}