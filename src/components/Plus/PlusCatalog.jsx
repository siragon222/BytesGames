import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { games } from '../../WebLinks/DataBaseGames/GameDatabase';
import { plusCatalog } from '../../WebLinks/DataBaseGames/PlusCatalog';
import { construirCatalogo, iniciales, normalizar, rutaDetalles } from './plusUtils';
import './PlusCatalog.css';

const POR_PAGINA = 60;

const FILTROS_PLATAFORMA = [
  { id: 'todas', label: 'Todas' },
  { id: 'PS5', label: 'PS5' },
  { id: 'PS4', label: 'PS4' },
];

const FILTROS_DISPONIBILIDAD = [
  { id: 'todos', label: 'Todos los juegos' },
  { id: 'tienda', label: 'En BytesGames' },
  { id: 'plus', label: 'Solo en Plus' },
];

const PlusCatalog = () => {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState('');
  const [plataforma, setPlataforma] = useState('todas');
  const [disponibilidad, setDisponibilidad] = useState('todos');
  const [visibles, setVisibles] = useState(POR_PAGINA);

  const catalogo = useMemo(() => construirCatalogo(games, plusCatalog), []);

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
      (a, b) => Number(b.destacado) - Number(a.destacado)
    );
    return ordenados.slice(0, 8);
  }, [catalogo]);

  const filtrados = useMemo(() => {
    const consulta = normalizar(busqueda);

    return catalogo.filter((juego) => {
      if (consulta && !normalizar(juego.title).includes(consulta)) return false;
      if (plataforma !== 'todas' && !juego.platforms.includes(plataforma)) return false;
      if (disponibilidad === 'tienda' && !juego.enTienda) return false;
      if (disponibilidad === 'plus' && juego.enTienda) return false;
      return true;
    });
  }, [catalogo, busqueda, plataforma, disponibilidad]);

  // Al cambiar la búsqueda o los filtros volvemos a la primera tanda.
  useEffect(() => {
    setVisibles(POR_PAGINA);
  }, [busqueda, plataforma, disponibilidad]);

  const visiblesLista = filtrados.slice(0, visibles);

  return (
    <section className="plus-catalogo" id="catalogo-plus">
      <div className="plus-catalogo-contenido">
        <header className="plus-seccion-cabecera">
          <span className="plus-eyebrow">CATÁLOGO PLUS · {stats.total} TÍTULOS</span>
          <h2>Los {stats.total} juegos del Plus, en un solo lugar</h2>
          <p>
            Busca por nombre y descubre al instante si ese juego también está a la venta en
            BytesGames. Los títulos del Plus rotan mes a mes; esta lista es la referencia
            completa del catálogo.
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
            con el sistema de siempre. Los marcados como <strong>SOLO EN PLUS</strong> se
            disfrutan únicamente con una suscripción activa.
          </p>
        </div>

        {/* ---------- Destacados ---------- */}
        {destacados.length > 0 && (
          <div className="plus-destacados">
            <div className="plus-destacados-cabecera">
              <h3>Destacados que también tenemos</h3>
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

        {/* ---------- Buscador ---------- */}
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
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Busca entre los 500+ juegos: God of War, Resident Evil, FIFA..."
              aria-label="Buscar un juego en el catálogo de PlayStation Plus"
            />
            {busqueda && (
              <button
                type="button"
                className="plus-buscador-limpiar"
                onClick={() => setBusqueda('')}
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
                    onClick={() => setPlataforma(filtro.id)}
                  >
                    {filtro.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="plus-grupo-filtro" role="group" aria-label="Filtrar por disponibilidad">
              <span className="plus-grupo-titulo">Disponibilidad</span>
              <div className="plus-chips">
                {FILTROS_DISPONIBILIDAD.map((filtro) => (
                  <button
                    key={filtro.id}
                    type="button"
                    className={`plus-chip ${disponibilidad === filtro.id ? 'activo' : ''}`}
                    aria-pressed={disponibilidad === filtro.id}
                    onClick={() => setDisponibilidad(filtro.id)}
                  >
                    {filtro.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Resultados ---------- */}
        <div className="plus-resultados-cabecera">
          <span>
            {filtrados.length} {filtrados.length === 1 ? 'juego encontrado' : 'juegos encontrados'}
          </span>
          <span>
            Mostrando {Math.min(visibles, filtrados.length)} de {filtrados.length}
          </span>
        </div>

        {visiblesLista.length > 0 ? (
          <div className="plus-grid">
            {visiblesLista.map((juego) => {
              const enTienda = juego.enTienda;
              return (
                <article
                  key={juego.id}
                  className={`plus-juego ${enTienda ? 'en-tienda' : 'solo-plus'}`}
                >
                  {enTienda ? (
                    <button
                      type="button"
                      className="plus-juego-arte"
                      onClick={() => navigate(rutaDetalles(enTienda.title))}
                      aria-label={`Ver ${juego.title} en la tienda`}
                    >
                      <img src={enTienda.image} alt={juego.title} loading="lazy" />
                    </button>
                  ) : (
                    <div className="plus-juego-arte plus-juego-arte-falso" aria-hidden="true">
                      <span className="plus-arte-forma arriba">△</span>
                      <span className="plus-arte-mono">{iniciales(juego.title)}</span>
                      <span className="plus-arte-forma abajo">○</span>
                    </div>
                  )}

                  <span className={`plus-juego-badge ${enTienda ? 'tienda' : 'plus'}`}>
                    {enTienda ? 'EN BYTESGAMES + PLUS' : 'SOLO EN PLUS'}
                  </span>

                  {juego.destacado && <span className="plus-juego-estrella">★</span>}

                  <div className="plus-juego-info">
                    <h3>{juego.title}</h3>
                    <div className="plus-juego-plataformas">
                      {juego.platforms.map((p) => (
                        <span key={p}>{p}</span>
                      ))}
                    </div>

                    {enTienda ? (
                      <button
                        type="button"
                        className="plus-juego-boton"
                        onClick={() => navigate(rutaDetalles(enTienda.title))}
                      >
                        Ver en la tienda
                      </button>
                    ) : (
                      <p className="plus-juego-nota">Incluido con tu suscripción</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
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
                setBusqueda('');
                setPlataforma('todas');
                setDisponibilidad('todos');
              }}
            >
              Ver los 500+ juegos
            </button>
          </div>
        )}

        {visibles < filtrados.length && (
          <div className="plus-cargar-wrap">
            <button
              type="button"
              className="plus-cargar"
              onClick={() => setVisibles((v) => v + POR_PAGINA)}
            >
              Mostrar más juegos ({filtrados.length - visibles} restantes)
            </button>
          </div>
        )}

        <p className="plus-catalogo-nota">
          El catálogo de PlayStation Plus rota mes a mes y puede cambiar sin previo aviso.
          Esta lista es una referencia de los títulos del catálogo Extra / Premium y no
          garantiza su permanencia. Los juegos marcados como «Solo en Plus» no se venden por
          separado en BytesGames.
        </p>
      </div>
    </section>
  );
};

export default PlusCatalog;
