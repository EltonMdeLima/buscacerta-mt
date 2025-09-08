// src/components/DesaparecidoCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '../lib/date-utils'; // Assumindo que você tem uma função utilitária para formatar datas

/**
 * @fileoverview Componente de Card para exibição de informações de uma pessoa desaparecida/localizada.
 * Este card é usado na página inicial para exibir um resumo das informações,
 * sendo clicável para navegação até a página de detalhes.
 */

// Define as propriedades (props) que o componente espera receber.
interface DesaparecidoCardProps {
  id: string;
  fotoUrl: string;
  nome: string;
  idade: number;
  dataDesaparecimento: string;
  status: 'Desaparecido' | 'Localizado';
}

/**
 * Componente do Card de Pessoa Desaparecida.
 *
 * @param {DesaparecidoCardProps} props - As propriedades do componente.
 * @returns {JSX.Element} O componente renderizado.
 */
export default function DesaparecidoCard({ id, fotoUrl, nome, idade, dataDesaparecimento, status }: DesaparecidoCardProps) {
  // Define a cor do status com base no valor da prop.
  // As classes 'bg-status-desaparecido' e 'bg-status-localizado' são configuradas no tailwind.config.js
  const statusColor = status === 'Desaparecido' ? 'bg-status-desaparecido' : 'bg-status-localizado';

  return (
    <Link href={`/person/${id}`} passHref>
      <div className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform transform hover:scale-105">
        {/* Container da Imagem */}
        <div className="relative w-full h-48">
          <Image
            src={fotoUrl}
            alt={`Foto de ${nome}`}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
            // Adicione um placeholder ou um tratamento de erro para imagens quebradas se necessário
          />
        </div>
        
        {/* Conteúdo do Card */}
        <div className="p-4">
          <h3 className="text-xl font-semibold text-gray-800">{nome}</h3>
          <p className="text-sm text-gray-600 mt-1">
            <span className="font-bold">Idade:</span> {idade} anos
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-bold">Desaparecimento:</span> {new Date(dataDesaparecimento).toLocaleDateString()}
          </p>
        </div>
        
        {/* Badge de Status */}
        <div className={`text-center py-2 text-white font-bold ${statusColor}`}>
          {status}
        </div>
      </div>
    </Link>
  );
}