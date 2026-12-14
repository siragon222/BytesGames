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
    price: '$36',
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
        Principal: { price: 36, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 20, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
      PS5: {
        Principal: { price: 40, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 20, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
  {
    id: 902,
    type: 'combo',
    title: 'Resident Evil (7 Biohazard, Village)',
    comboGames: ['Resident Evil 7: Biohazard', 'Resident Evil Village'],
    Lenguaje: 'Español',
    platforms: 'PS4, PS5',
    price: '$24',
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
      'Dos entregas de terror de la saga Resident Evil en un solo producto. Sobrevive a la casa de los Baker en Resident Evil 7 Biohazard y viaja al pueblo de Resident Evil Village para enfrentarte a nuevas pesadillas. Terror en primera persona, puzzles y acción.',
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
        Principal: { price: 24, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 14, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
      PS5: {
        Principal: { price: 28, description: descripcionLicenciaPrincipal, discount: 'no' },
        Secundaria: { price: 14, description: descripcionLicenciaSecundaria, discount: 'no' },
      },
    },
    fotos: [],
    portadaUrl: '',
  },
];

export const combos = combosBase.map(construirCombo);

export default combos;
