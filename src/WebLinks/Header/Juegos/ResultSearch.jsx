import React, { useState, useEffect, useContext, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import GameCatalog from '../../DataBaseGames/GameCatalog';
import { useCatalogo } from '../../../context/CatalogoContext';
import FilterComponent from '../../../components/FilterComponentes/FilterComponent';
import { CurrencyContext } from '../../../context/CurrencyContext';
import { ofertaVigente } from '../../../utils/discountDate';
import { coincideBusqueda } from '../../../utils/busqueda';

const ResultSearch = () => {
  const { games, combos } = useCatalogo();
  const [searchTerm, setSearchTerm] = useState('');
  // Filtros que llegan por URL (ej: /ResultSearch?tipo=combo&precio=8)
  const [filtroTipo, setFiltroTipo] = useState('');
  const [filtroPrecio, setFiltroPrecio] = useState(null);
  const { selectedCurrency } = useContext(CurrencyContext); // Get selectedCurrency from context
  const [filters, setFilters] = useState({
    consoles: [],
    genres: [],
    sortBy: [],
    priceRange: { min: 0, max: 200 * selectedCurrency.factor }, // Initialize max with converted value
  });
  const [searchParams, setSearchParams] = useSearchParams();

  // Clave con los parámetros de búsqueda/filtros que llegan por URL, sin la página.
  // Así, cambiar de página no reinicia los filtros seleccionados en pantalla.
  const filterSearchKey = useMemo(() => {
    const relevant = new URLSearchParams(searchParams);
    relevant.delete('pagina');
    return relevant.toString();
  }, [searchParams]);

  // Update filters.priceRange when selectedCurrency changes
  useEffect(() => {
    setFilters(prevFilters => ({
      ...prevFilters,
      priceRange: { min: 0, max: 200 * selectedCurrency.factor },
    }));
  }, [selectedCurrency]);

  // Obtener el término de búsqueda de la URL y los filtros
  useEffect(() => {
    const queryParams = new URLSearchParams(filterSearchKey);
    const term = queryParams.get('q') || '';
    const sortByParam = queryParams.get('sortBy');
    const tipoParam = queryParams.get('tipo') || '';
    const precioParam = queryParams.get('precio');
    const precioNum = precioParam !== null ? parseFloat(precioParam) : NaN;
    const precioURL = Number.isNaN(precioNum) ? null : precioNum;

    setSearchTerm(prev => (prev === term ? prev : term));
    setFiltroTipo(prev => (prev === tipoParam ? prev : tipoParam));
    setFiltroPrecio(prev => (prev === precioURL ? prev : precioURL));

    setFilters(prevFilters => {
      let newSortBy;
      if (sortByParam) {
        newSortBy = sortByParam.split(','); // Assuming multiple sort options can be comma-separated
      } else if (prevFilters.sortBy.includes('conDescuento')) {
        // If 'conDescuento' was previously active but no sortBy param is now present, deactivate it
        newSortBy = prevFilters.sortBy.filter(item => item !== 'conDescuento');
      } else {
        newSortBy = []; // Reset sortBy if no parameter is present
      }

      const sameSort =
        newSortBy.length === prevFilters.sortBy.length &&
        newSortBy.every((item, index) => item === prevFilters.sortBy[index]);

      return sameSort ? prevFilters : { ...prevFilters, sortBy: newSortBy };
    });
  }, [filterSearchKey]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);

    // Al cambiar un filtro se vuelve a la página 1 del catálogo.
    if (!searchParams.has('pagina')) return;
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.delete('pagina');
      return next;
    }, { replace: true });
  };

  // Juegos + combos disponibles en el catálogo (excluye los ocultos)
  const allProducts = useMemo(
    () => [...games, ...combos].filter(producto => producto.Oculto !== 'si'),
    [games, combos]
  );

  // Filtrar los juegos basados en el término de búsqueda y los filtros aplicados
  const filteredGames = useMemo(() => allProducts.filter(game => {
    const comboGamesText = (game.comboGames || []).join(' ');
    const matchesSearchTerm = searchTerm === '' ||
      coincideBusqueda(game.title, searchTerm) ||
      coincideBusqueda(game.platforms, searchTerm) ||
      coincideBusqueda(game.genre, searchTerm) ||
      coincideBusqueda(comboGamesText, searchTerm);

    const matchesConsole = filters.consoles.length === 0 || filters.consoles.some(console => game.platforms.includes(console));
    
    const gameGenres = game.genre.split(',').map(g => g.trim());
    const matchesGenre = filters.genres.length === 0 || filters.genres.some(filterGenre => gameGenres.includes(filterGenre));

    // Ensure game.price is a number before comparison. Remove '$' and parse.
    const gamePriceUSD = parseFloat(game.price.replace('$', ''));

    // Calculate effective price (considering discount)
    let effectiveGamePriceUSD = gamePriceUSD;
    if (game.discount && game.discount.length > 0 && game.discountDate) {
      const discountValue = parseFloat(game.discount.replace("%", "")) / 100;

      if (ofertaVigente(game.discountDate)) {
        effectiveGamePriceUSD = gamePriceUSD * (1 - discountValue);
      }
    }

    const gamePriceConverted = effectiveGamePriceUSD * selectedCurrency.factor; // Convert effective game price to selected currency

    const matchesPrice = gamePriceConverted >= filters.priceRange.min && gamePriceConverted <= filters.priceRange.max;

    // Filtros que llegan por la URL (tipo=combo, precio=8)
    const matchesTipo = !filtroTipo || game.type === filtroTipo;
    const esListaDeRegalos = filtroPrecio === 8;
    const matchesPrecioURL =
      filtroPrecio === null ||
      (parseFloat(game.price.replace('$', '')) === filtroPrecio &&
        (!esListaDeRegalos || game.regalo === 'si'));

    const matchesSortBy = filters.sortBy.length === 0 || filters.sortBy.every(sortOption => {
      if (sortOption === 'stock') {
        return game.stock === 'si';
      }
      if (sortOption === 'nuevo') {
        return game.nuevo === 'si';
      }
      if (sortOption === 'listadaDlc') {
        const hasDlcNumbers = (dlcString) => /\d/.test(dlcString);
        return hasDlcNumbers(game.ListadaDlcPs3) || hasDlcNumbers(game.ListadaDlcPs4) || hasDlcNumbers(game.ListadaDlcPs5);
      }
      if (sortOption === 'pegiMenores') {
        return ['PEGI 3', 'PEGI 7', 'PEGI 12'].includes(game.pegiRating);
      }
      if (sortOption === 'pegiAdultos') {
        return ['PEGI 16', 'PEGI 18'].includes(game.pegiRating);
      }
      if (sortOption === 'conDescuento') {
        return game.discount !== '' || ofertaVigente(game.discountDate);
      }
      return true;
    });

    return matchesSearchTerm && matchesConsole && matchesGenre && matchesPrice && matchesSortBy && matchesTipo && matchesPrecioURL;
  }), [allProducts, searchTerm, filtroTipo, filtroPrecio, filters, selectedCurrency]);

  // Sorting logic based on price, if selected
  const sortedGames = useMemo(() => [...filteredGames].sort((a, b) => {
    const getEffectivePrice = (gameObj) => {
      const priceUSD = parseFloat(gameObj.price.replace('$', ''));
      let effectivePriceUSD = priceUSD;
      if (gameObj.discount && gameObj.discount.length > 0 && gameObj.discountDate) {
        const discountValue = parseFloat(gameObj.discount.replace("%", "")) / 100;
        if (ofertaVigente(gameObj.discountDate)) {
          effectivePriceUSD = priceUSD * (1 - discountValue);
        }
      }
      return effectivePriceUSD * selectedCurrency.factor;
    };

    const priceA = getEffectivePrice(a);
    const priceB = getEffectivePrice(b);

    if (filters.sortBy.includes('asc')) {
      return priceA - priceB;
    } else if (filters.sortBy.includes('desc')) {
      return priceB - priceA;
    }
    return 0;
  }), [filteredGames, filters.sortBy, selectedCurrency]);

  return (
    <>
      <main>
        <FilterComponent onFilterChange={handleFilterChange} resultCount={filteredGames.length} />
        <GameCatalog games={sortedGames} />
        <section id="ResultSearch">
        </section>
      </main>
    </>
  );
};

export default ResultSearch;