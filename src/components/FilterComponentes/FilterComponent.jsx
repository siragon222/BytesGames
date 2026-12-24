import React, { useState, useContext, useEffect, useRef } from 'react';
import './FilterComponent.css';
import { CurrencyContext } from '../../context/CurrencyContext';

const CONSOLES = ['PS3', 'PS4', 'PS5'];

const GENRES = [
  'Acción', 'Aventura', 'Arcades', 'Carreras', 'Deportes', 'Estrategia',
  'Fantasía', 'Horror', 'Lucha', 'Plataformas', 'Shooter', 'Simulación',
  'RPG', 'MMO', 'Cooperativo', 'Realidad Virtual', 'Indies',
  'Supervivencia', 'Mundo Abierto', 'Musical'
];

const SORT_OPTIONS = [
  { value: 'stock', label: 'Juegos en Stock' },
  { value: 'nuevo', label: 'Juegos Nuevos' },
  { value: 'listadaDlc', label: 'Juegos con DLC' },
  { value: 'asc', label: 'Menor a Mayor' },
  { value: 'desc', label: 'Mayor a Menor' },
  { value: 'pegiMenores', label: 'PEGI Para Menores' },
  { value: 'pegiAdultos', label: 'PEGI Para Adultos' },
  { value: 'conDescuento', label: 'Con Descuento' }
];

const toggleValue = (list, value) => (
  list.includes(value) ? list.filter(item => item !== value) : [...list, value]
);

const FilterComponent = ({ onFilterChange, resultCount }) => {
  const [consoles, setConsoles] = useState([]);
  const [genres, setGenres] = useState([]);
  const [sortBy, setSortBy] = useState([]);
  const { selectedCurrency } = useContext(CurrencyContext);

  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [collapsedSections, setCollapsedSections] = useState({});
  const [showFilter, setShowFilter] = useState(false);
  const isFirstCurrencyEffect = useRef(true);
  const maxPrice = 200 * selectedCurrency.factor;
  const currencySymbol = selectedCurrency.symbol?.trim() || '$';

  useEffect(() => {
    const newMaxPrice = 200 * selectedCurrency.factor;
    setPriceRange(prev => ({
      min: prev.min === '' ? '' : prev.min,
      max: newMaxPrice,
    }));

    // En el montaje inicial ResultSearch ya parte con el rango por defecto.
    // Evita avisar al padre y resetear la página restaurada al volver con Atrás.
    if (isFirstCurrencyEffect.current) {
      isFirstCurrencyEffect.current = false;
      return;
    }

    onFilterChange({
      consoles,
      genres,
      sortBy,
      priceRange: {
        min: (priceRange.min === '' ? 0 : parseFloat(priceRange.min)),
        max: newMaxPrice,
      },
    });
  }, [selectedCurrency]);

  // Bloquear el scroll de fondo y permitir cerrar con Escape mientras el panel está abierto.
  useEffect(() => {
    if (!showFilter) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setShowFilter(false);
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showFilter]);

  const handleConsolesToggle = (value) => {
    const newConsoles = toggleValue(consoles, value);
    setConsoles(newConsoles);
    onFilterChange({ consoles: newConsoles, genres, sortBy, priceRange });
  };

  const handleGenresToggle = (value) => {
    const newGenres = toggleValue(genres, value);
    setGenres(newGenres);
    onFilterChange({ consoles, genres: newGenres, sortBy, priceRange });
  };

  const handleSortToggle = (value) => {
    let newSortBy;
    if (sortBy.includes(value)) {
      newSortBy = sortBy.filter(item => item !== value);
    } else if (value === 'asc' || value === 'desc') {
      // El orden por precio es excluyente: asc o desc.
      newSortBy = [...sortBy.filter(item => item !== 'asc' && item !== 'desc'), value];
    } else {
      newSortBy = [...sortBy, value];
    }

    setSortBy(newSortBy);
    onFilterChange({ consoles, genres, sortBy: newSortBy, priceRange });
  };

  const handlePriceRangeChange = (e) => {
    const { name, value } = e.target;
    const newPriceRange = { ...priceRange, [name]: value };
    setPriceRange(newPriceRange);

    const minVal = newPriceRange.min === '' ? 0 : parseFloat(newPriceRange.min);
    const maxVal = newPriceRange.max === '' ? maxPrice : parseFloat(newPriceRange.max);

    onFilterChange({
      consoles,
      genres,
      sortBy,
      priceRange: {
        min: Number.isFinite(minVal) ? minVal : 0,
        max: Number.isFinite(maxVal) ? maxVal : maxPrice,
      },
    });
  };

  const resetFilters = () => {
    setConsoles([]);
    setGenres([]);
    setSortBy([]);
    setPriceRange({ min: '', max: maxPrice });
    onFilterChange({ consoles: [], genres: [], sortBy: [], priceRange: { min: 0, max: maxPrice } });
  };

  const toggleSection = (sectionName) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName]
    }));
  };

  const toggleFilterVisibility = () => {
    setShowFilter(prev => !prev);
  };

  const closeFilters = () => setShowFilter(false);

  const hasCustomPrice =
    (priceRange.min !== '' && parseFloat(priceRange.min) > 0) ||
    (priceRange.max !== '' && Math.abs(parseFloat(priceRange.max) - maxPrice) > 0.001);
  const activeFilterCount = consoles.length + genres.length + sortBy.length + (hasCustomPrice ? 1 : 0);

  const renderSectionToggle = (sectionName, label) => (
    <button
      type="button"
      className="filter-section-toggle"
      onClick={() => toggleSection(sectionName)}
      aria-expanded={!collapsedSections[sectionName]}
    >
      <span>{label}</span>
      <span className={`toggle-icon ${collapsedSections[sectionName] ? 'collapsed' : ''}`} aria-hidden="true">⌄</span>
    </button>
  );

  return (
    <div className="filter-wrapper">
      <button
        type="button"
        className={`filter-toggle-button ${showFilter ? 'is-open' : ''}`}
        onClick={toggleFilterVisibility}
        aria-expanded={showFilter}
        aria-controls="catalog-filter-panel"
        aria-label={activeFilterCount > 0 ? `Abrir filtros, ${activeFilterCount} activos` : 'Abrir filtros'}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
        </svg>
        <span className="filter-toggle-label">Filtros</span>
        {activeFilterCount > 0 && (
          <span className="filter-active-count">{activeFilterCount}</span>
        )}
      </button>

      <div
        className={`filter-overlay ${showFilter ? 'open' : ''}`}
        onClick={closeFilters}
        aria-hidden={!showFilter}
      >
        <aside
          id="catalog-filter-panel"
          className={`filter-component ${showFilter ? 'open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Filtros de búsqueda"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="filter-panel-header">
            <div>
              <h2>Filtros</h2>
              <p>Encuentra tu próximo juego</p>
            </div>
            <button
              type="button"
              className="filter-close-button"
              onClick={closeFilters}
              aria-label="Cerrar filtros"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div className="filter-panel-body">
            <div className="filter-group">
              <section className="filter-section">
                {renderSectionToggle('consoles', 'Consolas')}
                <div className={`filter-content ${collapsedSections.consoles ? 'collapsed' : ''}`}>
                  <div className="filter-chips">
                    {CONSOLES.map(console => {
                      const selected = consoles.includes(console);
                      return (
                        <label key={console} className={`filter-chip ${selected ? 'selected' : ''}`}>
                          <input
                            type="checkbox"
                            value={console}
                            checked={selected}
                            onChange={() => handleConsolesToggle(console)}
                          />
                          <span>{console}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="filter-section">
                {renderSectionToggle('price', 'Precio')}
                <div className={`filter-content ${collapsedSections.price ? 'collapsed' : ''}`}>
                  <div className="price-range">
                    <span className="price-range-label">Entre</span>
                    <label className="price-input-wrapper">
                      <span className="price-currency">{currencySymbol}</span>
                      <input
                        type="number"
                        inputMode="decimal"
                        step="any"
                        name="min"
                        value={priceRange.min}
                        onChange={handlePriceRangeChange}
                        min={0}
                        max={maxPrice}
                        placeholder="0"
                        aria-label="Precio mínimo"
                      />
                    </label>
                    <span className="price-range-label">y</span>
                    <label className="price-input-wrapper">
                      <span className="price-currency">{currencySymbol}</span>
                      <input
                        type="number"
                        inputMode="decimal"
                        step="any"
                        name="max"
                        value={priceRange.max}
                        onChange={handlePriceRangeChange}
                        min={0}
                        max={maxPrice}
                        placeholder={String(maxPrice)}
                        aria-label="Precio máximo"
                      />
                    </label>
                  </div>
                </div>
              </section>

              <section className="filter-section">
                {renderSectionToggle('genres', 'Género')}
                <div className={`filter-content ${collapsedSections.genres ? 'collapsed' : ''}`}>
                  <div className="filter-chips">
                    {GENRES.map(genre => {
                      const selected = genres.includes(genre);
                      return (
                        <label key={genre} className={`filter-chip ${selected ? 'selected' : ''}`}>
                          <input
                            type="checkbox"
                            value={genre}
                            checked={selected}
                            onChange={() => handleGenresToggle(genre)}
                          />
                          <span>{genre}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="filter-section">
                {renderSectionToggle('sortBy', 'Ordenar por')}
                <div className={`filter-content ${collapsedSections.sortBy ? 'collapsed' : ''}`}>
                  <div className="filter-chips">
                    {SORT_OPTIONS.map(option => {
                      const selected = sortBy.includes(option.value);
                      return (
                        <label key={option.value} className={`filter-chip ${selected ? 'selected' : ''}`}>
                          <input
                            type="checkbox"
                            value={option.value}
                            checked={selected}
                            onChange={() => handleSortToggle(option.value)}
                          />
                          <span>{option.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>
          </div>

          <div className="filter-panel-footer">
            <button type="button" className="filter-reset-button" onClick={resetFilters}>
              Limpiar filtros
            </button>
            <button type="button" className="filter-apply-button" onClick={closeFilters}>
              Ver resultados{typeof resultCount === 'number' ? ` (${resultCount})` : ''}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default FilterComponent;
