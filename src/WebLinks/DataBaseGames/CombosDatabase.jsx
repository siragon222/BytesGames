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
    badge: `COMBO ${juegosIncluidos.length} EN 1`,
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

  // ==========================================================
  //  COMBOS 2x1 NUEVOS
  // ==========================================================
  {
    id: 903,
    type: 'combo',
    title: 'COMPRAS 1 Y LLEVAS 2 (Tomb Raider + BioShock)',
    comboGames: [
      'Tomb Raider: Definitive Survivor Trilogy',
      'BioShock 2 Remastered',
    ],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: "$8",
    stock: 'si',
    nuevo: 'si',
    Oculto: 'no',
    PlystationPlus: 'no',
    discount: '',
    discountDate: '',
    ListadaDlcPs3: '',
    ListadaDlcPs4: '',
    ListadaDlcPs5: '',
    JuegosdeRegaloPs4: '',
    JuegosdeRegaloPs5: '',
    genre: 'Acción, Aventura, Terror',
    pegiRating: 'PEGI 18',
    developer: 'Crystal Dynamics, Eidos-Montreal, 2K',
    publisher: 'Crystal Dynamics / 2K',
    descripcionContenido:
      'COMPRAS 1 Y LLEVAS 2 por 8$: llévate la trilogía completa Tomb Raider: Definitive Survivor Trilogy (Tomb Raider, Rise of the Tomb Raider y Shadow of the Tomb Raider con todos sus DLC) junto a BioShock 2 Remastered. Dos productos, un solo precio: exploración con Lara Croft y el terror de Rapture en un mismo combo.',
    releaseDate: '15 de diciembre de 2026',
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
        Secundaria: { price: 8, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 8, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
  {
    id: 904,
    type: 'combo',
    title: 'Far Cry (5 y New Dawn)',
    comboGames: ['Far Cry 5', 'Far Cry New Dawn'],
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
    genre: 'Acción, Shooter, Mundo abierto',
    pegiRating: 'PEGI 18',
    developer: 'Ubisoft Montreal',
    publisher: 'Ubisoft',
    descripcionContenido:
      'La saga de Hope County en un solo combo: Far Cry 5, con la guerra contra el culto de Joseph Seed, y Far Cry New Dawn, la continuación 17 años después del apocalipsis. Dos mundos abiertos enormes con acción en primera persona y cooperativo en línea.',
    releaseDate: '15 de diciembre de 2026',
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
    id: 905,
    type: 'combo',
    title: 'Unravel (1 y 2)',
    comboGames: ['Unravel', 'Unravel Two'],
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
    genre: 'Puzzle, Plataformas, Aventura',
    pegiRating: 'PEGI 3',
    developer: 'Coldwood Interactive',
    publisher: 'Electronic Arts',
    descripcionContenido:
      'Los dos juegos de Yarny en un solo combo: Unravel, la entrañable aventura del hilo rojo, y Unravel Two, con dos criaturas de hilo jugables a la vez en cooperativo. Puzles, plataformas y una historia sobre los lazos que nos unen.',
    releaseDate: '15 de diciembre de 2026',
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
    id: 906,
    type: 'combo',
    title: 'Life is Strange 2 + Ghost Recon Breakpoint',
    comboGames: [
      'Life is Strange 2',
      "Tom Clancy's Ghost Recon Breakpoint",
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
    genre: 'Aventura, Acción, Táctico',
    pegiRating: 'PEGI 18',
    developer: 'Dontnod Entertainment, Ubisoft Paris',
    publisher: 'Square Enix / Ubisoft',
    descripcionContenido:
      'Dos mundos opuestos en un solo combo: la aventura narrativa de Life is Strange 2, que sigue a los hermanos Sean y Daniel en su huida hacia México, y el combate táctico de Tom Clancy\'s Ghost Recon Breakpoint en la isla de Auroa. Drama e acción en un mismo producto.',
    releaseDate: '15 de diciembre de 2026',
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
];

export const combos = combosBase.map(construirCombo);

export default combos;
