import React from 'react';
import { useGetPokemonTypesQuery } from '../services/pokemonApi';

interface SidebarProps {
  selectedType: string;
  onSelectType: (type: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ selectedType, onSelectType }) => {
  const { data, isLoading, error } = useGetPokemonTypesQuery();

  return (
    <aside className="w-full md:w-64 bg-white border-r border-gray-200 h-auto md:h-screen sticky top-0 p-4 overflow-y-auto">
      <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">Categories</h2>
      <nav className="space-y-1">
        <button
          onClick={() => onSelectType('all')}
          className={`w-full text-left px-4 py-2.5 rounded-lg font-medium capitalize transition ${
            selectedType === 'all'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          All Pokémon
        </button>
        {isLoading && <div className="p-4 text-gray-400 text-sm">Loading types...</div>}
        {error && <div className="p-4 text-red-500 text-sm">Error loading types.</div>}
        {data?.results.map((type) => (
          <button 
            key={type.name}
            onClick={() => onSelectType(type.name)}
            className={`w-full text-left px-4 py-2.5 rounded-lg font-medium capitalize transition ${
              selectedType === type.name
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
          }`}
          >
            {type.name}
          </button>
        ))}
      </nav>
    </aside>
  );
};