import { usePokemones } from '../hooks/usePokemones';
import './PokemonList.css';

export function PokemonList() {
  const {
    pokemones,
    meta,
    cargando,
    error,
    paginaSiguiente,
    paginaAnterior,
  } = usePokemones(20);

  if (cargando) return <p>Cargando Pokédex...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="pokedex-container">
      <h2>Pokédex {meta ? `(${meta.total} en total)` : ''}</h2>

      <div className="pokemon-grid">
        {pokemones.map((poke) => {
          const nombreMostrar = poke.species.names[0]?.name || poke.name;
          const descripcion =
            poke.species.flavorTexts[0]?.flavorText.replace(/[\n\f]/g, ' ') ??
            'Sin descripción';

          return (
            <article key={poke.name} className="pokemon-card">
              <header>
                <h3>{nombreMostrar}</h3>
                <span>{poke.species.names[0]?.genus}</span>
              </header>

              <p>{descripcion}</p>

              <ul>
                <li>Altura: {poke.height}</li>
                <li>Peso: {poke.weight}</li>
                <li>Color: {poke.species.color.name}</li>
              </ul>

              <div>
                <strong>Habilidades:</strong>
                <ul>
                  {poke.abilities.map((item) => (
                    <li key={item.ability.name}>
                      {item.ability.name}{' '}
                      {item.isHidden === 1 ? '(Oculta)' : ''}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {meta && (
        <div className="pagination">
          <button disabled={!meta.hasPreviousPage} onClick={paginaAnterior}>
            Anterior
          </button>

          <span>
            Página {meta.currentPage} de {meta.totalPages}
          </span>

          <button disabled={!meta.hasNextPage} onClick={paginaSiguiente}>
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
