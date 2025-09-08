// src/components/DesaparecidoCard.tsx
import Image from "next/image";
import Link from "next/link";

interface DesaparecidoCardProps {
  id: string;
  fotoUrl: string;
  nome: string;
  idade: number;
  dataDesaparecimento: string;
  status: "Desaparecido" | "Localizado";
}

/**
 * @fileoverview Componente de card para exibir informações de uma pessoa desaparecida.
 * Este card é clicável e redireciona o usuário para a página de detalhes do registro.
 */

/**
 * DesaparecidoCard Component
 * @param {DesaparecidoCardProps} props As propriedades do card.
 * @returns {JSX.Element} O componente de card renderizado.
 */
export default function DesaparecidoCard({
  id,
  fotoUrl,
  nome,
  idade,
  dataDesaparecimento,
  status,
}: DesaparecidoCardProps) {
  return (
    // O componente Link envolve o card inteiro para torná-lo clicável
    <Link href={`/desaparecidos/${id}`} passHref>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden">
        {/* Imagem */}
        <div className="relative w-full h-48">
          <Image
            src={fotoUrl}
            alt={nome}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
          />
          <div className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-semibold uppercase ${
            status === "Desaparecido" ? "bg-red-500 text-white" : "bg-green-500 text-white"
          }`}>
            {status}
          </div>
        </div>

        {/* Informações do card */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 truncate">{nome}</h3>
          <p className="text-sm text-gray-600">Idade: {idade} anos</p>
          <p className="text-xs text-gray-500 mt-1">
            Desaparecido em: {new Date(dataDesaparecimento).toLocaleDateString()}
          </p>
        </div>
      </div>
    </Link>
  );
}