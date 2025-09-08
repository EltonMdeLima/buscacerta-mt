// src/app/page.tsx
"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

/**
 * @fileoverview Componente da página inicial.
 * Esta página serve como um hub de navegação central para a aplicação.
 */

/**
 * Componente da HomePage.
 *
 * @returns {JSX.Element} O componente renderizado.
 */
export default function HomePage() {
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/auth/login" });
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-12 lg:p-24 bg-gray-50">
      <div className="w-full flex justify-end items-center mb-8">
        <button
          onClick={handleSignOut}
          className="px-4 py-2 border rounded-lg text-gray-700 bg-white hover:bg-gray-100 transition shadow-sm"
        >
          Sair
        </button>
      </div>

      <div className="flex flex-col items-center justify-center flex-grow w-full max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-extrabold text-primary-500 mb-12 text-center">
          Bem-vindo à Plataforma de Busca
        </h1>
        <div className="flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-8 w-full justify-center">

          {/* Botão de Desaparecidos */}
          <Link href="/desaparecidos" passHref>
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 w-full md:w-80 h-96 flex flex-col items-center justify-center p-6 cursor-pointer transform hover:-translate-y-2">
              <div className="relative w-48 h-48 mb-4">
                <Image
                  src="http://googleusercontent.com/image_generation_content/0"
                  alt="Ícone de Desaparecidos"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <p className="text-xl font-bold text-gray-800 text-center">Desaparecidos</p>
            </div>
          </Link>

          {/* Botão de Pessoas Encontradas (ou outra funcionalidade) */}
          <Link href="/encontrados" passHref>
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 w-full md:w-80 h-96 flex flex-col items-center justify-center p-6 cursor-pointer transform hover:-translate-y-2">
              <div className="relative w-48 h-48 mb-4">
                <Image
                  src="http://googleusercontent.com/image_generation_content/0"
                  alt="Ícone de Pessoas Encontradas"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <p className="text-xl font-bold text-gray-800 text-center">Pessoas Encontradas</p>
            </div>
          </Link>

        </div>
      </div>
    </main>
  );
}