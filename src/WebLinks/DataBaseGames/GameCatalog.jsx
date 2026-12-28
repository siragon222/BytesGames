import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Card from '../../components/Card';
import './GameCatalog.css';
import logo from '../../assets/mando_fail_seach.svg'; // Importar el logo

const PAGE_PARAM = 'pagina';
const MAX_PAGES_VISIBLE = 7;

const getGamesPerPage = () => (
  typeof window !== 'undefined' && window.innerWidth <= 768 ? 8 : 15
);

const parseReleaseDate = (dateString) => {
  if (!dateString) return new Date(0);
  const text = String(dateString).replace(' de ', ' ').replace(' de ', ' ');
  const parts = text.split(' ');
  if (parts.length === 1) {
    const soloAnio = parseInt(parts[0], 10);
    return Number.isNaN(soloAnio) ? new Date(0) : new Date(soloAnio, 0, 1);
  }
  const monthNames = {
    enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5,
    julio: 6, agosto: 7, septiembre: 8, octubre: 9, noviembre: 10, diciembre: 11
  };
  const day = parseInt(parts[0], 10);
  const month = monthNames[parts[1]?.toLowerCase()];
  const year = parseInt(parts[2], 10);
  if (Number.isNaN(day) || month === undefined || Number.isNaN(year)) return new Date(0);
  return new Date(year, month, day);
};

const sortGames = (games) => [...games].sort((a, b) => {
  // Disponibles primero, agotados al final; dentro de cada grupo, más recientes primero.
  const agotadoA = a.stock === 'no' ? 1 : 0;
  const agotadoB = b.stock === 'no' ? 1 : 0;
  if (agotadoA !== agotadoB) return agotadoA - agotadoB;
  return parseReleaseDate(b.releaseDate) - parseReleaseDate(a.releaseDate);
});

const buildPageItems = (currentPage, totalPages) => {
  if (totalPages <= MAX_PAGES_VISIBLE) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const items = [1];
  const start = Math.max(2, Math.min(currentPage - 1, totalPages - 3));
  const end = Math.min(totalPages - 1, Math.max(currentPage + 1, 4));

  if (start > 2) items.push('ellipsis-start');
  for (let page = start; page <= end; page += 1) items.push(page);
  if (end < totalPages - 1) items.push('ellipsis-end');
  items.push(totalPages);

  return items;
};

const GameCatalog = ({ games }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [gamesPerPage, setGamesPerPage] = useState(getGamesPerPage);
  const catalogRef = useRef(null);
  const pendingScrollRef = useRef(false);

  const sortedGames = useMemo(() => sortGames(games), [games]);
  const totalPages = Math.max(1, Math.ceil(sortedGames.length / gamesPerPage));

  // La página actual se deriva de la URL para que sobreviva al botón Atrás.
  const rawPage = searchParams.get(PAGE_PARAM);
  const parsedPage = parseInt(rawPage ?? '1', 10);
  const requestedPage = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;
  const currentPage = Math.min(requestedPage, totalPages);

  const currentGames = useMemo(() => {
    const indexOfLastGame = currentPage * gamesPerPage;
    return sortedGames.slice(indexOfLastGame - gamesPerPage, indexOfLastGame);
  }, [sortedGames, currentPage, gamesPerPage]);

  // Mantener la URL canónica: sin "pagina" en la página 1 y con un valor válido.
  useEffect(() => {
    if (rawPage === null) return;
    const canonical = currentPage === 1 ? null : String(currentPage);
    if (rawPage === canonical) return;

    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (canonical === null) next.delete(PAGE_PARAM);
      else next.set(PAGE_PARAM, canonical);
      return next;
    }, { replace: true });
  }, [rawPage, currentPage, setSearchParams]);

  // Al cambiar de página, subir hasta el inicio del catálogo.
  useEffect(() => {
    if (!pendingScrollRef.current) return;
    pendingScrollRef.current = false;
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [currentPage]);

  // Ajustar el número de juegos por pantalla según el tamaño de la pantalla.
  useEffect(() => {
    const handleResize = () => {
      const next = getGamesPerPage();
      setGamesPerPage((prev) => (prev === next ? prev : next));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const setPage = (pageNumber) => {
    const nextPage = Math.min(Math.max(1, pageNumber), totalPages);
    if (nextPage === currentPage) return;

    pendingScrollRef.current = true;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (nextPage === 1) next.delete(PAGE_PARAM);
      else next.set(PAGE_PARAM, String(nextPage));
      return next;
    });
  };

  const paginate = (pageNumber) => setPage(pageNumber);
  const goToPrevPage = () => setPage(currentPage - 1);
  const goToNextPage = () => setPage(currentPage + 1);
  const goToFirstPage = () => setPage(1);
  const goToLastPage = () => setPage(totalPages);

  const visiblePageItems = buildPageItems(currentPage, totalPages);

  return (
    <div className="game-catalog" ref={catalogRef}>
      {games.length === 0 ? (
        <div className="no-games-message">
          <img src={logo} alt="Logo" className="no-games-logo" />
          <p className="no-games-text">Este juego no está disponible aún, sigue buscando. ¡Nuevas aventuras te esperan!</p>
        </div>
      ) : (
        <>
          <h2>Catálogo de Juegos ({games.length} títulos)</h2>
          <div className="game-grid">
            {currentGames.map((game) => (
              <Card
                key={game.id}
                id={game.id}
                image={game.image}
                images={game.comboImages}
                badge={game.badge}
                title={game.title}
                platforms={game.platforms}
                price={game.price}
                genre={game.genre}
                discount={game.discount}
                nuevo={game.nuevo}
                PlystationPlus={game.PlystationPlus}
                stock={game.stock}
                language={game.Lenguaje} /* Pass the language prop */
                regalo={game.regalo}
                cantidadRegalos={game.cantidadRegalos}
                sizes={game.sizes}
                comboObjects={game.comboObjects}
                onButtonClick={() => console.log(`Ver detalles del juego con ID: ${game.id}`)}
              />
            ))}
          </div>
          <div className="pagination-container">
            <div className="pagination" role="navigation" aria-label="Paginación del catálogo">
              <button
                type="button"
                className="pagination-nav pagination-edge"
                onClick={goToFirstPage}
                disabled={currentPage === 1}
                aria-label="Ir a la primera página"
                title="Primera página"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-chevrons-left" aria-hidden="true"><polyline points="11 17 6 12 11 7"></polyline><polyline points="18 17 13 12 18 7"></polyline></svg>
              </button>
              <button
                type="button"
                className="pagination-nav"
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                aria-label="Página anterior"
                title="Página anterior"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-chevron-left" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <div className="pagination-pages">
                {visiblePageItems.map((item) => (
                  typeof item === 'number' ? (
                    <button
                      key={item}
                      type="button"
                      onClick={() => paginate(item)}
                      className={currentPage === item ? 'active' : ''}
                      aria-label={`Ir a la página ${item}`}
                      aria-current={currentPage === item ? 'page' : undefined}
                    >
                      {item}
                    </button>
                  ) : (
                    <span key={item} className="pagination-ellipsis" aria-hidden="true">…</span>
                  )
                ))}
              </div>
              <select
                className="pagination-mobile-select"
                value={currentPage}
                onChange={(event) => setPage(Number(event.target.value))}
                aria-label="Seleccionar página"
              >
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                  <option key={pageNumber} value={pageNumber}>
                    Página {pageNumber} de {totalPages}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="pagination-nav"
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                aria-label="Página siguiente"
                title="Página siguiente"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-chevron-right" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
              <button
                type="button"
                className="pagination-nav pagination-edge"
                onClick={goToLastPage}
                disabled={currentPage === totalPages}
                aria-label="Ir a la última página"
                title="Última página"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-chevrons-right" aria-hidden="true"><polyline points="13 17 18 12 13 7"></polyline><polyline points="6 17 11 12 6 7"></polyline></svg>
              </button>
            </div>
            <p className="pagination-status" aria-live="polite">Página {currentPage} de {totalPages}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default GameCatalog;
