import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCatalogo } from '../../context/CatalogoContext';
import { plusCatalog } from '../../WebLinks/DataBaseGames/PlusCatalog';
import { construirCatalogo, normalizar, rutaDetalles } from './plusUtils';
import './PlusCatalog.css';

const FILTROS_PLATAFORMA = [
  { id: 'todas', label: 'Todas' },
  { id: 'PS5', label: 'PS5' },
  { id: 'PS4', label: 'PS4' },
];

const JUEGOS_POR_PAGINA = 10;

// Construye la barra de numeración tipo PlayStation:
// 1 2 … 64 al inicio, página seleccionada y vecinas en el centro,
// y 1 … 63 64 al final.
const obtenerPaginas = (actual, total) => {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const paginas = new Set([1, total, actual]);

  if (actual === 1) {
    paginas.add(2);
  } else if (actual === total) {
    paginas.add(total - 1);
  } else {
    paginas.add(actual - 1);
    paginas.add(actual + 1);
  }

  const ordenadas = [...paginas]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);

  const resultado = [];
  ordenadas.forEach((n, i) => {
    if (i > 0 && n - ordenadas[i - 1] > 1) resultado.push('...');
    resultado.push(n);
  });
  return resultado;
};

const PlusCatalog = () => {
  const { games } = useCatalogo();
  const navigate = useNavigate();
  const resultadosRef = useRef(null);
  const [busqueda, setBusqueda] = useState('');
  const [plataforma, setPlataforma] = useState('todas');
  const [pagina, setPagina] = useState(1);

  const catalogo = useMemo(() => construirCatalogo(games, plusCatalog), [games]);

  const stats = useMemo(() => {
    const enTienda = catalogo.filter((juego) => juego.enTienda).length;
    return {
      total: catalogo.length,
      enTienda,
      soloPlus: catalogo.length - enTienda,
      ps5: catalogo.filter((juego) => juego.platforms.includes('PS5')).length,
    };
  }, [catalogo]);

  const destacados = useMemo(() => {
    const conTienda = catalogo.filter((juego) => juego.enTienda);
    const ordenados = [...conTienda].sort(
      (a, b) => a.ordenDestacado - b.ordenDestacado
    );
    return ordenados.slice(0, 8);
  }, [catalogo]);

  const filtrados = useMemo(() => {
    const consulta = normalizar(busqueda);

    return catalogo.filter((juego) => {
      if (consulta && !normalizar(juego.title).includes(consulta)) return false;
      if (plataforma !== 'todas' && !juego.platforms.includes(plataforma)) return false;
      return true;
    });
  }, [catalogo, busqueda, plataforma]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / JUEGOS_POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const inicioPagina = (paginaActual - 1) * JUEGOS_POR_PAGINA;
  const juegosVisibles = filtrados.slice(inicioPagina, inicioPagina + JUEGOS_POR_PAGINA);
  const paginas = obtenerPaginas(paginaActual, totalPaginas);

  const cambiarPagina = (nueva) => {
    if (nueva < 1 || nueva > totalPaginas || nueva === paginaActual) return;
    setPagina(nueva);
    resultadosRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const cambiarBusqueda = (valor) => {
    setBusqueda(valor);
    setPagina(1);
  };

  const cambiarPlataforma = (valor) => {
    setPlataforma(valor);
    setPagina(1);
  };

  return (
    <section className="plus-catalogo" id="catalogo-plus">
      <div className="plus-catalogo-contenido">
        <header className="plus-seccion-cabecera">
          <span className="plus-eyebrow">CATÁLOGO PLUS · {stats.total} TÍTULOS</span>
          <h2>Los {stats.total} juegos del Plus, en un solo lugar</h2>
          <p>
            Busca por nombre y descubre al instante si ese juego también está a la venta en
            BytesGames. Esta es la lista oficial de PlayStation Plus, con {stats.total} títulos
            en el mismo orden que en la página de PlayStation; los juegos rotan mes a mes.
          </p>
        </header>

        {/* ---------- Comparativa ---------- */}
        <div className="plus-comparativa">
          <div className="plus-stats">
            <article className="plus-stat">
              <strong>{stats.total}</strong>
              <span>juegos en el catálogo Plus</span>
            </article>
            <article className="plus-stat destacada">
              <strong>{stats.enTienda}</strong>
              <span>también están en BytesGames</span>
            </article>
            <article className="plus-stat">
              <strong>{stats.soloPlus}</strong>
              <span>solo disponibles con el Plus</span>
            </article>
            <article className="plus-stat">
              <strong>{stats.ps5}</strong>
              <span>disponibles en PS5</span>
            </article>
          </div>

          <div className="plus-barra-comparativa" aria-hidden="true">
            <div
              className="plus-barra-tienda"
              style={{ width: `${(stats.enTienda / stats.total) * 100}%` }}
            />
            <div
              className="plus-barra-plus"
              style={{ width: `${(stats.soloPlus / stats.total) * 100}%` }}
            />
          </div>

          <div className="plus-leyenda">
            <span>
              <i className="punto-tienda" /> En BytesGames + Plus ({stats.enTienda})
            </span>
            <span>
              <i className="punto-plus" /> Solo en el catálogo Plus ({stats.soloPlus})
            </span>
          </div>

          <p className="plus-comparativa-nota">
            Los juegos marcados con <strong>EN BYTESGAMES</strong> los puedes comprar en la web
            con el sistema de siempre. El resto se disfruta únicamente con una suscripción
            activa.
          </p>
        </div>

        {/* ---------- Destacados ---------- */}
        {destacados.length > 0 && (
          <div className="plus-destacados">
            <div className="plus-destacados-cabecera">
              <h3>Destacados</h3>
              <span>En el catálogo Plus y en la tienda</span>
            </div>
            <div className="plus-destacados-fila">
              {destacados.map((juego) => (
                <button
                  key={juego.id}
                  type="button"
                  className="plus-destacado"
                  onClick={() => navigate(rutaDetalles(juego.enTienda.title))}
                  title={`Ver ${juego.title} en la tienda`}
                >
                  <img src={juego.enTienda.image} alt={juego.title} loading="lazy" />
                  <span>{juego.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ---------- Buscador y plataforma ---------- */}
        <div className="plus-explorador">
          <div className="plus-buscador">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M10.5 3a7.5 7.5 0 0 1 5.9 12.13l4.24 4.23-1.42 1.42-4.23-4.24A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"
                fill="currentColor"
              />
            </svg>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => cambiarBusqueda(e.target.value)}
              placeholder={`Busca entre los ${stats.total} juegos: God of War, Resident Evil, Spider-Man...`}
              aria-label="Buscar un juego en el catálogo de PlayStation Plus"
            />
            {busqueda && (
              <button
                type="button"
                className="plus-buscador-limpiar"
                onClick={() => cambiarBusqueda('')}
                aria-label="Limpiar búsqueda"
              >
                ×
              </button>
            )}
          </div>

          <div className="plus-filtros">
            <div className="plus-grupo-filtro" role="group" aria-label="Filtrar por plataforma">
              <span className="plus-grupo-titulo">Plataforma</span>
              <div className="plus-chips">
                {FILTROS_PLATAFORMA.map((filtro) => (
                  <button
                    key={filtro.id}
                    type="button"
                    className={`plus-chip ${plataforma === filtro.id ? 'activo' : ''}`}
                    aria-pressed={plataforma === filtro.id}
                    onClick={() => cambiarPlataforma(filtro.id)}
                  >
                    {filtro.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Resultados ---------- */}
        <div className="plus-resultados-cabecera" ref={resultadosRef}>
          <span>
            {filtrados.length} {filtrados.length === 1 ? 'juego disponible' : 'juegos disponibles'}
          </span>
          {filtrados.length > 0 && (
            <span>
              Página {paginaActual} de {totalPaginas}
            </span>
          )}
        </div>

        {filtrados.length > 0 ? (
          <>
            <div className="plus-grid">
              {juegosVisibles.map((juego) => {
                const enTienda = juego.enTienda;
                return (
                  <article
                    key={juego.id}
                    className={`plus-juego ${enTienda ? 'en-tienda' : 'solo-plus'}`}
                  >
                    <div className="plus-juego-arte">
                      {enTienda ? (
                        <button
                          type="button"
                          className="plus-juego-arte-btn"
                          onClick={() => navigate(rutaDetalles(enTienda.title))}
                          aria-label={`Ver ${juego.title} en la tienda`}
                        >
                          <img
                            src={juego.imageUrl}
                            alt={juego.title}
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (img.dataset.fallback === '1' || !enTienda.image) return;
                              img.dataset.fallback = '1';
                              img.src = enTienda.image;
                            }}
                          />
                        </button>
                      ) : (
                        <img
                          src={juego.imageUrl}
                          alt={juego.title}
                          loading="lazy"
                          decoding="async"
                        />
                      )}

                      {enTienda && (
                        <span className="plus-juego-badge tienda">EN BYTESGAMES</span>
                      )}

                      {juego.destacado && (
                        <span className="plus-juego-estrella" aria-hidden="true">
                          ★
                        </span>
                      )}
                    </div>

                    <div className="plus-juego-info">
                      <h3 title={juego.title}>{juego.title}</h3>
                      <div className="plus-juego-plataformas">
                        {juego.platforms.map((p) => (
                          <span key={p}>{p}</span>
                        ))}
                      </div>

                      {enTienda && (
                        <button
                          type="button"
                          className="plus-juego-boton"
                          onClick={() => navigate(rutaDetalles(enTienda.title))}
                        >
                          Ver en la tienda
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {totalPaginas > 1 && (
              <nav className="plus-paginacion" aria-label="Paginación del catálogo Plus">
                <button
                  type="button"
                  className="plus-pagina-flecha"
                  onClick={() => cambiarPagina(paginaActual - 1)}
                  disabled={paginaActual === 1}
                  aria-label="Página anterior"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M15.4 5.3 8.7 12l6.7 6.7-1.4 1.4L5.9 12l8.1-8.1z"
                      fill="currentColor"
                    />
                  </svg>
                </button>

                {paginas.map((item, idx) =>
                  item === '...' ? (
                    <span key={`puntos-${idx}`} className="plus-pagina-puntos" aria-hidden="true">
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      className={`plus-pagina-num ${
                        item === paginaActual ? 'activa' : ''
                      }`}
                      aria-label={`Ir a página ${item}`}
                      aria-current={item === paginaActual ? 'page' : undefined}
                      onClick={() => cambiarPagina(item)}
                    >
                      {item}
                    </button>
                  )
                )}

                <button
                  type="button"
                  className="plus-pagina-flecha"
                  onClick={() => cambiarPagina(paginaActual + 1)}
                  disabled={paginaActual === totalPaginas}
                  aria-label="Página siguiente"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M8.6 5.3 15.3 12l-6.7 6.7 1.4 1.4L18.1 12 10 3.9z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </nav>
            )}
          </>
        ) : (
          <div className="plus-vacio">
            <span>🎮</span>
            <h3>No encontramos ese juego</h3>
            <p>
              Prueba con otro nombre o quita los filtros. El catálogo del Plus rota mes a mes,
              así que puede que el título haya salido de la lista.
            </p>
            <button
              type="button"
              className="plus-boton-primario"
              onClick={() => {
                cambiarBusqueda('');
                cambiarPlataforma('todas');
              }}
            >
              Ver los {stats.total} juegos
            </button>
          </div>
        )}

        <p className="plus-catalogo-nota">
          El catálogo de PlayStation Plus rota mes a mes y puede cambiar sin previo aviso.
          Esta lista replica el catálogo oficial de PlayStation Plus (catálogo de juegos,
          clásicos, juegos mensuales y Ubisoft+ Classics) y no garantiza su permanencia.
          Los juegos que no están a la venta en BytesGames se muestran únicamente como
          referencia del catálogo Plus.
        </p>
      </div>
    </section>
  );
};

export default PlusCatalog;
