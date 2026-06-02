import React from 'react';
import { useGetPokemonDetailsQuery } from '../services/pokemonApi';

interface PokemonCardProps {
  name: string;
  viewMode: 'grid' | 'list';
}

export const PokemonCard: React.FC<PokemonCardProps> = ({ name, viewMode }) => {
  const { data, error, isLoading } = useGetPokemonDetailsQuery(name);

  if (isLoading) return <div className="animate-pulse bg-gray-200 h-32 rounded-lg"></div>;
  if (error || !data) return null;

  const sprite = data.sprites.front_default || 'https://via.placeholder.com/96';
  const types = data.types.map((t: any) => t.type.name).join(', ');

  if (viewMode === 'list') {
    return (
      <div className="bg-blue-400 flex items-center space-x-4 p-4 rounded-lg shadow border border-gray-100 hover:shadow-md transition">
        <img className="w-16 h-16 object-contain" src={sprite} alt={name} />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">#{data.id}</p>
          <p className="text-lg font-bold text-gray-900 capitalize truncate">{name}</p>
          <p className="text-sm text-gray-500 capitalize">Types: {types}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow border border-gray-100 p-6 flex flex-col items-center justify-center hover:shadow-lg transition">
      <span className="text-xs font-bold text-gray-400 self-start">#{data.id}</span>
      <img className="w-32 h-32 object-contain my-2 animate-fade-in" src={sprite} alt={name} />
      <h3 className="text-lg font-bold text-gray-900 capitalize mb-1">{name}</h3>
      <div className="flex gap-1 mt-2">
        {data.types.map((t: any) => (
          <span key={t.type.name} className="px-2 py-0.5 text-xs font-medium rounded bg-gray-100 text-gray-800 capitalize">
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
};