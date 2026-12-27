import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import GenreCarousel from '../../../components/Carrusel_Generos/GenreCarousel';
import GameCatalog from '../../DataBaseGames/GameCatalog';
import { useCatalogo } from '../../../context/CatalogoContext';
import SearchBar from '../../../components/SearchBar';
import SearchResults from '../../../components/SearchResults';
import { coincideBusqueda } from '../../../utils/busqueda';

const JuegosPs3 = () => {
  const { games } = useCatalogo();
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const resetCatalogPage = () => {
    if (!searchParams.has('pagina')) return;
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.delete('pagina');
      return next;
    }, { replace: true });
  };

  const handleGenreSelect = (genre) => {
    setSelectedGenre(genre);
    resetCatalogPage();
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    resetCatalogPage();
  };

  // Filtrar los juegos que pertenecen a la categoría PS3
  const ps3Games = useMemo(
    () => games.filter(game => game.Oculto !== 'si' && game.platforms.includes('PS3')),
    [games]
  );

  // Filtrar los juegos por género si se ha seleccionado uno
  const filteredByGenre = useMemo(
    () => (selectedGenre ? ps3Games.filter(game => game.genre === selectedGenre) : ps3Games),
    [ps3Games, selectedGenre]
  );

  // Filtrar los juegos por la búsqueda
  const filteredGames = useMemo(
    () => (searchQuery ? filteredByGenre.filter(game => coincideBusqueda(game.title, searchQuery)) : filteredByGenre),
    [filteredByGenre, searchQuery]
  );

  return (
    <>
      <main>
        <GenreCarousel onGenreSelect={handleGenreSelect} />
        <SearchBar onSearch={handleSearch} />
        {searchQuery ? (
          <SearchResults filteredGames={filteredGames} />
        ) : (
          <GameCatalog games={filteredGames} />
        )}
        <section id="JuegosPs3">
          <h2>Detalles del Juego</h2>
          <p>Aquí puedes mostrar más información sobre el juego seleccionado.</p>
        </section>
      </main>
    </>
  );
};

export default JuegosPs3;