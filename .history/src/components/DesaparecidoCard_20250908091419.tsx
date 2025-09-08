// src/components/DesaparecidoCard.tsx
import Image from 'next/image';

interface DesaparecidoCardProps {
  id: string;
  fotoUrl: string;
  nome: string;
  idade: number;
  dataDesaparecimento: string;
  status: 'Desaparecido' | 'Localizado';
}

export default function DesaparecidoCard({ id, fotoUrl, nome, idade, dataDesaparecimento, status }: DesaparecidoCardProps) {
  const statusColor = status === 'Desaparecido' ? 'bg-red-500' : 'bg-green-500';

  return (
    <div className="flex flex-col rounded-lg shadow-lg overflow-hidden w-64">
      <div className="relative w-full h-40">
        <Image src={fotoUrl} alt={`Foto de ${nome}`} layout="fill" objectFit="cover" />
      </div>
      <div className="p-4 flex-1">
        <h3 className="text-xl font-semibold mb-2">{nome}</h3>
        <p className="text-gray-600">Idade: {idade} anos</p>
        <p className="text-gray-600">Desaparecimento: {dataDesaparecimento}</p>
      </div>
      <div className={`text-center py-2 text-white font-bold ${statusColor}`}>
        {status}
      </div>
    </div>
  );
}