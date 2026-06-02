import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface NamedAPIResource {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
}

export interface TypeResponse {
  results: NamedAPIResource[];
}

export interface TypeDetailResponse {
  pokemon: { pokemon: NamedAPIResource }[];
}

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
  endpoints: (builder) => ({
    getPokemonTypes: builder.query<TypeResponse, void>({
      query: () => 'type',
    }),
    getPokemonList: builder.query<PokemonListResponse, { limit: number; offset: number }>({
      query: ({ limit, offset }) => `pokemon?limit=${limit}&offset=${offset}`,
    }),
    getPokemonByType: builder.query<TypeDetailResponse, string>({
      query: (type) => `type/${type}`,
    }),
    getPokemonDetails: builder.query<any, string>({
      query: (name) => `pokemon/${name}`,
    }),
  }),
});

export const {
  useGetPokemonTypesQuery,
  useGetPokemonListQuery,
  useGetPokemonByTypeQuery,
  useGetPokemonDetailsQuery,
} = pokemonApi;