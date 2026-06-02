
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { PokemonCard } from './components/PokemonCard';
import { useGetPokemonListQuery, useGetPokemonByTypeQuery } from './services/pokemonApi';

export const App: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(0);
  const limit = 20;

  // Reset pagination on type change
  useEffect(() => {
    setPage(0);
  }, [selectedType]);

  // Conditional API Hooks based on selected view mode
  const { 
    data: allData, 
    isLoading: isLoadingAll, 
    isFetching: isFetchingAll 
  } = useGetPokemonListQuery(
    { limit, offset: page * limit }, 
    { skip: selectedType !== 'all' }
  );

  const { 
    data: typeData, 
    isLoading: isLoadingType,
    isFetching: isFetchingType 
  } = useGetPokemonByTypeQuery(
    selectedType, 
    { skip: selectedType === 'all' }
  );

  // Normalize data depending on source
  const getDisplayedPokemon = () => {
    if (selectedType === 'all') {
      return allData?.results || [];
    }
    return typeData?.pokemon.map((p) => p.pokemon) || [];
  };

  const filteredPokemon = getDisplayedPokemon().filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isLoading = selectedType === 'all' ? isLoadingAll || isFetchingAll : isLoadingType || isFetchingType;

  return (
    <>
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 text-gray-900">
      <Sidebar selectedType={selectedType} onSelectType={setSelectedType} />

      <main className=" flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search Pokémon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />

          <div className="flex items-center gap-2 border border-gray-200 bg-white p-1 rounded-lg shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded text-sm font-medium transition ${
                viewMode === 'grid' ? 'bg-gray-100 text-blue-600' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded text-sm font-medium transition ${
                viewMode === 'list' ? 'bg-gray-100 text-blue-600' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              List
            </button>
          </div>
        </div>

        {/* Content Area */}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredPokemon.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No Pokémon found matching your criteria.</div>
        ) : (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" 
            : "flex flex-col gap-3"
          }>
            {filteredPokemon.map((p) => (
              <PokemonCard key={p.name} name={p.name} viewMode={viewMode} />
            ))}
          </div>
        )}

        {/* Pagination Section (Only displays on "All" view) */}
        {selectedType === 'all' && !searchQuery && (
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-gray-200">
            <button
              disabled={page === 0}
              onClick={() => setPage((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">Page {page + 1}</span>
            <button
              disabled={!allData?.next}
              onClick={() => setPage((prev) => prev + 1)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
    </>
  );
};