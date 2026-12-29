import { useEffect, useState } from 'react';
import { getPokemones } from '../services/pokemonService';
import type { Pokemon, PaginationMeta } from '../types/pokemon';

export function usePokemones(limit = 20) {
  const [pokemones, setPokemones] = useState<Pokemon[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [offset, setOffset] = useState<number>(0);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      try {
        setCargando(true);
        setError(null);
        const resultado = await getPokemones(limit, offset, controller.signal);
        setPokemones(resultado.data);
        setMeta(resultado.meta);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Error de conexión');
      } finally {
        setCargando(false);
      }
    }

    cargar();

    return () => controller.abort();
  }, [limit, offset]);

  const paginaSiguiente = () => setOffset((prev) => prev + limit);
  const paginaAnterior = () => setOffset((prev) => Math.max(0, prev - limit));

  return {
    pokemones,
    meta,
    cargando,
    error,
    paginaSiguiente,
    paginaAnterior,
  };
}
