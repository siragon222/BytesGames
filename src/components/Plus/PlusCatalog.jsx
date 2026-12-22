import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { games } from '../../WebLinks/DataBaseGames/GameDatabase';
import { plusCatalog } from '../../WebLinks/DataBaseGames/PlusCatalog';
import { construirCatalogo, normalizar, rutaDetalles } from './plusUtils';
import './PlusCatalog.css';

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

const LIMITE_TIENDA = 8;
const LIMITE_PREVIEW_SOLO = 6;
const PASO_SOLO = 60;

const PlusCatalog = () => {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState('');
  const [plataforma, setPlataforma] = useState('todas');
  const [disponibilidad, setDisponibilidad] = useState('todos');
  const [tiendaExpandida, setTiendaExpandida] = useState(false);
  const [soloExpandido, setSoloExpandido] = useState(false);
  const [limiteSolo, setLimiteSolo] = useState(PASO_SOLO);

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
      (a, b) => a.ordenDestacado - b.ordenDestacado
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

  const enTiendaLista = useMemo(() => filtrados.filter((juego) => juego.enTienda), [filtrados]);
  const soloPlusLista = useMemo(() => filtrados.filter((juego) => !juego.enTienda), [filtrados]);

  const tiendaVisibles = tiendaExpandida
    ? enTiendaLista
    : enTiendaLista.slice(0, LIMITE_TIENDA);
  const restantesTienda = enTiendaLista.length - tiendaVisibles.length;

  const soloVisibles = soloExpandido ? soloPlusLista.slice(0, limiteSolo) : [];
  const restantesSolo = soloPlusLista.length - soloVisibles.length;

  const toggleSolo = () => {
    setSoloExpandido((abierto) => !abierto);
    setLimiteSolo(PASO_SOLO);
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
              placeholder="Busca entre los 640 juegos: God of War, Resident Evil, Spider-Man..."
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
            {enTiendaLista.length} en BytesGames · {soloPlusLista.length} solo en Plus
          </span>
        </div>

        {filtrados.length > 0 ? (
          <>
            {enTiendaLista.length > 0 && (
              <div className="plus-bloque-tienda">
                <div className="plus-grid">
                  {tiendaVisibles.map((juego) => {
                    const enTienda = juego.enTienda;
                    return (
                      <article key={juego.id} className="plus-juego en-tienda">
                        <button
                          type="button"
                          className="plus-juego-arte"
                          onClick={() => navigate(rutaDetalles(enTienda.title))}
                          aria-label={`Ver ${juego.title} en la tienda`}
                        >
                          <img src={enTienda.image} alt={juego.title} loading="lazy" />
                        </button>

                        <span className="plus-juego-badge tienda">EN BYTESGAMES + PLUS</span>

                        {juego.destacado && <span className="plus-juego-estrella">★</span>}

                        <div className="plus-juego-info">
                          <h3>{juego.title}</h3>
                          <div className="plus-juego-plataformas">
                            {juego.platforms.map((p) => (
                              <span key={p}>{p}</span>
                            ))}
                          </div>

                          <button
                            type="button"
                            className="plus-juego-boton"
                            onClick={() => navigate(rutaDetalles(enTienda.title))}
                          >
                            Ver en la tienda
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {enTiendaLista.length > LIMITE_TIENDA && (
                  <div className="plus-grid-toggle-wrap">
                    <button
                      type="button"
                      className="plus-ver-mas"
                      aria-expanded={tiendaExpandida}
                      onClick={() => setTiendaExpandida((abierta) => !abierta)}
                    >
                      <span>
                        {tiendaExpandida
                          ? 'Ocultar juegos'
                          : `Ver los ${enTiendaLista.length} juegos de BytesGames`}
                      </span>
                      {!tiendaExpandida && (
                        <em className="plus-ver-mas-resto">+{restantesTienda} más</em>
                      )}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M12 15.4 5.3 8.7l1.4-1.4L12 12.6l5.3-5.3 1.4 1.4z"
                          fill="currentColor"
                        />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            )}

            {soloPlusLista.length > 0 && (
              <div className={`plus-solo-texto ${soloExpandido ? 'abierto' : ''}`}>
                <button
                  type="button"
                  className="plus-solo-cabecera"
                  aria-expanded={soloExpandido}
                  aria-controls="lista-solo-plus"
                  onClick={toggleSolo}
                >
                  <span className="plus-solo-titulo">
                    <span className="plus-solo-icono" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                    <span className="plus-solo-textos">
                      <strong>
                        Solo disponibles con Plus
                        <em>({soloPlusLista.length})</em>
                      </strong>
                      <small>
                        {soloExpandido
                          ? 'Pulsa aquí o en el botón de abajo para ocultar la lista'
                          : 'Pulsa aquí para desplegar la lista completa'}
                      </small>
                    </span>
                  </span>

                  <span className="plus-solo-accion">
                    {soloExpandido ? 'Ocultar lista' : 'Desplegar lista'}
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M12 15.4 5.3 8.7l1.4-1.4L12 12.6l5.3-5.3 1.4 1.4z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </button>

                {!soloExpandido && (
                  <p className="plus-solo-preview">
                    {soloPlusLista
                      .slice(0, LIMITE_PREVIEW_SOLO)
                      .map((juego) => juego.title)
                      .join(' · ')}
                    {soloPlusLista.length > LIMITE_PREVIEW_SOLO && (
                      <>
                        {' '}
                        <span className="plus-solo-preview-mas">
                          y {soloPlusLista.length - LIMITE_PREVIEW_SOLO} juegos más…
                        </span>
                      </>
                    )}
                  </p>
                )}

                {soloExpandido && (
                  <div id="lista-solo-plus" className="plus-solo-desplegada">
                    <ul className="plus-solo-lista">
                      {soloVisibles.map((juego) => (
                        <li key={juego.id} className="plus-solo-item">
                          <span className="plus-solo-num">{juego.id}</span>
                          <span className="plus-solo-nombre">{juego.title}</span>
                          <span className="plus-solo-plat">
                            {juego.platforms.join(' · ')}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="plus-solo-pie">
                      <span className="plus-solo-contador">
                        Mostrando {soloVisibles.length} de {soloPlusLista.length} juegos
                      </span>

                      <div className="plus-solo-acciones">
                        {restantesSolo > 0 && (
                          <button
                            type="button"
                            className="plus-ver-mas"
                            onClick={() =>
                              setLimiteSolo((limite) => limite + PASO_SOLO)
                            }
                          >
                            <span>
                              Ver más juegos
                              <em className="plus-ver-mas-resto">
                                +{Math.min(PASO_SOLO, restantesSolo)}
                              </em>
                            </span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path
                                d="M12 15.4 5.3 8.7l1.4-1.4L12 12.6l5.3-5.3 1.4 1.4z"
                                fill="currentColor"
                              />
                            </svg>
                          </button>
                        )}

                        <button
                          type="button"
                          className="plus-ver-mas secundario"
                          onClick={toggleSolo}
                        >
                          <span>Ocultar lista</span>
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d="M12 8.6 18.7 15.3l-1.4 1.4L12 11.4l-5.3 5.3-1.4-1.4z"
                              fill="currentColor"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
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
                setBusqueda('');
                setPlataforma('todas');
                setDisponibilidad('todos');
              }}
            >
              Ver los 640 juegos
            </button>
          </div>
        )}

        <p className="plus-catalogo-nota">
          El catálogo de PlayStation Plus rota mes a mes y puede cambiar sin previo aviso.
          Esta lista replica el catálogo oficial de PlayStation Plus (catálogo de juegos,
          clásicos, juegos mensuales y Ubisoft+ Classics) y no garantiza su permanencia.
          Los juegos marcados como «Solo en Plus» no se venden por separado en BytesGames.
        </p>
      </div>
    </section>
  );
};

export default PlusCatalog;
