// src/components/SplashScreen.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

/**
 * @fileoverview Componente da tela de boas-vindas (splash screen).
 * Exibe uma tela inicial por uma duração específica antes de redirecionar o usuário.
 */

/**
 * SplashScreen Component
 *
 * @param {object} props As propriedades do componente.
 * @param {number} [props.duration=3000] A duração em milissegundos para a exibição da tela.
 * @returns {JSX.Element} O componente de tela de boas-vindas renderizado.
 */
export default function SplashScreen({ duration = 3000 }: { duration?: number }) {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Redireciona para a página de login após a duração especificada
      router.push("/auth/login");
    }, duration);

    // Limpa o temporizador se o componente for desmontado para evitar vazamento de memória
    return () => clearTimeout(timer);
  }, [router, duration]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800">
      <div className="flex items-center space-x-4">
        <Image
          src="/images/brasao-pjc-mt.png"
          alt="Logo da PJC"
          width={64}
          height={64}
        />
        <h1 className="text-4xl font-extrabold">Bem-vindo(a)!</h1>
      </div>
      <p className="mt-4 text-lg">Carregando o sistema...</p>
    </div>
  );
}