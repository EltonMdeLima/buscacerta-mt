"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface SplashScreenProps {
  // Define a duração em milissegundos para a tela
  duration?: number;
}

export default function SplashScreen({ duration = 3000 }: SplashScreenProps) {
  const router = useRouter();

  useEffect(() => {
    // Define um temporizador para redirecionar para a página de login após a duração
    const timer = setTimeout(() => {
      router.push("/auth/login");
    }, duration);

    // Limpa o temporizador se o componente for desmontado
    return () => clearTimeout(timer);
  }, [router, duration]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      {/* Aqui você pode adicionar o conteúdo da sua tela de boas-vindas */}
      <h1 className="text-3xl font-bold text-gray-800">Bem-vindo(a)!</h1>
      <p className="mt-4 text-gray-600">Carregando...</p>
      {/* Opcional: Adicione uma animação de carregamento */}
      <div className="mt-6 w-16 h-16 border-4 border-t-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  );
}