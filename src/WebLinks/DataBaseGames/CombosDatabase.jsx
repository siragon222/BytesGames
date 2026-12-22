import { games } from './GameDatabase';

// ============================================================
//  COMBOS / PACKS
//  Un combo es un producto que agrupa 2 o 3 juegos que ya
//  existen en GameDatabase. En la card se muestran las portadas
//  de los juegos divididas en partes iguales y la etiqueta
//  "COMBO N EN 1". En su página de detalles se muestran las
//  cards de los juegos incluidos (sin galería ni trailer).
//
//  Para crear un combo nuevo basta con añadir un objeto a
//  `combosBase` indicando los títulos exactos de los juegos
//  (tal como están en GameDatabase) en `comboGames`.
// ============================================================

const buscarJuego = (title) => games.find((game) => game.title === title);

const construirCombo = (combo) => {
  const juegosIncluidos = combo.comboGames.map(buscarJuego).filter(Boolean);

  return {
    ...combo,
    comboObjects: juegosIncluidos,
    comboImages: juegosIncluidos.map((game) => game.image),
    image: juegosIncluidos.length > 0 ? juegosIncluidos[0].image : '',
    // Todos los combos muestran la etiqueta "COMBO". Los combos
    // marcados como regalo además llevan el lazo y la etiqueta de regalo.
    badge: 'COMBO',
  };
};

const descripcionLicenciaPrincipal =
  'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>';
const descripcionLicenciaSecundaria =
  'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>';

const combosBase = [
  {
    id: 901,
    type: 'combo',
    title: "Assassin's Creed (Odyssey, Origins, Valhalla)",
    comboGames: [
      "Assassin's Creed Odyssey",
      "Assassin's Creed Origins",
      "Assassin's Creed Valhalla (Inglés)",
    ],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: "$0",
    stock: 'si',
    nuevo: 'no',
    Oculto: 'no',
    PlystationPlus: 'no',
    discount: '',
    discountDate: '',
    ListadaDlcPs3: '',
    ListadaDlcPs4: '',
    ListadaDlcPs5: '',
    JuegosdeRegaloPs4: '',
    JuegosdeRegaloPs5: '',
    genre: 'Acción, RPG, Mundo abierto',
    pegiRating: 'PEGI 18',
    developer: 'Ubisoft',
    publisher: 'Ubisoft',
    descripcionContenido:
      'Tres aventuras de la saga Assassin\'s Creed en un solo producto: recorre la antigua Grecia en Odyssey, descubre el origen de la hermandad en el Egipto de Origins y lidera a los vikingos en Valhalla. Tres mundos abiertos enormes, combate, exploración y cientos de horas de historia.',
    releaseDate: '14 de diciembre de 2026',
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: 'si',
      PlayStation: {},
      PS4: { Ocultar: 'si' },
      PS5: { Ocultar: 'si' },
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 0, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 0, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
  {
    id: 902,
    type: 'combo',
    title: 'Resident Evil (0 y 1 Remaster)',
    comboGames: ['Resident Evil 0 HD Remaster', 'Resident Evil 1 HD Remaster'],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: "$0",
    stock: 'si',
    nuevo: 'no',
    Oculto: 'no',
    PlystationPlus: 'no',
    discount: '',
    discountDate: '',
    ListadaDlcPs3: '',
    ListadaDlcPs4: '',
    ListadaDlcPs5: '',
    JuegosdeRegaloPs4: '',
    JuegosdeRegaloPs5: '',
    genre: 'Terror, Supervivencia',
    pegiRating: 'PEGI 18',
    developer: 'Capcom',
    publisher: 'Capcom',
    descripcionContenido:
      'Los dos primeros Resident Evil remasterizados en un solo producto. Descubre el origen de la saga con Resident Evil 0 HD Remaster y vuelve a la mansión Spencer con Resident Evil 1 HD Remaster. Terror clásico, puzzles y una atmósfera inquietante.',
    releaseDate: '12 de diciembre de 2026',
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: 'si',
      PlayStation: {},
      PS4: { Ocultar: 'si' },
      PS5: { Ocultar: 'si' },
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 9, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 5, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
      PS5: {
        Principal: { price: 10, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 5, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
  {
    id: 907,
    type: 'combo',
    title: 'Dragon Ball Xenoverse 2+ Ghost Recon Wildlands+ Battlefield 4+ FIFA 17',
    comboGames: [
      'Dragon Ball Xenoverse 2',
      "Tom Clancy's Ghost Recon Wildlands",
      'Battlefield 4',
      'FIFA 17',
    ],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: '$0',
    stock: 'si',
    nuevo: 'no',
    Oculto: 'no',
    PlystationPlus: 'no',
    discount: '',
    discountDate: '',
    ListadaDlcPs3: '',
    ListadaDlcPs4: '',
    ListadaDlcPs5: '',
    JuegosdeRegaloPs4: '',
    JuegosdeRegaloPs5: '',
    genre: 'Acción, Deportes, Mundo abierto',
    pegiRating: 'PEGI 18',
    developer: 'Varios',
    publisher: 'Varios',
    descripcionContenido:
      'Cuatro juegos en un solo combo: pelea en Dragon Ball Xenoverse 2, explora Bolivia en Tom Clancy\'s Ghost Recon Wildlands, vive la guerra moderna en Battlefield 4 y disfruta del fútbol en FIFA 17. Acción, mundo abierto y deportes para tu consola.',
    releaseDate: '18 de diciembre de 2026',
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: 'si',
      PlayStation: {},
      PS4: { Ocultar: 'si' },
      PS5: { Ocultar: 'si' },
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 5, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 3, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
      PS5: {
        Principal: { price: 5, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 3, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
  {
    id: 908,
    type: 'combo',
    title: 'Far Cry 5 + Far Cry New Dawn',
    comboGames: ['Far Cry 5', 'Far Cry New Dawn'],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: '$8',
    stock: 'si',
    nuevo: 'no',
    Oculto: 'no',
    regalo: 'si',
    PlystationPlus: 'si',
    discount: '',
    discountDate: '',
    ListadaDlcPs3: '',
    ListadaDlcPs4: '',
    ListadaDlcPs5: '',
    JuegosdeRegaloPs4: '',
    JuegosdeRegaloPs5: '',
    genre: 'Acción, Shooter, Mundo abierto',
    pegiRating: 'PEGI 18',
    developer: 'Ubisoft Montreal',
    publisher: 'Ubisoft',
    descripcionContenido:
      'Dos entregas de Far Cry en un solo combo: vive la resistencia contra el culto de Joseph Seed en Hope County, Montana, con Far Cry 5, y regresa 17 años después del apocalipsis para enfrentar a los Highwaymen en Far Cry New Dawn. Acción en primera persona, mundo abierto, cooperativo en línea y combate salvaje para tu consola.',
    releaseDate: '18 de diciembre de 2026',
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: 'si',
      PlayStation: {},
      PS4: { Ocultar: 'si' },
      PS5: { Ocultar: 'si' },
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 8, description: descripcionLicenciaPrincipal, discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: descripcionLicenciaPrincipal, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
  {
    id: 909,
    type: 'combo',
    title: 'Unravel 1 + Unravel 2',
    comboGames: ['Unravel', 'Unravel Two'],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: '$8',
    stock: 'si',
    nuevo: 'no',
    Oculto: 'no',
    regalo: 'si',
    PlystationPlus: 'no',
    discount: '',
    discountDate: '',
    ListadaDlcPs3: '',
    ListadaDlcPs4: '',
    ListadaDlcPs5: '',
    JuegosdeRegaloPs4: '',
    JuegosdeRegaloPs5: '',
    genre: 'Puzzle, Plataformas, Aventura',
    pegiRating: 'PEGI 3',
    developer: 'Coldwood Interactive',
    publisher: 'Electronic Arts',
    descripcionContenido:
      'Los dos juegos de Unravel en un solo combo: acompaña a Yarny, la pequeña criatura hecha de hilo rojo, por los paisajes escandinavos en Unravel, y juega con dos criaturas de hilo a la vez en Unravel Two. Plataformas, puzles y aventura con corazón para tu consola.',
    releaseDate: '18 de diciembre de 2026',
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: 'si',
      PlayStation: {},
      PS4: { Ocultar: 'si' },
      PS5: { Ocultar: 'si' },
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 8, description: descripcionLicenciaPrincipal, discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: descripcionLicenciaPrincipal, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },

  {
    id: 910,
    type: 'combo',
    title: 'Outlast 2 + Injustice 2',
    comboGames: ['Outlast 2', 'Injustice 2'],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: '$5',
    stock: 'si',
    nuevo: 'no',
    Oculto: 'no',
    regalo: 'si',
    PlystationPlus: 'no',
    discount: '',
    discountDate: '',
    ListadaDlcPs3: '',
    ListadaDlcPs4: '',
    ListadaDlcPs5: '',
    JuegosdeRegaloPs4: '',
    JuegosdeRegaloPs5: '',
    genre: 'Terror, Lucha, Acción',
    pegiRating: 'PEGI 18',
    developer: 'Varios',
    publisher: 'Varios',
    descripcionContenido:
      'Dos juegos en un solo combo: sobrevive al terror psicológico de Outlast 2 en la América rural y luego disfruta del combate de superhéroes y villanos de DC en Injustice 2. Terror, acción y lucha para tu consola.',
    releaseDate: '21 de diciembre de 2026',
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: 'si',
      PlayStation: {},
      PS4: { Ocultar: 'si' },
      PS5: { Ocultar: 'si' },
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 5, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 3, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
      PS5: {
        Principal: { price: 5, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 3, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
  {
    id: 911,
    type: 'combo',
    title: 'Astro Bot + Moss VR',
    comboGames: ['Astro Bot', 'Moss VR'],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: '$7',
    stock: 'si',
    nuevo: 'no',
    Oculto: 'no',
    regalo: 'si',
    PlystationPlus: 'no',
    discount: '',
    discountDate: '',
    ListadaDlcPs3: '',
    ListadaDlcPs4: '',
    ListadaDlcPs5: '',
    JuegosdeRegaloPs4: '',
    JuegosdeRegaloPs5: '',
    genre: 'Plataformas, Aventura, Puzles',
    pegiRating: 'PEGI 7',
    developer: 'Team Asobi, Polyarc',
    publisher: 'Sony Interactive Entertainment',
    descripcionContenido:
      'Dos aventuras de plataformas en un solo combo: acompaña a Astro Bot en su viaje por galaxias llenas de creatividad y homenajes a PlayStation, y vive la magia de Moss VR junto a Quill, una pequeña ratoncita que lucha por salvar su reino. Diversión para toda la familia.',
    releaseDate: '21 de diciembre de 2026',
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: 'si',
      PlayStation: {},
      PS4: { Ocultar: 'si' },
      PS5: { Ocultar: 'si' },
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 7, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 4, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 4, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
];

export const combos = combosBase.map(construirCombo);

export default combos;
