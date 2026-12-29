import { apiFetch } from './api';
import type { PaginatedPokemonResponse } from '../types/pokemon';

export function getPokemones(
  limit: number,
  offset: number,
  signal?: AbortSignal
): Promise<PaginatedPokemonResponse> {
  return apiFetch<PaginatedPokemonResponse>(
    `/pokemon?limit=${limit}&offset=${offset}`,
    { method: 'GET', signal }
  );
}
