import React from 'react';
import Card from '../../components/Card';
import ImageData from '../../assets/Banco de imagenes/ImageData';

// Devuelve la imagen del banco por su nombre. Si todavía no existe el
// archivo, muestra un marcador con el nombre exacto que hay que agregar
// (ej: "Minecraft cover.webp") en vez de salir roto.
const img = (clave) =>
  ImageData[clave] ||
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">` +
      `<rect width="600" height="400" fill="#141414"/>` +
      `<rect x="5" y="5" width="590" height="390" fill="none" stroke="#3d3d3d" stroke-width="2" stroke-dasharray="10 7"/>` +
      `<text x="300" y="185" fill="#d6d6d6" font-family="Arial, sans-serif" font-size="22" font-weight="bold" text-anchor="middle">IMAGEN PENDIENTE</text>` +
      `<text x="300" y="222" fill="#9c9c9c" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">${clave}.webp</text>` +
      `</svg>`
  )}`;

// Exportar la lista de juegos como una constante
export const games = [
  {
    id: 1,
    image: ImageData["Assassin's Creed Valhalla cover"],
    title: "Assassin's Creed Valhalla (Inglés)",
    trailer: "https://www.youtube.com/results?search_query=Assassin's%20Creed%20Valhalla%20(Ingl%C3%A9s)%20trailer",
    trailerId: "ssrNcwxALS4",
    Lenguaje: "Ingles",
    platforms: "PS4, PS5",
    sizes: { PS4: 93.2, PS5: 85.4 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "2",
    JuegosdeRegaloPs5: "2",
    genre: 'Action, RPG',
    pegiRating: "PEGI 18",
    developer: "Ubisoft Montreal",
    publisher: "Ubisoft",
    descripcionContenido: 'Tiene lugar en el siglo IX (comenzando  en 873 d.C.) llevándote por Europa mientras mueves tu clan desde una Noruega gravemente sobrepoblada y devastada por la guerra a Inglaterra, tierra verde de paz, prosperidad y campos fértiles para cultivar. Reino Unido puede tener la reputación de ser un lugar frío y lluvioso, pero en comparación con la desolación casi ártica, no es un sustituto tan malo. Es un juego de aventuras y acción de mundo abierto.',
    releaseDate: "10 de noviembre de 2020",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'yes' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'yes' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'yes' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'yes' },

      },
      
    },
    fotos: [
      ImageData["Assassin's Creed Valhalla 1"],
      ImageData["Assassin's Creed Valhalla 2"],
      ImageData["Assassin's Creed Valhalla 3"],
      ImageData["Assassin's Creed Valhalla 4"],
      ImageData["Assassin's Creed Valhalla 5"],
    ],
    portadaUrl: ImageData["Assassin's Creed Valhalla Portada"],
  },
  {
    id: 2,
    image: ImageData["Unravel cover"],
    title: "Unravel",
    trailer: "https://www.youtube.com/results?search_query=Unravel%20trailer",
    trailerId: "QpnY1G3vt_0",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 3.5, PS5: 3.5 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    regalo: "no",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Puzzle, Plataformas",
    pegiRating: "PEGI 3",
    developer: "Coldwood Interactive",
    publisher: "Electronic Arts",
    descripcionContenido: "Unravel es un entrañable juego de plataformas y puzles en el que encarnas a Yarny, una pequeña criatura hecha de hilo rojo. Recorre los exuberantes paisajes escandinavos y los peligrosos entornos rurales, usando tu propio cuerpo de hilo para balancearte, escalar y resolver ingeniosos puzles. Una aventura sobre el amor, la esperanza y los lazos que nos unen.",
    releaseDate: "9 de febrero de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Unravel 1"],
      ImageData["Unravel 2"],
      ImageData["Unravel 3"],
      ImageData["Unravel 4"],
      ImageData["Unravel 5"]
    ],
    portadaUrl: ImageData["Unravel Portada"]
  },
  {
    id: 3,
    image: ImageData["Astro Bot Rescue Mission cover"],
    title: "Astro Bot Rescue Mission",
    trailer: "https://www.youtube.com/results?search_query=Astro%20Bot%20Rescue%20Mission%20trailer",
    trailerId: "gOqWdznjzy0",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 8, PS5: 8 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Plataformas, Realidad Virtual",
    pegiRating: "PEGI 3",
    developer: "Japan Studio",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Astro Bot Rescue Mission es una aventura de plataformas exclusiva de realidad virtual para PlayStation VR. Embárcate en un viaje con el Capitán Astro para rescatar a su tripulación perdida en una serie de mundos vibrantes y llenos de creatividad. Usa el DualShock 4 de formas ingeniosas para interactuar con el entorno y superar desafíos, mientras disfrutas de una inmersión total que solo la VR puede ofrecer.",
    releaseDate: "3 de octubre de 2018",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    "licensePrices": {
      PlayStation: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'yes' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Astro Bot Rescue Mission 1"],
      ImageData["Astro Bot Rescue Mission 2"],
      ImageData["Astro Bot Rescue Mission 3"],
      ImageData["Astro Bot Rescue Mission 4"],
      ImageData["Astro Bot Rescue Mission 5"]
    ],
    portadaUrl: ImageData["Astro Bot Rescue Mission Portada"]
  },
  {
    id: 4,
    image: ImageData["Batman Arkham Collection cover"],
    title: "Batman Arkham Collection",
    trailer: "https://www.youtube.com/results?search_query=Batman%20Arkham%20Collection%20trailer",
    trailerId: "AWv07fouYvs",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 45, PS4: 110, PS5: 110 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura",
    pegiRating: "PEGI 16",
    developer: "Rocksteady Studios",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Batman: Arkham Collection te trae las versiones definitivas de los aclamados juegos de la trilogía de Arkham de Rocksteady, incluyendo todo el contenido post-lanzamiento. Sumérgete en el universo de Gotham City como Batman y enfréntate a los villanos más icónicos, explorando un mundo abierto detallado, combatiendo con el sistema FreeFlow y utilizando los gadgets del Caballero Oscuro para resolver misterios.",
    releaseDate: "27 de noviembre de 2018",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Batman Arkham Collection 1"],
      ImageData["Batman Arkham Collection 2"],
      ImageData["Batman Arkham Collection 3"],
      ImageData["Batman Arkham Collection 4"],
      ImageData["Batman Arkham Collection 5"]
    ],
    portadaUrl: ImageData["Batman Arkham Collection Portada"]
  },
  {
    id: 5,
    image: ImageData["Battlefield 4 cover"],
    title: "Battlefield 4",
    trailer: "https://www.youtube.com/results?search_query=Battlefield%204%20trailer",
    trailerId: "P9fK77eE7fs",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 70, PS5: 70 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs3: "",
    ListadaDlcPs4: "1000000",
    ListadaDlcPs5: "1000000",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter, Acción, Cooperativo",
    pegiRating: "PEGI 18",
    developer: "DICE",
    publisher: "Electronic Arts",
    descripcionContenido: "Experimenta la guerra total con Battlefield 4. Sumérgete en un caótico campo de batalla multijugador con hasta 64 jugadores, donde los entornos dinámicos de Levolution cambian el mapa en tiempo real. Pilota vehículos, lidera a tu escuadrón y vive una intensa campaña para un jugador que te llevará por todo el mundo.",
    releaseDate: "29 de octubre de 2013",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {
        Ocultar: "si",
        Premium: { price: 6.5, description: 'Incluye el juego base + contenido adicional + DLCs para PS4.', discount: 'yes' },
      },
      PS5: {
        Ocultar: "si",
        Premium: { price: 7.5, description: 'Incluye el juego base + contenido adicional + DLCs para PS5.', discount: 'yes' },
      }
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 3, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'undefined', discount: 'no' },
      },
      PS5: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'undefined', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Battlefield 4 1"],
      ImageData["Battlefield 4 2"],
      ImageData["Battlefield 4 3"],
      ImageData["Battlefield 4 4"],
      ImageData["Battlefield 4 5"]
    ],
    portadaUrl: ImageData["Battlefield 4 Portada"]
  },
  {
    id: 6,
    image: ImageData["Black Myth Wukong cover"],
    title: "Black Myth: Wukong",
    trailer: "https://www.youtube.com/results?search_query=Black%20Myth%3A%20Wukong%20trailer",
    trailerId: "u83VdXAVq08",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 104.4 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, RPG, Fantasía",
    pegiRating: "PEGI 16",
    developer: "Game Science",
    publisher: "Game Science",
    descripcionContenido: "Adéntrate en la mitología china con Black Myth: Wukong. Este RPG de acción se basa en la clásica novela \"Viaje al Oeste\". Encarna al \"Destinado\" (Sun Wukong) y enfréntate a poderosos enemigos y desafíos en un viaje para descubrir la verdad oculta bajo un velo de gloria.",
    releaseDate: "20 de agosto de 2024",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Principal: {
          price: 50,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 30,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Black Myth Wukong 1"],
      ImageData["Black Myth Wukong 2"],
      ImageData["Black Myth Wukong 3"],
      ImageData["Black Myth Wukong 4"],
      ImageData["Black Myth Wukong 5"]
    ],
    portadaUrl: ImageData["Black Myth Wukong Portada"]
  },
  {
    id: 7,
    image: ImageData["Dragon Ball FighterZ cover"],
    title: "Dragon Ball FighterZ",
    trailer: "https://www.youtube.com/results?search_query=Dragon%20Ball%20FighterZ%20trailer",
    trailerId: "oBI0MU73nlc",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 9, PS5: 11 },
    price: "$6",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción, Arcades",
    pegiRating: "PEGI 12",
    developer: "Arc System Works",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "Vive la experiencia de las espectaculares luchas de Dragon Ball como nunca antes. Dragon Ball FighterZ maximiza los gráficos de estilo anime de alta gama y ofrece un juego de lucha fácil de aprender pero difícil de dominar, con combates 3vs3 y un modo historia original.",
    releaseDate: "26 de enero de 2018",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Dragon Ball FighterZ 1"],
      ImageData["Dragon Ball FighterZ 2"],
      ImageData["Dragon Ball FighterZ 3"],
      ImageData["Dragon Ball FighterZ 4"]
    ],
    portadaUrl: ImageData["Dragon Ball FighterZ Portada"]
  },
  {
    id: 8,
    image: ImageData["Dragon Ball Xenoverse cover"],
    title: "Dragon Ball Xenoverse",
    trailer: "https://www.youtube.com/results?search_query=Dragon%20Ball%20Xenoverse%20trailer",
    trailerId: "2iBqy2uUOz0",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 7, PS4: 10, PS5: 10 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "1000001",
    ListadaDlcPs5: "1000001",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción, RPG, MMO",
    pegiRating: "PEGI 12",
    developer: "Dimps",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "Crea tu propio guerrero y viaja en el tiempo para proteger los momentos icónicos de la historia de Dragon Ball. Únete a Trunks y a la Patrulla del Tiempo para corregir la historia en este RPG de acción y lucha con elementos MMO en la ciudad de Toki Toki.",
    releaseDate: "5 de febrero de 2015",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Dragon Ball Xenoverse 1"],
      ImageData["Dragon Ball Xenoverse 2"],
      ImageData["Dragon Ball Xenoverse 3"],
      ImageData["Dragon Ball Xenoverse 4"],
      ImageData["Dragon Ball Xenoverse 5"]
    ],
    portadaUrl: ImageData["Dragon Ball Xenoverse Portada"]
  },
  {
    id: 9,
    image: ImageData["Dragon Ball Xenoverse 2 cover"],
    title: "Dragon Ball Xenoverse 2",
    trailer: "https://www.youtube.com/results?search_query=Dragon%20Ball%20Xenoverse%202%20trailer",
    trailerId: "JnUbg-9v_bE",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 23, PS5: 25 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "11, 5, Tom Clancys Ghost Recons Widlands",
    JuegosdeRegaloPs5: "11, 5, Tom Clancys Ghost Recons Widlands",
    genre: "Lucha, Acción, RPG, MMO",
    pegiRating: "PEGI 12",
    developer: "Dimps",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "La secuela de Dragon Ball Xenoverse llega con gráficos mejorados, un nuevo centro de operaciones 7 veces más grande y más opciones de personalización. Conviértete en un Patrullero del Tiempo para proteger el pasado y el futuro del universo Dragon Ball.",
    releaseDate: "25 de octubre de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: { Ocultar: "si"},
      PS5: { Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Dragon Ball Xenoverse 2 1"],
      ImageData["Dragon Ball Xenoverse 2 2"],
      ImageData["Dragon Ball Xenoverse 2 3"],
      ImageData["Dragon Ball Xenoverse 2 4"],
      ImageData["Dragon Ball Xenoverse 2 5"]
    ],
    portadaUrl: ImageData["Dragon Ball Xenoverse 2 Portada"]
  },
  {
    id: 10,
    image: ImageData["Dragon Ball Sparking! Zero cover"],
    title: "Dragon Ball: Sparking! Zero",
    trailer: "https://www.youtube.com/results?search_query=Dragon%20Ball%3A%20Sparking!%20Zero%20trailer",
    trailerId: "O5CzC1aFVAw",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 27 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción",
    pegiRating: "PEGI 12",
    developer: "Spike Chunsoft",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "¡La legendaria saga Budokai Tenkaichi regresa! Dragon Ball: Sparking! Zero lleva la jugabilidad a un nuevo nivel con un increíble número de personajes jugables, cada uno con sus habilidades, transformaciones y técnicas características. Desata el poder destructor de los guerreros más fuertes.",
    releaseDate: "11 de octubre de 2024",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS5: {
        Principal: {
          price: 30,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 15,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Dragon Ball Sparking! Zero 1"],
      ImageData["Dragon Ball Sparking! Zero 2"],
      ImageData["Dragon Ball Sparking! Zero 3"],
      ImageData["Dragon Ball Sparking! Zero 4"],
      ImageData["Dragon Ball Sparking! Zero 5"]
    ],
    portadaUrl: ImageData["Dragon Ball Sparking! Zero Portada"]
  },
  {
    id: 11,
    image: ImageData["FIFA 17 cover"],
    title: "FIFA 17",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2017%20trailer",
    trailerId: "yYjD78X1d9Q",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 10, PS4: 40, PS5: 40 },
    price: "$3",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver, EA Romania",
    publisher: "EA Sports",
    descripcionContenido: "Con la potencia del motor Frostbite, FIFA 17 transforma la forma en que juegas. Introduce el modo historia \"El Camino\", donde vivirás tu propia historia dentro y fuera del campo como la nueva promesa de la Premier League, Alex Hunter.",
    releaseDate: "27 de septiembre de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 3,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 1,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 3,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 1,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["FIFA 17 1"],
      ImageData["FIFA 17 2"],
      ImageData["FIFA 17 3"],
      ImageData["FIFA 17 4"],
      ImageData["FIFA 17 5"]
    ],
    portadaUrl: ImageData["FIFA 17 Portada"]
  },
  {
    id: 12,
    image: ImageData["FIFA 18 cover"],
    title: "FIFA 18",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2018%20trailer",
    trailerId: "l1FJfr_spJQ",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 10, PS4: 42, PS5: 42 },
    price: "$4",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver, EA Romania",
    publisher: "EA Sports",
    descripcionContenido: "Impulsado por Frostbite y con Cristiano Ronaldo, FIFA 18 desdibuja la línea entre el mundo virtual y el real. Disfruta de la continuación de \"El Camino: El regreso de Hunter\" y de la Tecnología de Movimiento Real del Jugador para una respuesta sin precedentes.",
    releaseDate: "29 de septiembre de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["FIFA 18 1"],
      ImageData["FIFA 18 2"],
      ImageData["FIFA 18 3"],
      ImageData["FIFA 18 4"],
      ImageData["FIFA 18 5"]
    ],
    portadaUrl: ImageData["FIFA 18 Portada"]
  },
  {
    id: 13,
    image: ImageData["FIFA 20 cover"],
    title: "FIFA 20",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2020%20trailer",
    trailerId: "9E4HMgh7ZsE",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 45, PS5: 45 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación, Arcades",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver, EA Romania",
    publisher: "EA Sports",
    descripcionContenido: "FIFA 20 da vida a las dos caras del deporte rey: el prestigio de los estadios y una nueva experiencia de fútbol callejero en VOLTA Football. Disfruta de una inteligencia futbolística mejorada y un control más preciso de los momentos decisivos.",
    releaseDate: "24 de septiembre de 2019",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si",},
      PS5: {Ocultar: "si",}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 3, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'undefined', discount: 'no' },
      },
      PS5: {
        Principal: { price: 3, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'undefined', discount: 'no' },
      },
    },
    fotos: [
      ImageData["FIFA 20 1"],
      ImageData["FIFA 20 2"],
      ImageData["FIFA 20 3"],
      ImageData["FIFA 20 4"],
      ImageData["FIFA 20 5"]
    ],
    portadaUrl: ImageData["FIFA 20 Portada"]
  },
  {
    id: 14,
    image: ImageData["FIFA 21 cover"],
    title: "FIFA 21",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2021%20trailer",
    trailerId: "tuLAn9adQpI",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 45, PS5: 45 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación, Cooperativo",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver, EA Romania",
    publisher: "EA Sports",
    descripcionContenido: "Gana en equipo en EA SPORTS FIFA 21. Con nuevas formas de jugar en la calle y en el estadio, disfruta de victorias aún mayores junto a tus amigos. Explora el sistema de regate ágil, las carreras creativas y las mejoras en los fundamentos del fútbol.",
    releaseDate: "6 de octubre de 2020",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["FIFA 21 1"],
      ImageData["FIFA 21 2"],
      ImageData["FIFA 21 3"],
      ImageData["FIFA 21 4"],
      ImageData["FIFA 21 5"]
    ],
    portadaUrl: ImageData["FIFA 21 Portada"]
  },
  {
    id: 15,
    image: ImageData["FIFA 22 cover"],
    title: "FIFA 22",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2022%20trailer",
    trailerId: "o1igaMv46SY",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 40, PS5: 40 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver, EA Romania",
    publisher: "EA Sports",
    descripcionContenido: "Con la tecnología HyperMotion en PlayStation 5, FIFA 22 ofrece una experiencia de juego aún más realista. Disfruta de una IA de porteros totalmente renovada, una nueva física del balón y nuevas tácticas ofensivas.",
    releaseDate: "26 de septiembre de 2021",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["FIFA 22 1"],
      ImageData["FIFA 22 2"],
      ImageData["FIFA 22 3"],
      ImageData["FIFA 22 4"],
      ImageData["FIFA 22 5"]
    ],
    portadaUrl: ImageData["FIFA 22 Portada"]
  },
  {
    id: 16,
    image: ImageData["FIFA 23 cover"],
    title: "FIFA 23",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2023%20trailer",
    trailerId: "o3V-GvvzjE4",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 42, PS5: 46 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver, EA Romania",
    publisher: "EA Sports",
    descripcionContenido: "Disfruta del juego del mundo con FIFA 23, que por primera vez incluye clubes de fútbol femenino. La tecnología HyperMotion2 ofrece aún más realismo en el juego, junto con la Copa Mundial de la FIFA masculina y femenina.",
    releaseDate: "27 de septiembre de 2022",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["FIFA 23 1"],
      ImageData["FIFA 23 2"],
      ImageData["FIFA 23 3"],
      ImageData["FIFA 23 4"],
      ImageData["FIFA 23 5"]
    ],
    portadaUrl: ImageData["FIFA 23 Portada"]
  },
  {
    id: 17,
    image: ImageData["God of War cover"],
    title: "God of War",
    trailer: "https://www.youtube.com/results?search_query=God%20of%20War%20trailer",
    trailerId: "K0u_kAWLJOA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 45.7, PS5: 45.7 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, RPG, Fantasía",
    pegiRating: "PEGI 18",
    developer: "Santa Monica Studio",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Kratos vive ahora como un hombre fuera de la sombra de los dioses, en las tierras nórdicas. Junto a su hijo Atreus, debe luchar para sobrevivir en un mundo hostil y brutal mientras le enseña a su hijo a hacer lo mismo. Una nueva era para un icono.",
    releaseDate: "20 de abril de 2018",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 8,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["God of War 1"],
      ImageData["God of War 2"],
      ImageData["God of War 3"],
      ImageData["God of War 4"],
      ImageData["God of War 5"]
    ],
    portadaUrl: ImageData["God of War Portada"]
  },
  {
    id: 18,
    image: ImageData["God of War Ragnarök cover"],
    title: "God of War Ragnarök",
    trailer: "https://www.youtube.com/results?search_query=God%20of%20War%20Ragnar%C3%B6k%20trailer",
    trailerId: "hfJ4Km46A-0",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 106.9, PS5: 84 },
    price: "$14",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, RPG, Fantasía",
    pegiRating: "PEGI 18",
    developer: "Santa Monica Studio",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Kratos y Atreus se embarcan en un viaje mítico en busca de respuestas antes de que llegue el Ragnarök. Viaja a través de los Nueve Reinos mientras las fuerzas asgardianas se preparan para la guerra. Domina nuevas habilidades de combate y enfréntate a dioses y monstruos.",
    releaseDate: "9 de noviembre de 2022",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: {
          price: 14,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 7,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 14,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 7,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["God of War Ragnarök 1"],
      ImageData["God of War Ragnarök 2"],
      ImageData["God of War Ragnarök 3"],
      ImageData["God of War Ragnarök 4"],
      ImageData["God of War Ragnarök 5"]
    ],
    portadaUrl: ImageData["God of War Ragnarök Portada"]
  },
  {
    id: 19,
    image: ImageData["NBA 2K17 cover"],
    title: "NBA 2K17",
    trailer: "https://www.youtube.com/results?search_query=NBA%202K17%20trailer",
    trailerId: "yH_54BxfNiE",
    Lenguaje: "Español",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "Visual Concepts",
    publisher: "2K Sports",
    descripcionContenido: "Tras el éxito de NBA 2K16, la saga NBA 2K sigue apostando por ser la simulación deportiva más auténtica. NBA 2K17 lleva el juego a nuevas cotas y continúa difuminando las líneas entre el videojuego y la realidad.",
    releaseDate: "20 de septiembre de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
    },
    fotos: [
      ImageData["NBA 2K17 1"],
      ImageData["NBA 2K17 2"],
      ImageData["NBA 2K17 3"],
      ImageData["NBA 2K17 4"],
      ImageData["NBA 2K17 5"]
    ],
    portadaUrl: ImageData["NBA 2K17 Portada"]
  },
  {
    id: 20,
    image: ImageData["NBA 2K18 cover"],
    title: "NBA 2K18",
    trailer: "https://www.youtube.com/results?search_query=NBA%202K18%20trailer",
    trailerId: "BeUST8hMKBs",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 8, PS4: 60, PS5: 60 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "Visual Concepts",
    publisher: "2K Sports",
    descripcionContenido: "El referente anual en videojuegos de baloncesto regresa con un realismo sin igual. NBA 2K18 introduce \"El Barrio\", un entorno de mundo abierto que une los elementos más populares de MiCARRERA, Pro-Am y MiPARQUE en un único espacio social.",
    releaseDate: "15 de septiembre de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["NBA 2K18 1"],
      ImageData["NBA 2K18 2"],
      ImageData["NBA 2K18 3"],
      ImageData["NBA 2K18 4"],
      ImageData["NBA 2K18 5"]
    ],
    portadaUrl: ImageData["NBA 2K18 Portada"]
  },
  {
    id: 21,
    image: ImageData["NBA 2K20 cover"],
    title: "NBA 2K20",
    trailer: "https://www.youtube.com/results?search_query=NBA%202K20%20trailer",
    trailerId: "EhWIhN-QMVw",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 75, PS5: 75 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "Visual Concepts",
    publisher: "2K Sports",
    descripcionContenido: "NBA 2K20 redefine los límites de los videojuegos de deporte con gráficos, mecánicas y control del jugador mejorados, además de modos de juego innovadores y una personalización sin precedentes. Sumérgete en la cultura y la emoción del baloncesto.",
    releaseDate: "6 de septiembre de 2019",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 1,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 1,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["NBA 2K20 1"],
      ImageData["NBA 2K20 2"],
      ImageData["NBA 2K20 3"],
      ImageData["NBA 2K20 4"],
      ImageData["NBA 2K20 5"]
    ],
    portadaUrl: ImageData["NBA 2K20 Portada"]
  },
  {
    id: 22,
    image: ImageData["Resident Evil 0 HD Remaster cover"],
    title: "Resident Evil 0 HD Remaster",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%200%20HD%20Remaster%20trailer",
    trailerId: "QbjC_WZy_jo",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 4, PS4: 12, PS5: 12 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs3: "23",
    JuegosdeRegaloPs4: "23",
    JuegosdeRegaloPs5: "23",
    genre: "Horror, Supervivencia, Aventura",
    pegiRating: "PEGI 18",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "Descubre la verdad que se oculta tras la catástrofe de la mansión. Controla a la agente de S.T.A.R.S. Rebecca Chambers y al ex-convicto Billy Coen, alternando entre ambos personajes para resolver puzles y sobrevivir a las pesadillas que les esperan.",
    releaseDate: "19 de enero de 2016",
    editions: {
      Ocultar: "no",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
      
    },
    fotos: [
      ImageData["Resident Evil 0 HD Remaster 1"],
      ImageData["Resident Evil 0 HD Remaster 2"],
      ImageData["Resident Evil 0 HD Remaster 3"],
      ImageData["Resident Evil 0 HD Remaster 4"],
      ImageData["Resident Evil 0 HD Remaster 5"]
    ],
    portadaUrl: ImageData["Resident Evil 0 HD Remaster Portada"]
  },
  {
    id: 23,
    image: ImageData["Resident Evil 1 HD Remaster cover"],
    title: "Resident Evil 1 HD Remaster",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%201%20HD%20Remaster%20trailer",
    trailerId: "IjxFtFwY6jk",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 4, PS4: 15, PS5: 15 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs3: "22",
    JuegosdeRegaloPs4: "22",
    JuegosdeRegaloPs5: "22",
    genre: "Horror, Supervivencia, Aventura",
    pegiRating: "PEGI 18",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "Prepárate para revivir el horror original. En Resident Evil HD Remaster, te sumergirás en la espeluznante mansión Spencer para descubrir la verdad detrás de la desaparición del equipo Bravo. Controla a los icónicos agentes de S.T.A.R.S., Chris Redfield y Jill Valentine, mientras exploran los retorcidos pasillos, resuelven complejos puzles y luchan por sobrevivir a las terroríficas criaturas que acechan en cada esquina. Esta versión remasterizada ofrece gráficos mejorados, sonido envolvente y la misma atmósfera claustrofóbica que definió el género del survival horror.",
    releaseDate: "20 de enero de 2015",
    editions: {
      Ocultar: "no",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
      
    },
    fotos: [
        ImageData["Resident Evil 1 HD Remaster 1"],
        ImageData["Resident Evil 1 HD Remaster 2"],
        ImageData["Resident Evil 1 HD Remaster 3"],
        ImageData["Resident Evil 1 HD Remaster 4"],
        ImageData["Resident Evil 1 HD Remaster 5"]
    ],
    portadaUrl: ImageData["Resident Evil 1 HD Remaster Portada"]
  },
  {
    id: 24,
    image: ImageData["Resident Evil 2 cover"],
    title: "Resident Evil 2",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%202%20trailer",
    trailerId: "u3wS-Q2KBpk",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 24, PS5: 22 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Acción",
    pegiRating: "PEGI 18",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "La obra maestra que definió el género regresa, reconstruida desde cero. Utilizando el RE Engine, Resident Evil 2 ofrece una nueva visión del clásico de survival horror con impresionantes gráficos, audio inmersivo y una nueva cámara sobre el hombro.",
    releaseDate: "25 de enero de 2019",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: {
          price: 11,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 5,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 10,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 5,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Resident Evil 2 1"],
      ImageData["Resident Evil 2 2"],
      ImageData["Resident Evil 2 3"],
      ImageData["Resident Evil 2 4"],
      ImageData["Resident Evil 2 5"]
    ],
    portadaUrl: ImageData["Resident Evil 2 Portada"]
  },
  {
    id: 25,
    image: ImageData["Resident Evil 3 cover"],
    title: "Resident Evil 3",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%203%20trailer",
    trailerId: "xNjGFUaorYc",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 23, PS5: 20.5 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Acción",
    pegiRating: "PEGI 18",
    developer: "Capcom, M-Two",
    publisher: "Capcom",
    descripcionContenido: "Jill Valentine es una de las últimas personas que quedan en Raccoon City. Para detenerla, Umbrella libera su arma secreta definitiva: ¡Nemesis! Sobrevive a una tensa persecución en este remake que también incluye el juego multijugador Resident Evil Resistance.",
    releaseDate: "3 de abril de 2020",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 8,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Resident Evil 3 1"],
      ImageData["Resident Evil 3 2"],
      ImageData["Resident Evil 3 3"],
      ImageData["Resident Evil 3 4"],
      ImageData["Resident Evil 3 5"]
    ],
    portadaUrl: ImageData["Resident Evil 3 Portada"]
  },
  {
    id: 26,
    image: ImageData["Resident Evil 4 cover"],
    title: "Resident Evil 4",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%204%20trailer",
    trailerId: "E69tKrfEQag",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 60, PS5: 58.4 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Acción, Shooter",
    pegiRating: "PEGI 18",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "La supervivencia es solo el comienzo. Seis años después de la catástrofe en Raccoon City, Leon S. Kennedy es enviado a una aldea europea aislada para rescatar a la hija del presidente. Descubre un survival horror de nueva generación con jugabilidad modernizada.",
    releaseDate: "24 de marzo de 2023",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Resident Evil 4 1"],
      ImageData["Resident Evil 4 2"],
      ImageData["Resident Evil 4 3"],
      ImageData["Resident Evil 4 4"],
      ImageData["Resident Evil 4 5"]
    ],
    portadaUrl: ImageData["Resident Evil 4 Portada"]
  },
  {
    id: 27,
    image: ImageData["Resident Evil 7 Biohazard cover"],
    title: "Resident Evil 7: Biohazard",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%207%3A%20Biohazard%20trailer",
    trailerId: "RgYqQsbKn6w",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 20.7, PS5: 23 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Realidad Virtual",
    pegiRating: "PEGI 18",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "El miedo y el aislamiento se filtran por las paredes de una granja abandonada. Resident Evil 7 marca un nuevo comienzo para el survival horror con una perspectiva en primera persona. Impulsado por el RE Engine, el terror alcanza nuevas cotas de fotorrealismo.",
    releaseDate: "24 de enero de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Resident Evil 7 Biohazard 1"],
      ImageData["Resident Evil 7 Biohazard 2"],
      ImageData["Resident Evil 7 Biohazard 3"],
      ImageData["Resident Evil 7 Biohazard 4"],
      ImageData["Resident Evil 7 Biohazard 5"]
    ],
    portadaUrl: ImageData["Resident Evil 7 Biohazard Portada"]
  },
  {
    id: 28,
    image: ImageData["Resident Evil Revelations 2 cover"],
    title: "Resident Evil Revelations 2",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%20Revelations%202%20trailer",
    trailerId: "5oL-ChwWHn8",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 8, PS4: 22, PS5: 22 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Acción, Cooperativo",
    pegiRating: "PEGI 18",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "Claire Redfield regresa en esta historia de terror episódica. Tras ser secuestrada, Claire se encuentra en una isla remota. La historia sigue dos líneas temporales con Claire y Barry Burton como protagonistas, ofreciendo una mezcla de terror y acción cooperativa.",
    releaseDate: "24 de febrero de 2015",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Resident Evil Revelations 2 1"],
      ImageData["Resident Evil Revelations 2 2"],
      ImageData["Resident Evil Revelations 2 3"],
      ImageData["Resident Evil Revelations 2 4"],
      ImageData["Resident Evil Revelations 2 5"]
    ],
    portadaUrl: ImageData["Resident Evil Revelations 2 Portada"]
  },
  {
    id: 29,
    image: ImageData["Resident Evil Village cover"],
    title: "Resident Evil Village",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%20Village%20trailer",
    trailerId: "CNpIfP4vtrE",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 30, PS5: 27.3 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Acción, Fantasía",
    pegiRating: "PEGI 18",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "Ambientado años después de Resident Evil 7, la historia de Ethan Winters continúa. Ethan vive en paz con su familia, pero la tragedia vuelve a golpearlos. Ahora debe enfrentarse a los horrores de una misteriosa aldea para salvar a su hija secuestrada.",
    releaseDate: "7 de mayo de 2021",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Resident Evil Village 1"],
      ImageData["Resident Evil Village 2"],
      ImageData["Resident Evil Village 3"],
      ImageData["Resident Evil Village 4"],
      ImageData["Resident Evil Village 5"]
    ],
    portadaUrl: ImageData["Resident Evil Village Portada"]
  },
  {
    id: 30,
    image: ImageData["UFC 2 cover"],
    title: "UFC 2",
    trailer: "https://www.youtube.com/results?search_query=UFC%202%20trailer",
    trailerId: "iGvWEVHKVho",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 20, PS5: 20 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Deportes, Simulación",
    pegiRating: "PEGI 16",
    developer: "EA Canada",
    publisher: "EA Sports",
    descripcionContenido: "UFC 2 ofrece una experiencia de lucha increíblemente realista. Con un nuevo sistema de físicas de KO, animaciones realistas y un elenco de luchadores más grande que nunca, cada combate es más visceral. Domina el octágono en el modo Carrera y crea tu equipo en Ultimate Team.",
    releaseDate: "15 de marzo de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["UFC 2 1"],
      ImageData["UFC 2 2"],
      ImageData["UFC 2 3"],
      ImageData["UFC 2 4"],
      ImageData["UFC 2 5"]
    ],
    portadaUrl: ImageData["UFC 2 Portada"]
  },
  {
    id: 31,
    image: ImageData["WWE 2K17 cover"],
    title: "WWE 2K17",
    trailer: "https://www.youtube.com/results?search_query=WWE%202K17%20trailer",
    trailerId: "da41-R_4Azs",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 8, PS4: 45, PS5: 45 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Deportes, Simulación",
    pegiRating: "PEGI 16",
    developer: "Yuke's, Visual Concepts",
    publisher: "2K Sports",
    descripcionContenido: "¡Bienvenido a Suplex City! WWE 2K17 llega como el campeón reinante de los videojuegos de lucha. Con gráficos impresionantes, jugabilidad ultrarrealista y un roster masivo de Superestrellas y Leyendas de la WWE y NXT, vive la emoción del ring.",
    releaseDate: "11 de octubre de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 3,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 3,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["WWE 2K17 1"],
      ImageData["WWE 2K17 2"],
      ImageData["WWE 2K17 3"],
      ImageData["WWE 2K17 4"],
      ImageData["WWE 2K17 5"]
    ],
    portadaUrl: ImageData["WWE 2K17 Portada"]
  },
  {
    id: 32,
    image: ImageData["WWE 2K22 cover"],
    title: "WWE 2K22",
    trailer: "https://www.youtube.com/results?search_query=WWE%202K22%20trailer",
    trailerId: "NYzxYzM3Rj8",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 50, PS5: 55 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Deportes, Simulación, Arcades",
    pegiRating: "PEGI 16",
    developer: "Visual Concepts",
    publisher: "2K Sports",
    descripcionContenido: "Con un motor de juego rediseñado y nuevos controles, WWE 2K22 \"Golpea Diferente\". Siente el poder de las Superestrellas, revive momentos clave de la carrera de Rey Mysterio en el 2K Showcase y construye tu propia facción en el nuevo modo Mi FACCIÓN.",
    releaseDate: "8 de marzo de 2022",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["WWE 2K22 1"],
      ImageData["WWE 2K22 2"],
      ImageData["WWE 2K22 3"],
      ImageData["WWE 2K22 4"],
      ImageData["WWE 2K22 5"]
    ],
    portadaUrl: ImageData["WWE 2K22 Portada"]
  },
  {
    id: 33,
    image: ImageData["EA Sports FC 24 cover"],
    title: "EA Sports FC 24",
    trailer: "https://www.youtube.com/results?search_query=EA%20Sports%20FC%2024%20trailer",
    trailerId: "-vL01jbgENE",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 49.9, PS5: 51.1 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación, Cooperativo",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver, EA Romania",
    publisher: "EA Sports",
    descripcionContenido: "EA SPORTS FC 24 marca el comienzo de una nueva era. Con más de 19,000 futbolistas, 700 equipos y 30 ligas, la autenticidad es inigualable. HyperMotionV, PlayStyles optimizados por Opta y un motor Frostbite revolucionado ofrecen la experiencia más realista.",
    releaseDate: "29 de septiembre de 2023",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["EA Sports FC 24 1"],
      ImageData["EA Sports FC 24 2"],
      ImageData["EA Sports FC 24 3"],
      ImageData["EA Sports FC 24 4"],
      ImageData["EA Sports FC 24 5"]
    ],
    portadaUrl: ImageData["EA Sports FC 24 Portada"]
  },
  {
    id: 34,
    image: ImageData["Bloodborne cover"],
    title: "Bloodborne",
    trailer: "https://www.youtube.com/results?search_query=Bloodborne%20trailer",
    trailerId: "G203e1HhixY",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 36, PS5: 36 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Todos los DLCs",
    ListadaDlcPs5: "Todos los DLCs",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "RPG",
    pegiRating: "PEGI 16",
    developer: "FromSoftware",
    publisher: "Sony Computer Entertainment",
    descripcionContenido: "Sumérgete en el espeluznante mundo gótico de Yharnam, una ciudad asolada por una extraña enfermedad. Como cazador, te embarcarás en una búsqueda para desentrañar los oscuros secretos de la ciudad y enfrentarte a criaturas horripilantes. Bloodborne es un desafiante RPG de acción conocido por su combate exigente, su atmósfera opresiva y su intrincada narrativa lovecraftiana, donde cada esquina esconde un peligro y cada victoria se siente ganada con sudor y sangre.",
    releaseDate: "24 de marzo de 2015",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Bloodborne 1"],
      ImageData["Bloodborne 2"],
      ImageData["Bloodborne 3"],
      ImageData["Bloodborne 4"],
      ImageData["Bloodborne 5"]
    ],
    portadaUrl: ImageData["Bloodborne Portada"]
  },
  {
    id: 35,
    image: ImageData["Borderlands 3 cover"],
    title: "Borderlands 3",
    trailer: "https://www.youtube.com/results?search_query=Borderlands%203%20trailer",
    trailerId: "gjLQ2Uj4OPw",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 63, PS5: 52.7 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    regalo: "si",
    excluirDeRegalos: "si",
    cantidadRegalos: "2",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    JuegosdeRegaloPs4List: "103, 82, 109",
    JuegosdeRegaloPs5List: "103, 82, 109",
    genre: "Shooter",
    pegiRating: "PEGI 18",
    developer: "Gearbox Software",
    publisher: "2K Games",
    descripcionContenido: "Prepárate para el caos intergaláctico en este looter-shooter cooperativo. Únete a uno de los cuatro Buscacámaras, cada uno con habilidades y árboles de destrezas únicos, y embárcate en una misión para detener a los gemelos Calypso, líderes de una secta despiadada que buscan apoderarse del poder de las Cámaras. Con miles de millones de armas disponibles y nuevos mundos para explorar más allá de Pandora, Borderlands 3 ofrece una aventura llena de humor, acción frenética y botín ilimitado.",
    releaseDate: "13 de septiembre de 2019",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Borderlands 3 1"],
      ImageData["Borderlands 3 2"],
      ImageData["Borderlands 3 3"],
      ImageData["Borderlands 3 4"],
      ImageData["Borderlands 3 5"]
    ],
    portadaUrl: ImageData["Borderlands 3 Portada"]
  },
  {
    id: 36,
    image: ImageData["Burnout Paradise Remastered cover"],
    title: "Burnout Paradise Remastered",
    trailer: "https://www.youtube.com/results?search_query=Burnout%20Paradise%20Remastered%20trailer",
    trailerId: "BS6U6iU3jPk",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 8, PS5: 8 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "79",
    JuegosdeRegaloPs5: "79",
    genre: "Carreras",
    pegiRating: "PEGI 7",
    developer: "Criterion Games",
    publisher: "Electronic Arts",
    descripcionContenido: "Experimenta la máxima adrenalina en un mundo abierto diseñado para la destrucción. Burnout Paradise Remastered te permite recorrer las calles de Paradise City, participar en carreras de alta velocidad, realizar acrobacias espectaculares y chocar contra tus rivales en gloriosas colisiones. Esta versión remasterizada incluye todo el contenido descargable original y mejoras técnicas para ofrecer gráficos impresionantes y una jugabilidad fluida.",
    releaseDate: "16 de marzo de 2018",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Burnout Paradise Remastered 1"],
      ImageData["Burnout Paradise Remastered 2"],
      ImageData["Burnout Paradise Remastered 3"],
      ImageData["Burnout Paradise Remastered 4"],
      ImageData["Burnout Paradise Remastered 5"]
    ],
    portadaUrl: ImageData["Burnout Paradise Remastered Portada"]
  },
  {
    id: 37,
    image: ImageData["Call of Duty Black Ops 3 cover"],
    title: "Call of Duty: Black Ops 3",
    trailer: "https://www.youtube.com/results?search_query=Call%20of%20Duty%3A%20Black%20Ops%203%20trailer",
    trailerId: "qAUYNIDEJ6o",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 65, PS5: 65 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter",
    pegiRating: "PEGI 18",
    developer: "Treyarch",
    publisher: "Activision",
    descripcionContenido: "Adéntrate en un futuro oscuro y retorcido en este shooter en primera persona. En 2065, la biotecnología ha dado lugar a una nueva generación de soldados de élite, los Black Ops, que están siempre conectados. La campaña te sumerge en un viaje psicológico con giros inesperados, mientras que el multijugador ofrece una experiencia completa y adictiva. Además, el aclamado modo Zombies regresa con su propia progresión basada en XP, añadiendo profundidad y rejugabilidad.",
    releaseDate: "6 de noviembre de 2015",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Call of Duty Black Ops 3 1"],
      ImageData["Call of Duty Black Ops 3 2"],
      ImageData["Call of Duty Black Ops 3 3"],
      ImageData["Call of Duty Black Ops 3 4"],
      ImageData["Call of Duty Black Ops 3 5"]
    ],
    portadaUrl: ImageData["Call of Duty Black Ops 3 Portada"]
  },
  {
    id: 38,
    image: ImageData["Call of Duty Infinite Warfare cover"],
    title: "Call of Duty: Infinite Warfare",
    trailer: "https://www.youtube.com/results?search_query=Call%20of%20Duty%3A%20Infinite%20Warfare%20trailer",
    trailerId: "ENkfuzeBdRE",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 70, PS5: 70 },
    price: "$10",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter",
    pegiRating: "PEGI 18",
    developer: "Infinity Ward",
    publisher: "Activision",
    descripcionContenido: "Lucha por la supervivencia de la humanidad en una guerra que se extiende por todo el sistema solar. En esta entrega, la campaña sigue al Capitán Nick Reyes, quien debe liderar a su equipo en combates tanto en la Tierra como en el espacio, incluyendo escenarios de gravedad cero. El juego combina la acción característica de Call of Duty con una narrativa de ciencia ficción militar y ofrece modos de juego innovadores, incluyendo un multijugador futurista y un modo Zombies con elementos clásicos y nuevas características.",
    releaseDate: "4 de noviembre de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 10,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 6,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 12,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 6,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Call of Duty Infinite Warfare 1"],
      ImageData["Call of Duty Infinite Warfare 2"],
      ImageData["Call of Duty Infinite Warfare 3"],
      ImageData["Call of Duty Infinite Warfare 4"],
      ImageData["Call of Duty Infinite Warfare 5"]
    ],
    portadaUrl: ImageData["Call of Duty Infinite Warfare Portada"]
  },
  {
    id: 39,
    image: ImageData["Call of Duty Vanguard cover"],
    title: "Call of Duty: Vanguard",
    trailer: "https://www.youtube.com/results?search_query=Call%20of%20Duty%3A%20Vanguard%20trailer",
    trailerId: "OQ1CwPhE8KQ",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 93, PS5: 90 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter",
    pegiRating: "PEGI 18",
    developer: "Sledgehammer Games",
    publisher: "Activision",
    descripcionContenido: "Lucha por la supervivencia de la humanidad en una guerra que se extiende por todo el sistema solar. En esta entrega, la campaña sigue al Capitán Nick Reyes, quien debe liderar a su equipo en combates tanto en la Tierra como en el espacio, incluyendo escenarios de gravedad cero. El juego combina la acción característica de Call of Duty con una narrativa de ciencia ficción militar y ofrece modos de juego innovadores, incluyendo un multijugador futurista y un modo Zombies con elementos clásicos y nuevas características.",
    releaseDate: "5 de noviembre de 2021",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Call of Duty Vanguard 1"],
      ImageData["Call of Duty Vanguard 2"],
      ImageData["Call of Duty Vanguard 3"],
      ImageData["Call of Duty Vanguard 4"],
      ImageData["Call of Duty Vanguard 5"]
    ],
    portadaUrl: ImageData["Call of Duty Vanguard Portada"]
  },
  {
    id: 40,
    image: ImageData["Cars 3 Driven to Win cover"],
    title: "Cars 3: Driven to Win",
    trailer: "https://www.youtube.com/results?search_query=Cars%203%3A%20Driven%20to%20Win%20trailer",
    trailerId: "oSmEYtaORaA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 7, PS5: 7 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Carreras",
    pegiRating: "PEGI 3",
    developer: "Avalanche Software",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Basado en la película de Disney-Pixar Cars 3, este juego de carreras te invita a poner a prueba tus habilidades al volante. Practica y mejora tus técnicas de manejo como el derrape y el turbo en seis emocionantes modos de juego. Desafía a amigos y familiares en carreras de combate para demostrar quién es el campeón definitivo, avanzando en tu carrera para convertirte en un corredor digno del Salón de la Fama.",
    releaseDate: "13 de junio de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 11,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 5,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 12,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 5,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos:[
      ImageData["Cars 3 Driven to Win 1"],
      ImageData["Cars 3 Driven to Win 2"],
      ImageData["Cars 3 Driven to Win 3"],
      ImageData["Cars 3 Driven to Win 4"],
      ImageData["Cars 3 Driven to Win 5"]
    ],
    portadaUrl: ImageData["Cars 3 Driven to Win Portada"]
  },
  {
    id: 41,
    image: ImageData["Crash Bandicoot 4 It's About Time cover"],
    title: "Crash Bandicoot 4: It's About Time",
    trailer: "https://www.youtube.com/results?search_query=Crash%20Bandicoot%204%3A%20It's%20About%20Time%20trailer",
    trailerId: "375dqL15O9E",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 45.3, PS5: 20 },
    price: "$12",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Plataformas",
    pegiRating: "PEGI 7",
    developer: "Toys for Bob",
    publisher: "Activision",
    descripcionContenido: "Únete a Crash y Coco en una nueva aventura interdimensional para salvar el multiverso. Cuando Neo Cortex y N. Tropy escapan de prisión y lanzan un asalto en múltiples universos, nuestros héroes deben reunir las cuatro Máscaras Cuánticas, guardianas del tiempo y el espacio. Estas máscaras otorgan a Crash y Coco poderes para alterar las reglas de la realidad, permitiéndoles superar obstáculos de formas nuevas y emocionantes.",
    releaseDate: "2 de octubre de 2020",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 12,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 9,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 13,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 9,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Crash Bandicoot 4 It's About Time 1"],
      ImageData["Crash Bandicoot 4 It's About Time 2"],
      ImageData["Crash Bandicoot 4 It's About Time 3"],
      ImageData["Crash Bandicoot 4 It's About Time 4"],
      ImageData["Crash Bandicoot 4 It's About Time 5"]
    ],
    portadaUrl: ImageData["Crash Bandicoot 4 It's About Time Portada"]
  },
  {
    id: 42,
    image: ImageData["Crash Bandicoot N. Sane Trilogy cover"],
    title: "Crash Bandicoot N. Sane Trilogy",
    trailer: "https://www.youtube.com/results?search_query=Crash%20Bandicoot%20N.%20Sane%20Trilogy%20trailer",
    trailerId: "4fbO2-egZ3U",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 24, PS5: 24 },
    price: "$5",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Plataformas",
    pegiRating: "PEGI 7",
    developer: "Vicarious Visions",
    publisher: "Activision",
    descripcionContenido: "Revive las icónicas aventuras de Crash Bandicoot en esta colección remasterizada. Juega a los tres títulos originales: Crash Bandicoot, Crash Bandicoot 2: Cortex Strikes Back y Crash Bandicoot 3: Warped. Controla a Crash o, por primera vez, a su hermana Coco, mientras saltas, giras y conduces a través de niveles locos para frustrar los malvados planes del Dr. Neo Cortex. Disfruta de gráficos y audio actualizados que traen de vuelta la nostalgia de estos clásicos de PlayStation.",
    releaseDate: "30 de junio de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Crash Bandicoot N. Sane Trilogy 1"],
      ImageData["Crash Bandicoot N. Sane Trilogy 2"],
      ImageData["Crash Bandicoot N. Sane Trilogy 3"],
      ImageData["Crash Bandicoot N. Sane Trilogy 4"],
      ImageData["Crash Bandicoot N. Sane Trilogy 5"]
    ],
    portadaUrl: ImageData["Crash Bandicoot N. Sane Trilogy Portada"]
  },
  {
    id: 43,
    image: ImageData["Crash Team Racing Nitro-Fueled cover"],
    title: "Crash Team Racing Nitro-Fueled",
    trailer: "https://www.youtube.com/results?search_query=Crash%20Team%20Racing%20Nitro-Fueled%20trailer",
    trailerId: "dr2BCMRk_xc",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 21.1, PS5: 21.1 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Carreras",
    pegiRating: "PEGI 3",
    developer: "Beenox",
    publisher: "Activision",
    descripcionContenido: "Experimenta la emoción de las carreras de karts con Crash Team Racing Nitro-Fueled, una fantástica remasterización del clásico de 1999. Desarrollado por Beenox, este juego combina la nostalgia del original con gráficos renovados, mecánicas de juego mejoradas y contenido adicional, incluyendo nuevas pistas y personajes. Elige entre una amplia gama de personajes del universo de Crash, compite en carreras llenas de potenciadores y descubre rutas secretas en pistas desafiantes, ya sea en el Modo Aventura para un jugador o en el multijugador local y en línea.",
    releaseDate: "21 de junio de 2019",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 7, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'undefined', discount: 'no' },
      },
      PS5: {
        Principal: { price: 7, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'undefined', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Crash Team Racing Nitro-Fueled 1"],
      ImageData["Crash Team Racing Nitro-Fueled 2"],
      ImageData["Crash Team Racing Nitro-Fueled 3"],
      ImageData["Crash Team Racing Nitro-Fueled 4"],
      ImageData["Crash Team Racing Nitro-Fueled 5"]
    ],
    portadaUrl: ImageData["Crash Team Racing Nitro-Fueled Portada"]
  },
  {
    id: 44,
    image: ImageData["DmC Devil May Cry cover"],
    title: "DmC: Devil May Cry",
    trailer: "https://www.youtube.com/results?search_query=DmC%3A%20Devil%20May%20Cry%20trailer",
    trailerId: "OgfXeUldLt4",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 18, PS5: 18 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción",
    pegiRating: "PEGI 16",
    developer: "Ninja Theory",
    publisher: "Capcom",
    descripcionContenido: "En DmC: Devil May Cry, asume el papel de Dante, un joven con poderes sobrenaturais que se encuentra bajo el asedio de Limbo City, una ciudad aparentemente sensible y habitada por demonios. A medida que Dante recupera sus recuerdos, debe enfrentarse a los demonios que controlan el Limbo, incluyendo al rey demonio Mundus, quien destruyó y separó a su familia. El juego se centra en el combate rápido y la acción intensa, mientras Dante lucha contra las fuerzas demoníacas y descubre la verdad sobre su pasado.",
    releaseDate: "15 de enero de 2013",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["DmC Devil May Cry 1"],
      ImageData["DmC Devil May Cry 2"],
      ImageData["DmC Devil May Cry 3"],
      ImageData["DmC Devil May Cry 4"],
      ImageData["DmC Devil May Cry 5"]
    ],
    portadaUrl: ImageData["DmC Devil May Cry Portada"]
  },
  {
    id: 45,
    image: ImageData["DOOM cover"],
    title: "DOOM",
    trailer: "https://www.youtube.com/results?search_query=DOOM%20trailer",
    trailerId: "SgSrpnW0EmU",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 78, PS5: 78 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "57",
    JuegosdeRegaloPs5: "57",
    genre: "Shooter",
    pegiRating: "PEGI 18",
    developer: "id Software",
    publisher: "Bethesda Softworks",
    descripcionContenido: "Prepárate para una experiencia de disparos en primera persona brutal y desafiante. En DOOM, te conviertes en un marine espacial anónimo que debe luchar contra hordas demoníacas desatadas por la Union Aerospace Corporation en una instalación colonizada en Marte. El juego se destaca por su acción implacable, su combate visceral y su enfoque en la eliminación de demonios con un arsenal de armas devastadoras, mientras exploras un entorno invadido por las fuerzas del infierno.",
    releaseDate: "13 de mayo de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["DOOM 1"],
      ImageData["DOOM 2"],
      ImageData["DOOM 3"],
      ImageData["DOOM 4"],
      ImageData["DOOM 5"]
    ],
    portadaUrl: ImageData["DOOM Portada"]
  },
  {
    id: 46,
    image: ImageData["Sniper Elitee 5 cover"],
    title: "Sniper Elite 5",
    trailer: "https://www.youtube.com/results?search_query=Sniper%20Elite%205%20trailer",
    trailerId: "BIi97G6JqVo",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 59.5, PS5: 91.5 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    LenguajePs3: "",
    LenguajePs4: "",
    LenguajePs5: "",
    
    ListadaDlcPs4: "Crosse DLC, Season Pass",
    ListadaDlcPs5: "Crosse DLC, Season Pass",
    JuegosdeRegaloPs4List:"80, 81, 82, 83, 35",
    JuegosdeRegaloPs5List:"80, 81, 82, 83, 35",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter, Sigilo",
    pegiRating: "PEGI 16",
    developer: "Rebellion Developments",
    publisher: "Rebellion Developments",
    descripcionContenido: "Sniper Elite 5 es la última entrega de la aclamada serie de disparos tácticos. Ponte en la piel del francotirador de élite Karl Fairburne y lucha para descubrir y desmantelar el proyecto secreto nazi Kraken en la Francia de 1944. Experimenta una balística de francotirador inigualable, un combate táctico inmersivo y las icónicas cámaras de muerte X-Ray. Con un sistema de personalización de armas profundo y opciones de juego cooperativo y PvP, Sniper Elite 5 ofrece una experiencia de sigilo y disparos sin igual.",
    releaseDate: "26 de mayo de 2022",
    editions: {
        Ocultar: "si",
        PlayStation: {},
        PS4: {
            Ocultar: "si"
        },
        PS5: {
            Ocultar: "si"
        }
    },
    licensePrices: {
        PlayStation: {},
        PS3: {},
        PS4: {
            Principal: {
                price: 0,
                description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
                discount: "no"
              },
              Secundaria: {
                  price: 0,
                  description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
                  discount: "no"
              }
        },
        PS5: {
            Principal: {
                price: 0,
                description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
                discount: "no"
            },
            Secundaria: {
                price: 0,
                description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
                discount: "no"
            }
        }
    },
    "fotos": [
      ImageData["Sniper Elitee 5 1"],
      ImageData["Sniper Elitee 5 2"],
      ImageData["Sniper Elitee 5 3"],
      ImageData["Sniper Elitee 5 4"],
      ImageData["Sniper Elitee 5 5"]
    ],
    portadaUrl: ImageData["Sniper Elitee 5 Portada"]
  },
  {
    id: 47,
    image: ImageData["Dying Light cover"],
    title: "Dying Light",
    trailer: "https://www.youtube.com/results?search_query=Dying%20Light%20trailer",
    trailerId: "CWX6DbAMTR4",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 25, PS5: 25 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Supervivencia, Horror, Mundo Abierto, RPG",
    pegiRating: "PEGI 18",
    developer: "Techland",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Dying Light es un juego de supervivencia y horror en primera persona ambientado en un vasto mundo abierto postapocalíptico invadido por zombis. Durante el día, los jugadores exploran un entorno urbano expansivo en busca de suministros y fabricando armas para defenderse de la creciente población infectada. Por la noche, el cazador se convierte en la presa, ya que los infectados se vuelven más agresivos y peligrosos, y otros depredadores nocturnos aparecen. Los jugadores deben usar sus habilidades de parkour para sobrevivir mientras completan misiones y luchan por su vida.",
    releaseDate: "27 de enero de 2015",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Dying Light 1"],
      ImageData["Dying Light 2"],
      ImageData["Dying Light 3"],
      ImageData["Dying Light 4"],
      ImageData["Dying Light 5"]
    ],
    portadaUrl: ImageData["Dying Light Portada"]
  },
  {
    id: 48,
    image: ImageData["EA Sports FC 25 cover"],
    title: "EA Sports FC 25",
    trailer: "https://www.youtube.com/results?search_query=EA%20Sports%20FC%2025%20trailer",
    trailerId: "pBM2xyco_Kg",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 46.3, PS5: 52 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver, EA Romania",
    publisher: "EA Sports",
    descripcionContenido: "EA Sports FC 25 es la nueva entrega de la aclamada saga de simulación de fútbol. Con una autenticidad inigualable, el juego cuenta con más de 19,000 jugadores con licencia, 700 equipos y 30 ligas, incluidas competiciones exclusivas como la UEFA Champions League. Esta edición introduce mejoras significativas en la jugabilidad con la tecnología HyperMotionV y un motor Frostbite mejorado, ofreciendo una experiencia de partido más realista. Los jugadores pueden disfrutar de modos de juego como Carrera de Jugador y Mánager, y construir su equipo de ensueño en Ultimate Team.",
    releaseDate: "27 de septiembre de 2024",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["EA Sports FC 25 1"],
      ImageData["EA Sports FC 25 2"],
      ImageData["EA Sports FC 25 3"],
      ImageData["EA Sports FC 25 4"],
      ImageData["EA Sports FC 25 5"]
    ],
    portadaUrl: ImageData["EA Sports FC 25 Portada"]
  },
  {
    id: 49,
    image: ImageData["The Evil Within cover"],
    title: "The Evil Within",
    trailer: "https://www.youtube.com/results?search_query=The%20Evil%20Within%20trailer",
    trailerId: "H2qITQHud2I",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 7, PS4: 40, PS5: 40 },
    price: "$4",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Todos los DLCs",
    ListadaDlcPs5: "Todos los DLCs",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Acción",
    pegiRating: "PEGI 18",
    developer: "Tango Gameworks",
    publisher: "Bethesda Softworks",
    descripcionContenido: "The Evil Within, dirigido por Shinji Mikami, el creador de la serie Resident Evil, es una experiencia de survival horror puro. El detective Sebastián Castellanos es testigo de una masacre espeluznante y, al investigar, se encuentra atrapado en un mundo terrorífico lleno de criaturas aterradoras y trampas mortales. Con recursos limitados, Sebastián debe luchar por su supervivencia mientras desentraña una trama misteriosa y se enfrenta a un mal abrumador. El juego combina una atmósfera tensa, una jugabilidad desafiante y una narrativa perturbadora.",
    releaseDate: "14 de octubre de 2014",
    editions: {
      Ocultar: "no",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {
        Ocultar: "si",
        Estándar: { price: 13, description: 'Incluye el juego base para PS3.', discount: 'yes' },
      },
      PS5: {
        Ocultar: "si",
        Estándar: { price: 14, description: 'Incluye el juego base para PS3.', discount: 'yes' },
      }

    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["The Evil Within 1"],
      ImageData["The Evil Within 2"],
      ImageData["The Evil Within 3"],
      ImageData["The Evil Within 4"],
      ImageData["The Evil Within 5"]
    ],
    portadaUrl: ImageData["The Evil Within Portada"]
  },
  {
    id: 50,
    image: ImageData["The Evil Within 2 cover"],
    title: "The Evil Within 2",
    trailer: "https://www.youtube.com/results?search_query=The%20Evil%20Within%202%20trailer",
    trailerId: "f7JbFBq4NAo",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 33, PS5: 33 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    regalo: "si",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Acción",
    pegiRating: "PEGI 18",
    developer: "Tango Gameworks",
    publisher: "Bethesda Softworks",
    descripcionContenido: "En The Evil Within 2, el detective Sebastián Castellanos lo ha perdido todo, incluida su hija Lily. Para salvarla, se ve obligado a colaborar con Mobius, la organización que destruyó su vida anterior. Sebastián debe descender a Union, un mundo de pesadilla creado por la mente de su hija. En este retorcido universo, se enfrentará a amenazas horribles y deberá elegir entre enfrentarlas de frente con armas o escabullirse entre las sombras para sobrevivir. Es una carrera contra el tiempo y una oportunidad de redención en un infierno psicológico.",
    releaseDate: "13 de octubre de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["The Evil Within 2 1"],
      ImageData["The Evil Within 2 2"],
      ImageData["The Evil Within 2 3"],
      ImageData["The Evil Within 2 4"],
      ImageData["The Evil Within 2 5"]
    ],
    portadaUrl: ImageData["The Evil Within 2 Portada"]
  },
  {
    id: 51,
    image: ImageData["The Forest cover"],
    title: "The Forest",
    trailer: "https://www.youtube.com/results?search_query=The%20Forest%20trailer",
    trailerId: "7mwn5U2PNvk",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 5, PS5: 5 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Supervivencia, Horror, Mundo Abierto, Indies",
    pegiRating: "PEGI 18",
    developer: "Endnight Games",
    publisher: "Endnight Games",
    descripcionContenido: "The Forest es un juego de terror y supervivencia en primera persona que te sumerge en un mundo aterrador. Como único superviviente de un accidente aéreo, te encuentras en un misterioso bosque luchando por sobrevivir contra una sociedad de mutantes caníbales. Construye, explora y sobrevive en este simulador de terror. Puedes talar árboles para construir un campamento, encender un fuego para calentarte, y buscar comida para no morir de hambre. Defiéndete de una horda de enemigos genéticamente mutados que tienen creencias, familias y una moral que los hace parecer casi humanos.",
    releaseDate: "30 de abril de 2018",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["The Forest 1"],
      ImageData["The Forest 2"],
      ImageData["The Forest 3"],
      ImageData["The Forest 4"],
      ImageData["The Forest 5"]
    ],
    portadaUrl: ImageData["The Forest Portada"]
  },
  {
    id: 52,
    image: ImageData["Goat Simulator cover"],
    title: "Goat Simulator",
    trailer: "https://www.youtube.com/results?search_query=Goat%20Simulator%20trailer",
    trailerId: "dvWGLcdI8o8",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 2, PS5: 2 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Simulación, Indies, Acción",
    pegiRating: "PEGI 12",
    developer: "Coffee Stain Studios",
    publisher: "Coffee Stain Publishing",
    descripcionContenido: "Goat Simulator es un juego de acción y simulación en tercera persona que te permite experimentar el caos como una cabra. El objetivo principal es causar la mayor destrucción posible en un mundo abierto suburbano. Rompe cosas con estilo, como hacer una voltereta hacia atrás mientras golpeas un cubo a través de una ventana para ganar puntos. Con una física deliberadamente rota y un sinfín de fallos divertidos, este juego no pretende ser realista, sino una experiencia de sandbox hilarante. Sé una cabra, explora el mundo y desata el pandemonio.",
    releaseDate: "01 de abril de 2014",
    editions: {
      Ocultar: "no",
      PlayStation: {},
      PS4: {
        Ocultar: "si",
        Estandar: 6,
        Premium: 9.3
      },
      PS5: {
        Ocultar: "si",
        Estandar: 6.5,
        Premium: 9.5
      }
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'undefined', discount: 'no' },
      },
      PS5: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'undefined', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Goat Simulator 1"],
      ImageData["Goat Simulator 2"],
      ImageData["Goat Simulator 3"],
      ImageData["Goat Simulator 4"],
      ImageData["Goat Simulator 5"]
    ],
    portadaUrl: ImageData["Goat Simulator Portada"]
  },
  {
    id: 53,
    image: ImageData["Gran Turismo Sport cover"],
    title: "Gran Turismo Sport",
    trailer: "https://www.youtube.com/results?search_query=Gran%20Turismo%20Sport%20trailer",
    trailerId: "UW_VWFVTMFQ",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 105, PS5: 105 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Carreras, Simulación, Deportes, Realidad Virtual",
    pegiRating: "PEGI 3",
    developer: "Polyphony Digital",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Gran Turismo Sport es un simulador de carreras que redefine el género con un enfoque en las competiciones online y los eSports, sancionados por la FIA. El juego ofrece una experiencia de conducción increíblemente realista, con un manejo preciso y gráficos fotorrealistas. Presenta una cuidada selección de más de 150 coches, desde prototipos de Vision Gran Turismo hasta vehículos de competición y de calle, todos recreados con un detalle excepcional. Compite en múltiples modos, incluyendo el modo Sport para campeonatos en línea, el modo Arcade para carreras rápidas y una escuela de conducción para perfeccionar tus habilidades.",
    releaseDate: "17 de octubre de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Gran Turismo Sport 1"],
      ImageData["Gran Turismo Sport 2"],
      ImageData["Gran Turismo Sport 3"],
      ImageData["Gran Turismo Sport 4"],
      ImageData["Gran Turismo Sport 5"]
    ],
    portadaUrl: ImageData["Gran Turismo Sport Portada"]
  },
  {
    id: 54,
    image: ImageData["Grand Theft Auto V cover"],
    title: "Grand Theft Auto V",
    trailer: "https://www.youtube.com/results?search_query=Grand%20Theft%20Auto%20V%20trailer",
    trailerId: "hvoD7ehZPcM",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 19, PS4: 86.7, PS5: 92 },
    price: "$11",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo Abierto",
    pegiRating: "PEGI 18",
    developer: "Rockstar North",
    publisher: "Rockstar Games",
    descripcionContenido: "Grand Theft Auto V es un aclamado juego de acción y aventura en un mundo abierto ambientado en la ficticia ciudad de Los Santos. Los jugadores pueden alternar entre tres protagonistas con historias interconectadas: Michael, un ladrón de bancos retirado; Franklin, un estafador callejero; y Trevor, un psicópata violento. Juntos, se embarcan en una serie de atrevidos atracos mientras navegan por un mundo lleno de crimen, corrupción y sátira social. Además de la extensa campaña para un jugador, el juego incluye Grand Theft Auto Online, un dinámico universo multijugador en constante evolución.",
    releaseDate: "17 de septiembre de 2013",
    editions: {
      Ocultar: "no",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {
        Ocultar: "si",
        Estandar: 18,
        Premium: 10
      }
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 11,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 6,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 11,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 6,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Grand Theft Auto V 1"],
      ImageData["Grand Theft Auto V 2"],
      ImageData["Grand Theft Auto V 3"],
      ImageData["Grand Theft Auto V 4"],
      ImageData["Grand Theft Auto V 5"]
    ],
    portadaUrl: ImageData["Grand Theft Auto V Portada"]
  },
  {
    id: 55,
    image: ImageData["inFAMOUS Second Son cover"],
    title: "inFAMOUS Second Son",
    trailer: "https://www.youtube.com/results?search_query=inFAMOUS%20Second%20Son%20trailer",
    trailerId: "MlNfJvFnzc8",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 25, PS5: 25 },
    price: "$5",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo Abierto",
    pegiRating: "PEGI 16",
    developer: "Sucker Punch Productions",
    publisher: "Sony Computer Entertainment",
    descripcionContenido: "InFAMOUS Second Son es un juego de acción y aventura ambientado en una Seattle ficticia. Los jugadores controlan a Delsin Rowe, un joven grafitero que inesperadamente adquiere superpoderes y se convierte en el objetivo del Departamento de Protección Unificada (D.U.P.). Delsin puede absorber los poderes de otros conductores (superhumanos), lo que le permite desatar habilidades espectaculares de humo, neón y más. El juego presenta un sistema de moralidad en el que las decisiones del jugador determinan si Delsin se convierte en un héroe o en un villano, afectando la historia y la reacción de la ciudad.",
    releaseDate: "21 de marzo de 2014",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["inFAMOUS Second Son 1"],
      ImageData["inFAMOUS Second Son 2"],
      ImageData["inFAMOUS Second Son 3"],
      ImageData["inFAMOUS Second Son 4"],
      ImageData["inFAMOUS Second Son 5"]
    ],
    portadaUrl: ImageData["inFAMOUS Second Son Portada"]
  },
  {
    id: 56,
    image: ImageData["Injustice Gods Among Us cover"],
    title: "Injustice: Gods Among Us",
    trailer: "https://www.youtube.com/results?search_query=Injustice%3A%20Gods%20Among%20Us%20trailer",
    trailerId: "l27-3NJqpiA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 22, PS5: 22 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Todos los DLCs",
    ListadaDlcPs5: "Todos los DLCs",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción",
    pegiRating: "PEGI 16",
    developer: "NetherRealm Studios",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Injustice: Gods Among Us desdibuja la línea entre el bien y el mal en una épica batalla de superhéroes y villanos del universo de DC Comics. En un universo alternativo, Superman se ha convertido en un tirano tras una tragedia personal, y Batman lidera una insurgencia para detenerlo. Este juego de lucha presenta un combate espectacular con un amplio elenco de personajes icónicos, cada uno con movimientos y habilidades únicas. Los jugadores pueden interactuar con los entornos de los escenarios, utilizando objetos como armas o provocando transiciones destructivas. La Ultimate Edition incluye todos los personajes DLC y contenido adicional.",
    releaseDate: "16 de abril de 2013",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Injustice Gods Among Us 1"],
      ImageData["Injustice Gods Among Us 2"],
      ImageData["Injustice Gods Among Us 3"],
      ImageData["Injustice Gods Among Us 4"],
      ImageData["Injustice Gods Among Us 5"]
    ],
    portadaUrl: ImageData["Injustice Gods Among Us Portada"]
  },
  {
    id: 57,
    image: ImageData["Injustice 2 cover"],
    title: "Injustice 2",
    trailer: "https://www.youtube.com/results?search_query=Injustice%202%20trailer",
    trailerId: "oDav-JfidL0",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 35, PS5: 35 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "45",
    JuegosdeRegaloPs5: "45",
    genre: "Lucha, Acción, RPG",
    pegiRating: "PEGI 16",
    developer: "NetherRealm Studios",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Injustice 2 es la secuela del exitoso juego de lucha, que continúa la historia épica del universo de DC. Batman y sus aliados trabajan para reconstruir la sociedad mientras luchan contra los remanentes del régimen de Superman. Sin embargo, surge una nueva amenaza que pone en peligro la existencia de la Tierra. El juego introduce el sistema de equipo, que permite a los jugadores personalizar la apariencia y el estilo de lucha de sus personajes con un equipo poderoso obtenido a lo largo del juego. Con un roster masivo y un combate refinado, Injustice 2 ofrece una experiencia de lucha profunda y cinemática.",
    releaseDate: "16 de mayo de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Injustice 2 1"],
      ImageData["Injustice 2 2"],
      ImageData["Injustice 2 3"],
      ImageData["Injustice 2 4"],
      ImageData["Injustice 2 5"]
    ],
    portadaUrl: ImageData["Injustice 2 Portada"]
  },
 {
    id: 58,
    image: ImageData["Legacy of Kain 1 & 2 cover"],
    title: "Legacy of Kain 1 & 2",
    trailer: "https://www.youtube.com/results?search_query=Legacy%20of%20Kain%201%20%26%202%20trailer",
    trailerId: "LpKy31RzDBA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 10, PS5: 10 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Fantasía",
    pegiRating: "PEGI 18",
    developer: "Crystal Dynamics",
    publisher: "Square Enix",
    descripcionContenido: "Sumérgete en un reino gótico de intriga y venganza con Legacy of Kain 1 & 2. Desvela una historia profunda de vampiros y destinos entrelazados, dominando poderes sobrenaturales en un mundo oscuro y cautivador. Prepárate para una aventura que desafiará tu percepción de la justicia y el poder.",
    releaseDate: "10 de diciembre de 2024",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 12,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 7,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 14,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 7,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\\\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Legacy of Kain 1 & 2 1"],
      ImageData["Legacy of Kain 1 & 2 2"],
      ImageData["Legacy of Kain 1 & 2 3"],
      ImageData["Legacy of Kain 1 & 2 4"],
      ImageData["Legacy of Kain 1 & 2 5"]
    ],
    portadaUrl: ImageData["Legacy of Kain 1 & 2 Portada"] // Corrected line
  },
  {
    id: 59,
    image: ImageData["LIMBO cover"],
    title: "LIMBO",
    trailer: "https://www.youtube.com/results?search_query=LIMBO%20trailer",
    trailerId: "L1nF4XfnJMs",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 0.2, PS5: 0.2 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Plataformas, Indies, Aventura",
    pegiRating: "PEGI 16",
    developer: "Playdead",
    publisher: "Playdead",
    descripcionContenido: "LIMBO es un juego de plataformas y puzzles con una estética visual única en blanco y negro. Incierto sobre el destino de su hermana, un niño entra en el LIMBO. El juego presenta un mundo oscuro y peligroso, lleno de trampas mortales y criaturas hostiles. Los jugadores deben guiar al niño a través de este entorno opresivo, resolviendo puzzles basados en la física para progresar. Con un diseño de sonido minimalista y una atmósfera inquietante, LIMBO ofrece una experiencia inmersiva y memorable que desafía tanto el ingenio como los nervios del jugador.",
    releaseDate: "21 de julio de 2010",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["LIMBO 1"],
      ImageData["LIMBO 2"],
      ImageData["LIMBO 3"],
      ImageData["LIMBO 4"],
      ImageData["LIMBO 5"]
    ],
    portadaUrl: ImageData["LIMBO Portada"]
  },
  {
    id: 60,
    image: ImageData["Naruto Shippuden Ultimate Ninja Storm 4 cover"],
    title: "Naruto Shippuden: Ultimate Ninja Storm 4",
    trailer: "https://www.youtube.com/results?search_query=Naruto%20Shippuden%3A%20Ultimate%20Ninja%20Storm%204%20trailer",
    trailerId: "9Vm4m15r2Xc",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 38.8, PS5: 38.8 },
    price: "$5",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción, Aventura",
    pegiRating: "PEGI 12",
    developer: "CyberConnect2",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "Naruto Shippuden: Ultimate Ninja Storm 4 es la culminación de la serie Storm, ofreciendo una experiencia de lucha anime espectacular. Revive los momentos más épicos de la Cuarta Gran Guerra Ninja con un sistema de combate renovado que permite cambiar de personaje líder en medio de la batalla. El juego cuenta con el roster de personajes más grande de la serie, batallas contra jefes masivos y gráficos que recrean fielmente el estilo del anime. Disfruta de una campaña cinemática, modos de batalla en línea y todo el contenido adicional en la edición Road to Boruto.",
    releaseDate: "04 de febrero de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Naruto Shippuden Ultimate Ninja Storm 4 1"],
      ImageData["Naruto Shippuden Ultimate Ninja Storm 4 2"],
      ImageData["Naruto Shippuden Ultimate Ninja Storm 4 3"],
      ImageData["Naruto Shippuden Ultimate Ninja Storm 4 4"],
      ImageData["Naruto Shippuden Ultimate Ninja Storm 4 5"]
    ],
    portadaUrl: ImageData["Naruto Shippuden Ultimate Ninja Storm 4 Portada"]
  },
  {
    id: 61,
    image: ImageData["Need for Speed Hot Pursuit Remastered cover"],
    title: "Need for Speed: Hot Pursuit Remastered",
    trailer: "https://www.youtube.com/results?search_query=Need%20for%20Speed%3A%20Hot%20Pursuit%20Remastered%20trailer",
    trailerId: "_fuPbLWKtNE",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 30, PS5: 30 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Carreras, Arcades, Acción",
    pegiRating: "PEGI 7",
    developer: "Stellar Entertainment, Criterion Games",
    publisher: "Electronic Arts",
    descripcionContenido: "Siente la emoción de la persecución en Need for Speed Hot Pursuit Remastered. Desata una salvaje sensación de velocidad tanto como forajido como policía en los coches de alto rendimiento más potentes del mundo. Supera la presión o derriba a los infractores con el armamento táctico a tu disposición en una experiencia de carreras socialmente competitiva. Actualizado con gráficos mejorados, multijugador multiplataforma, incluido el sistema asíncrono Autolog, y todo el contenido descargable principal, esta es la edición definitiva del aclamado debut de Criterion Games.",
    releaseDate: "06 de noviembre de 2020",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Need for Speed Hot Pursuit Remastered 1"],
      ImageData["Need for Speed Hot Pursuit Remastered 2"],
      ImageData["Need for Speed Hot Pursuit Remastered 3"],
      ImageData["Need for Speed Hot Pursuit Remastered 4"],
      ImageData["Need for Speed Hot Pursuit Remastered 5"]
    ],
    portadaUrl: ImageData["Need for Speed Hot Pursuit Remastered Portada"]
  },
  {
    id: 62,
    image: ImageData["Need for Speed Rivals cover"],
    title: "Need for Speed Rivals",
    trailer: "https://www.youtube.com/results?search_query=Need%20for%20Speed%20Rivals%20trailer",
    trailerId: "79QsNYEJxLs",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 7, PS4: 16, PS5: 16 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Carreras, Arcades, Acción, Mundo Abierto",
    pegiRating: "PEGI 7",
    developer: "Ghost Games",
    publisher: "Electronic Arts",
    descripcionContenido: "Bienvenido al condado de Redview, donde la rivalidad entre policías y pilotos nunca cesa. En Need for Speed Rivals, eliges tu bando. Juega como un policía que trabaja en equipo para detener a los corredores, o como un piloto solitario en busca de gloria. Ambas partes tienen sus propios desafíos, recompensas y consecuencias. El juego introduce el sistema AllDrive, que fusiona a la perfección el juego individual y el multijugador, permitiendo que tu mundo y el de tus amigos colisionen. Personaliza tus coches con mejoras de rendimiento y tecnología de persecución para ganar ventaja sobre tus rivales.",
    releaseDate: "15 de noviembre de 2013",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Need for Speed Rivals 1"],
      ImageData["Need for Speed Rivals 2"],
      ImageData["Need for Speed Rivals 3"],
      ImageData["Need for Speed Rivals 4"],
      ImageData["Need for Speed Rivals 5"]
    ],
    portadaUrl: ImageData["Need for Speed Rivals Portada"]
  },
  {
    id: 63,
    image: ImageData["Outlast cover"],
    title: "Outlast",
    trailer: "https://www.youtube.com/results?search_query=Outlast%20trailer",
    trailerId: "uKA-IA4locM",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 5, PS5: 5 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Indies",
    pegiRating: "PEGI 18",
    developer: "Red Barrels",
    publisher: "Red Barrels",
    descripcionContenido: "Outlast es un juego de terror y supervivencia en primera persona que te pone en la piel del periodista Miles Upshur. Al investigar un misterioso asilo de montaña abandonado, descubre un terrible secreto. Sin armas para defenderse, Miles solo puede correr, esconderse o morir. Su única herramienta es una cámara de vídeo con visión nocturna, cuyas baterías se agotan rápidamente. Explora el asilo de Mount Massive y documenta los horrores que se esconden en su interior, pero ten cuidado: algunos monstruos no pueden ser combatidos, solo evitados. La supervivencia es tu única opción.",
    releaseDate: "04 de septiembre de 2013",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Outlast 1"],
      ImageData["Outlast 2"],
      ImageData["Outlast 3"],
      ImageData["Outlast 4"],
      ImageData["Outlast 5"]
    ],
    portadaUrl: ImageData["Outlast Portada"]
  },
  {
    id: 64,
    image: ImageData["Outlast 2 cover"],
    title: "Outlast 2",
    trailer: "https://www.youtube.com/results?search_query=Outlast%202%20trailer",
    trailerId: "MKrUZ36IVAY",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 20, PS5: 20 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Indies",
    pegiRating: "PEGI 18",
    developer: "Red Barrels",
    publisher: "Red Barrels",
    descripcionContenido: "Outlast 2 te presenta a Blake Langermann, un cámara que trabaja con su esposa Lynn. Ambos son periodistas de investigación dispuestos a arriesgarlo todo para descubrir historias que nadie más se atreve a tocar. Su investigación sobre el misterioso asesinato de una mujer embarazada los lleva al desierto de Arizona, a una oscuridad tan profunda que nadie podría arrojar luz sobre ella y una corrupción tan intensa que volverse loco puede ser lo único cuerdo que se pueda hacer. Armado solo con tu cámara, debes sobrevivir en un pueblo aislado y aterrador dominado por un culto demente.",
    releaseDate: "25 de abril de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Outlast 2 1"],
      ImageData["Outlast 2 2"],
      ImageData["Outlast 2 3"],
      ImageData["Outlast 2 4"],
      ImageData["Outlast 2 5"]
    ],
    portadaUrl: ImageData["Outlast 2 Portada"]
  },
  {
    id: 65,
    image: ImageData["Overwatch cover"],
    title: "Overwatch",
    trailer: "https://www.youtube.com/results?search_query=Overwatch%20trailer",
    trailerId: "Eiq3s4MfNVo",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 42, PS5: 40 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter, Acción, Cooperativo, MMO",
    pegiRating: "PEGI 12",
    developer: "Blizzard Entertainment",
    publisher: "Blizzard Entertainment",
    descripcionContenido: "Overwatch es un juego de disparos por equipos que se desarrolla en un futuro cercano, donde héroes extraordinarios luchan para proteger el mundo. Elige entre una gran variedad de héroes, cada uno con habilidades únicas y roles específicos. Compite en intensas batallas 6v6 a través de diversos modos de juego y mapas icónicos. El trabajo en equipo y la estrategia son clave para la victoria en Overwatch.",
    releaseDate: "24 de mayo de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Overwatch 1"],
      ImageData["Overwatch 2"],
      ImageData["Overwatch 3"],
      ImageData["Overwatch 4"],
      ImageData["Overwatch 5"]
    ],
    portadaUrl: ImageData["Overwatch Portada"]
  },
  {
    id: 66,
    image: ImageData["Red Dead Redemption 2 cover"],
    title: "Red Dead Redemption 2",
    trailer: "https://www.youtube.com/results?search_query=Red%20Dead%20Redemption%202%20trailer",
    trailerId: "eaW0tYpxyp0",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 118, PS5: 118 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo Abierto",
    pegiRating: "PEGI 18",
    developer: "Rockstar Games",
    publisher: "Rockstar Games",
    descripcionContenido: "Red Dead Redemption 2 es una épica historia del fin de la era del Salvaje Oeste. En 1899, América está en transición. Después de un atraco fallido, el forajido Arthur Morgan y la banda de Van der Linde se ven obligados a huir. Mientras las autoridades y los cazarrecompensas los persiguen, la banda debe robar y luchar para sobrevivir en el corazón de América. El juego cuenta con un vasto y detallado mundo abierto, una narrativa profunda y la posibilidad de forjar tu propio camino a través de decisiones morales. También incluye Red Dead Online, una vibrante experiencia multijugador.",
    releaseDate: "26 de octubre de 2018",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 7,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 8,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Red Dead Redemption 2 1"],
      ImageData["Red Dead Redemption 2 2"],
      ImageData["Red Dead Redemption 2 3"],
      ImageData["Red Dead Redemption 2 4"],
      ImageData["Red Dead Redemption 2 5"]
    ],
    portadaUrl: ImageData["Red Dead Redemption 2 Portada"]
  },
  {
    id: 67,
    image: ImageData["Rise of the Tomb Raider cover"],
    title: "Rise of the Tomb Raider",
    trailer: "https://www.youtube.com/results?search_query=Rise%20of%20the%20Tomb%20Raider%20trailer",
    trailerId: "qiYiddjc6cU",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 33, PS5: 33 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura",
    pegiRating: "PEGI 18",
    developer: "Crystal Dynamics",
    publisher: "Square Enix",
    descripcionContenido: "En Rise of the Tomb Raider, Lara Croft se embarca en su primera gran expedición de saqueo de tumbas en busca del secreto de la inmortalidad. Viaja a las regiones más remotas y peligrosas de Siberia para encontrar la mítica ciudad de Kitezh. En esta aventura, Lara deberá usar su ingenio y sus habilidades de supervivencia, formar nuevas alianzas y aceptar su destino como la Tomb Raider. El juego combina combates de guerrilla, exploración de tumbas mortales y una narrativa cinematográfica mientras Lara evoluciona de superviviente a una aventurera endurecida.",
    releaseDate: "10 de noviembre de 2015",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Rise of the Tomb Raider 1"],
      ImageData["Rise of the Tomb Raider 2"],
      ImageData["Rise of the Tomb Raider 3"],
      ImageData["Rise of the Tomb Raider 4"],
      ImageData["Rise of the Tomb Raider 5"]
    ],
    portadaUrl: ImageData["Rise of the Tomb Raider Portada"]
  },
  {
    id: 68,
    image: ImageData["Shadow of the Colossus cover"],
    title: "Shadow of the Colossus",
    trailer: "https://www.youtube.com/results?search_query=Shadow%20of%20the%20Colossus%20trailer",
    trailerId: "pdZQ98mWeto",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 14, PS5: 14 },
    price: "$6",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Fantasía",
    pegiRating: "PEGI 12",
    developer: "Bluepoint Games, JAPAN Studio",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Shadow of the Colossus es una impresionante remasterización del clásico de PlayStation 2. En este juego, viajas a una tierra prohibida a lomos de tu fiel caballo, Agro, en busca de 16 colosos gigantes. Como un joven llamado Wander, tu misión es derrotar a estas majestuosas criaturas para resucitar a una chica llamada Mono. Cada coloso es un puzzle en sí mismo, y debes descubrir sus debilidades para escalarlos y asestar el golpe final. Es un viaje sobrecogedor y melancólico que explora temas de soledad, sacrificio y la ambigüedad de la moralidad.",
    releaseDate: "06 de febrero de 2018",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Shadow of the Colossus 1"],
      ImageData["Shadow of the Colossus 2"],
      ImageData["Shadow of the Colossus 3"],
      ImageData["Shadow of the Colossus 4"],
      ImageData["Shadow of the Colossus 5"]
    ],
    portadaUrl: ImageData["Shadow of the Colossus Portada"]
  },
  {
    id: 69,
    image: ImageData["Slender The Arrival cover"],
    title: "Slender: The Arrival",
    trailer: "https://www.youtube.com/results?search_query=Slender%3A%20The%20Arrival%20trailer",
    trailerId: "ziCFMjPA6O0",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 2, PS5: 2 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Horror, Supervivencia, Indies",
    pegiRating: "PEGI 12",
    developer: "Blue Isle Studios",
    publisher: "Blue Isle Studios",
    descripcionContenido: "Slender: The Arrival es la adaptación oficial del fenómeno de internet, Slender Man. El juego te sumerge en una oscura y atmosférica historia llena de terror y paranoia. Estás solo y nadie vendrá a ayudarte. Tu objetivo es sobrevivir a una de las leyendas más aterradoras de la cultura popular. Armado solo con una linterna, debes explorar entornos abandonados y reunir pistas mientras eres acechado por la enigmática figura de Slender Man. La tensión aumenta a medida que avanzas, creando una experiencia de terror psicológico que te mantendrá al borde de tu asiento.",
    releaseDate: "28 de octubre de 2013",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Slender The Arrival 1"],
      ImageData["Slender The Arrival 2"],
      ImageData["Slender The Arrival 3"],
      ImageData["Slender The Arrival 4"],
      ImageData["Slender The Arrival 5"]
    ],
    portadaUrl: ImageData["Slender The Arrival Portada"]
  },
  {
    id: 70,
    image: ImageData["Sniper Elite 3 cover"],
    title: "Sniper Elite 3",
    trailer: "https://www.youtube.com/results?search_query=Sniper%20Elite%203%20trailer",
    trailerId: "nsHcLZGQ81s",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 6, PS4: 20, PS5: 20 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter, Acción, Estrategia",
    pegiRating: "PEGI 16",
    developer: "Rebellion Developments",
    publisher: "505 Games",
    descripcionContenido: "Sniper Elite 3 te transporta al exótico y mortal terreno del norte de África durante la Segunda Guerra Mundial. Juega como el francotirador de élite Karl Fairburne, que se infiltra tras las líneas enemigas para sabotear un programa de superarmas nazi. El juego se centra en la elección del jugador, ofreciendo mapas no lineales que permiten múltiples enfoques tácticos. Utiliza el sigilo, la planificación y tus habilidades de francotirador para cazar a tus objetivos. La famosa cámara de muerte por rayos X regresa con más detalle, mostrando los efectos devastadores de cada disparo preciso.",
    releaseDate: "27 de junio de 2014",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Sniper Elite 3 1"],
      ImageData["Sniper Elite 3 2"],
      ImageData["Sniper Elite 3 3"],
      ImageData["Sniper Elite 3 4"],
      ImageData["Sniper Elite 3 5"]
    ],
    portadaUrl: ImageData["Sniper Elite 3 Portada"]
  },
  {
    id: 71,
    image: ImageData["Tekken 7 cover"],
    title: "Tekken 7",
    trailer: "https://www.youtube.com/results?search_query=Tekken%207%20trailer",
    trailerId: "kKLCwDg2JLA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 50, PS5: 50 },
    price: "$5",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción",
    pegiRating: "PEGI 16",
    developer: "Bandai Namco Studios",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "Descubre la épica conclusión del clan Mishima y desentraña las razones detrás de cada paso de su incesante lucha. Tekken 7, impulsado por Unreal Engine 4, presenta impresionantes batallas cinemáticas narrativas y duelos intensos que se pueden disfrutar con amigos y rivales por igual a través de innovadoras mecánicas de lucha. El juego ofrece un combate 3D equilibrado y accesible, con un amplio elenco de personajes, cada uno con un profundo conjunto de movimientos. Nuevas mecánicas como los Rage Arts y Power Crushes hacen que las peleas sean más espectaculares y estratégicas que nunca.",
    releaseDate: "02 de junio de 2017",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      },
      PS5: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        },
        Secundaria: {
          price: 4,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "si"
        }
      }
    },
    fotos: [
      ImageData["Tekken 7 1"],
      ImageData["Tekken 7 2"],
      ImageData["Tekken 7 3"],
      ImageData["Tekken 7 4"],
      ImageData["Tekken 7 5"]
    ],
    portadaUrl: ImageData["Tekken 7 Portada"]
  },
  {
    id: 72,
    image: ImageData["Uncharted The Nathan Drake Collection cover"],
    title: "Uncharted: The Nathan Drake Collection",
    trailer: "https://www.youtube.com/results?search_query=Uncharted%3A%20The%20Nathan%20Drake%20Collection%20trailer",
    trailerId: "-mH2SVyBMAQ",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 44, PS5: 44 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Todos los DLCs",
    ListadaDlcPs5: "Todos los DLCs",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Shooter",
    pegiRating: "PEGI 16",
    developer: "Bluepoint Games",
    publisher: "Sony Computer Entertainment",
    descripcionContenido: "Revive las legendarias aventuras de Nathan Drake en Uncharted: The Nathan Drake Collection. Esta colección incluye las campañas para un jugador de Uncharted: Drake's Fortune, Uncharted 2: Among Thieves y Uncharted 3: Drake's Deception, todas remasterizadas para PlayStation 4. Sigue a Drake en su viaje por todo el mundo, desde selvas exuberantes hasta ciudades perdidas, en busca de tesoros legendarios. Con una narrativa cinematográfica, personajes memorables y un juego que combina disparos, exploración y resolución de acertijos, esta colección es la manera perfecta de experimentar la trilogía que definió una generación.",
    releaseDate: "07 de octubre de 2015",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 4,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Uncharted The Nathan Drake Collection 1"],
      ImageData["Uncharted The Nathan Drake Collection 2"],
      ImageData["Uncharted The Nathan Drake Collection 3"],
      ImageData["Uncharted The Nathan Drake Collection 4"],
      ImageData["Uncharted The Nathan Drake Collection 5"]
    ],
    portadaUrl: ImageData["Uncharted The Nathan Drake Collection Portada"]
  },
  {
    id: 73,
    image: ImageData["The Walking Dead The Telltale Definitive Series cover"],
    title: "The Walking Dead: The Telltale Definitive Series",
    trailer: "https://www.youtube.com/results?search_query=The%20Walking%20Dead%3A%20The%20Telltale%20Definitive%20Series%20trailer",
    trailerId: "JOMScEpwaFI",
    Lenguaje: "español",
    platforms: "PS4, PS5",
    sizes: { PS4: 46, PS5: 46 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Todos los DLCs",
    ListadaDlcPs5: "Todos los DLCs",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Aventura, Horror, RPG",
    pegiRating: "PEGI 18",
    developer: "Skybound Games",
    publisher: "Skybound Games",
    descripcionContenido: "The Walking Dead: The Telltale Definitive Series contiene las 4 temporadas completas, el DLC 400 Days y The Walking Dead: Michonne, lo que supone más de 50 horas de juego en 23 episodios únicos. Vive la historia completa de la joven superviviente Clementine mientras crece de niña asustada a una superviviente capaz. Esta colección definitiva incluye mejoras gráficas, extras detrás de las cámaras y recreaciones fieles de los menús clásicos. Es la forma definitiva de experimentar el viaje de Clementine y ver cómo termina su historia en un mundo devastado por los muertos vivientes.",
    releaseDate: "10 de septiembre de 2019",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["The Walking Dead The Telltale Definitive Series 1"],
      ImageData["The Walking Dead The Telltale Definitive Series 2"],
      ImageData["The Walking Dead The Telltale Definitive Series 3"],
      ImageData["The Walking Dead The Telltale Definitive Series 4"],
      ImageData["The Walking Dead The Telltale Definitive Series 5"]
    ],
    portadaUrl: ImageData["The Walking Dead The Telltale Definitive Series Portada"]
  },
  {
    id: 74,
    image: ImageData["The Walking Dead A New Frontier cover"],
    title: "The Walking Dead: A New Frontier",
    trailer: "https://www.youtube.com/results?search_query=The%20Walking%20Dead%3A%20A%20New%20Frontier%20trailer",
    trailerId: "98KbiRYXmkQ",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 16, PS5: 16 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Aventura, Horror, Acción",
    pegiRating: "PEGI 18",
    developer: "Telltale Games",
    publisher: "Skybound Games",
    descripcionContenido: "En The Walking Dead: A New Frontier, la sociedad comienza a reconstruirse tras el apocalipsis zombi, pero a un alto costo. Juegas como Javier, un joven decidido a encontrar a su familia, cuyo destino se entrelaza con el de Clementine, ahora una adolescente endurecida por la pérdida. En esta nueva frontera, las decisiones que tomes pueden ser las últimas. La historia se centra en la confianza y el sacrificio en un mundo donde los vivos pueden ser tan peligrosos como los muertos. Experimenta una narrativa ramificada donde tus elecciones moldean la historia.",
    releaseDate: "20 de diciembre de 2016",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 5,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 6,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 3,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["The Walking Dead A New Frontier 1"],
      ImageData["The Walking Dead A New Frontier 2"],
      ImageData["The Walking Dead A New Frontier 3"],
      ImageData["The Walking Dead A New Frontier 4"],
      ImageData["The Walking Dead A New Frontier 5"]
    ],
    portadaUrl: ImageData["The Walking Dead A New Frontier Portada"]
  },
  {
    id: 75,
    image: ImageData["Wall World cover"],
    title: "Wall World",
    trailer: "https://www.youtube.com/results?search_query=Wall%20World%20trailer",
    trailerId: "ko2tnLLfA70",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 1, PS5: 1 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Estrategia, Indies, Arcades",
    pegiRating: "PEGI 7",
    developer: "Alawar",
    publisher: "Alawar",
    descripcionContenido: "Wall World es un roguelite de minería con elementos de defensa de torres. Explora minas generadas proceduralmente y descubre biomas fantásticos. A bordo de tu gigantesca rob araña, busca recursos y tecnologías para comprar mejoras valiosas. Lucha contra hordas de monstruos y defiende tu base mientras exploras el Muro. Personaliza tu equipo, mejora tus armas y descubre los secretos de este mundo vertical. Cada partida es una nueva aventura, desafiándote a cavar más profundo y sobrevivir más tiempo contra las amenazas que acechan.",
    releaseDate: "05 de abril de 2023",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 3,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 1,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 3,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 1,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Wall World 1"],
      ImageData["Wall World 2"],
      ImageData["Wall World 3"],
      ImageData["Wall World 4"],
      ImageData["Wall World 5"]
    ],
    portadaUrl: ImageData["Wall World Portada"]
  },
  {
    id: 76,
    image: ImageData["Just Dance 2023 Edition cover"],
    title: "Just Dance 2023 Edition",
    trailer: "https://www.youtube.com/results?search_query=Just%20Dance%202023%20Edition%20trailer",
    trailerId: "c4mATyW2-ZA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 22, PS5: 22 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Musical, Arcades",
    pegiRating: "PEGI 3",
    developer: "Ubisoft Paris",
    publisher: "Ubisoft",
    descripcionContenido: "¡Bienvenido a una nueva era de la danza con Just Dance 2023 Edition! Por primera vez, baila al ritmo de BTS con Dynamite y otros éxitos de las listas de popularidad. Ahora con multijugador en línea, personalización, mundos inmersivos en 3D y nuevas canciones y modos durante todo el año, podrás vivir una fiesta de baile sin fin. Crea un grupo privado, invita hasta a cinco jugadores y juega como si estuvieran todos en la misma habitación. Con una nueva interfaz de usuario, la experiencia de juego es más intuitiva y personalizada que nunca.",
    releaseDate: "22 de noviembre de 2022",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Just Dance 2023 Edition 1"],
      ImageData["Just Dance 2023 Edition 2"],
      ImageData["Just Dance 2023 Edition 3"],
      ImageData["Just Dance 2023 Edition 4"],
      ImageData["Just Dance 2023 Edition 5"]
    ],
    portadaUrl: ImageData["Just Dance 2023 Edition Portada"]
  },
  {
    id: 77,
    image: ImageData["Immortals of Aveum cover"],
    title: "Immortals of Aveum",
    trailer: "https://www.youtube.com/results?search_query=Immortals%20of%20Aveum%20trailer",
    trailerId: "mNP3ztvNBFI",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 70 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter, Acción, Fantasía, RPG",
    pegiRating: "PEGI 16",
    developer: "Ascendant Studios",
    publisher: "Electronic Arts",
    descripcionContenido: "Immortals of Aveum es un shooter de magia en primera persona para un solo jugador que cuenta la historia de Jak, quien se une a una orden de élite de magos de batalla para salvar un mundo al borde del abismo. Domina tres fuerzas de la magia, desata hechizos con una habilidad mortal y diezma legiones de enemigos. La humanidad está en una guerra sin fin por el control de la magia. Como un Inmortal, Jak es reclutado por la orden de élite para proteger Aveum y detener la Guerra Eterna. Es una experiencia visceral y cinematográfica que combina una narrativa apasionante con un combate intenso.",
    releaseDate: "22 de agosto de 2023",
    editions: {
      Ocultar: "si",
      PlayStation: {},

      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Immortals of Aveum 1"],
      ImageData["Immortals of Aveum 2"],
      ImageData["Immortals of Aveum 3"],
      ImageData["Immortals of Aveum 4"],
      ImageData["Immortals of Aveum 5"]
    ],
    portadaUrl: ImageData["Immortals of Aveum Portada"]
  },
  {
    id: 78,
    image: ImageData["Just Dance 2025 Edition cover"],
    title: "Just Dance 2025 Edition",
    trailer: "https://www.youtube.com/results?search_query=Just%20Dance%202025%20Edition%20trailer",
    trailerId: "fAMgoMimSvQ",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 22 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Musical, Arcades",
    pegiRating: "PEGI 3",
    developer: "Ubisoft Paris",
    publisher: "Ubisoft",
    descripcionContenido: "¡Reúne a tus amigos y familiares para soltarte con Just Dance 2025 Edition! Ya sea para celebrar, hacer ejercicio o crear momentos familiares especiales, esta edición tiene algo para todos, con 40 nuevas y emocionantes canciones. Disfruta de una amplia variedad de géneros musicales y coreografías para todos los niveles de habilidad. El juego continúa evolucionando con una plataforma de entretenimiento como servicio, trayendo actualizaciones regulares con nueva música, características y recompensas a lo largo del año. ¡La fiesta nunca termina!",
    releaseDate: "15 de octubre de 2024",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Just Dance 2025 Edition 1"],
      ImageData["Just Dance 2025 Edition 2"],
      ImageData["Just Dance 2025 Edition 3"],
      ImageData["Just Dance 2025 Edition 4"],
      ImageData["Just Dance 2025 Edition 5"]
    ],
    portadaUrl: ImageData["Just Dance 2025 Edition Portada"]
  },
  {
    id: 79,
    image: ImageData["The Walking Dead Season One cover"],
    title: "The Walking Dead: Season One (Inglés)",
    trailer: "https://www.youtube.com/results?search_query=The%20Walking%20Dead%3A%20Season%20One%20(Ingl%C3%A9s)%20trailer",
    trailerId: "m1lZWAwC5Bw",
    Lenguaje: "Ingles",
    platforms: "PS4, PS5",
    sizes: { PS4: 5, PS5: 5 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "36",
    JuegosdeRegaloPs5: "36",
    genre: "Aventura, Horror, Acción",
    pegiRating: "PEGI 18",
    developer: "Telltale Games",
    publisher: "Telltale Games",
    descripcionContenido: "The Walking Dead: Season One es una aventura gráfica dividida en cinco partes y ambientada en el mismo universo que la galardonada serie de cómics de Robert Kirkman. [10] Juega como Lee Everett, un criminal convicto al que se le ha dado una segunda oportunidad en un mundo devastado por los muertos vivientes. [21] Con cadáveres que vuelven a la vida y supervivientes que no se detienen ante nada para mantenerse a salvo, proteger a una niña huérfana llamada Clementine puede ser su redención en un mundo que se ha convertido en el infierno. [3, 4] Las decisiones y acciones que tomes afectarán a cómo se desarrolla tu historia a lo largo de toda la serie. [7]",
    releaseDate: "24 de abril de 2012",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: { Ocultar: "si" },
      PS5: { Ocultar: "si" }
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["The Walking Dead Season One 1"],
      ImageData["The Walking Dead Season One 2"],
      ImageData["The Walking Dead Season One 3"],
      ImageData["The Walking Dead Season One 4"],
      ImageData["The Walking Dead Season One 5"]
    ],
    portadaUrl: ImageData["The Walking Dead Season One Portada"]
  },
  {
    id: 80,
    image: ImageData["The Witcher 3 Wild Hunt cover"],
    title: "The Witcher 3: Wild Hunt (Inglés)",
    trailer: "https://www.youtube.com/results?search_query=The%20Witcher%203%3A%20Wild%20Hunt%20(Ingl%C3%A9s)%20trailer",
    trailerId: "OlmuIckOX0c",
    Lenguaje: "Ingles",
    platforms: "PS4, PS5",
    sizes: { PS4: 50, PS5: 60 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "RPG, Mundo Abierto, Fantasía, Acción, Aventura",
    pegiRating: "PEGI 18",
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    descripcionContenido: "Eres Geralt de Rivia, un cazador de monstruos a sueldo. Ante ti se extiende un continente devastado por la guerra e infestado de monstruos que puedes explorar a tu antojo. Tu contrato actual es encontrar a Ciri, la Niña de la Profecía, un arma viviente que puede alterar la forma del mundo.",
    releaseDate: "19 de mayo de 2015",
    editions: {},
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["The Witcher 3 Wild Hunt 1"],
      ImageData["The Witcher 3 Wild Hunt 2"],
      ImageData["The Witcher 3 Wild Hunt 3"],
      ImageData["The Witcher 3 Wild Hunt 4"],
      ImageData["The Witcher 3 Wild Hunt 5"]
    ],
    portadaUrl: ImageData["The Witcher 3 Wild Hunt Portada"]
  },
  {
    id: 81,
    image: ImageData["Battlefield 5 cover"],
    title: "Battlefield V",
    trailer: "https://www.youtube.com/results?search_query=Battlefield%20V%20trailer",
    trailerId: "fb1MR85XFOc",
    Lenguaje: "Español",
    platforms: "PS4",
    sizes: { PS4: 107 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter, Acción, Cooperativo",
    pegiRating: "PEGI 18",
    developer: "DICE",
    publisher: "Electronic Arts",
    descripcionContenido: "Battlefield V te lleva a la Segunda Guerra Mundial como nunca antes la habías visto. Participa en un multijugador masivo con tu escuadrón en modos como Grandes Operaciones y Conquista. Experimenta el drama humano en el corazón del combate global en las Historias de Guerra para un jugador.",
    releaseDate: "20 de noviembre de 2018",
    editions: {},
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 0,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 0,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {}
    },
    fotos: [
      ImageData["Battlefield 5 1"],
      ImageData["Battlefield 5 2"],
      ImageData["Battlefield 5 3"],
      ImageData["Battlefield 5 4"],
      ImageData["Battlefield 5 5"]
    ],
    portadaUrl: ImageData["Battlefield 5 Portada"]
  },
  {
    id: 82,
    image: ImageData["Mortal Kombat 11 cover"],
    title: "Mortal Kombat 11",
    trailer: "https://www.youtube.com/results?search_query=Mortal%20Kombat%2011%20trailer",
    trailerId: "UoTams2yc0s",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 67.6, PS5: 85.4 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción",
    pegiRating: "PEGI 18",
    developer: "NetherRealm Studios",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Mortal Kombat 11 ofrece una experiencia más profunda y personalizada. Con las nuevas variantes de personajes, tendrás un control sin precedentes para personalizar a tus luchadores. El nuevo motor gráfico resalta cada detalle, desde cráneos destrozados hasta ojos arrancados, sumergiéndote en el combate como nunca antes.",
    releaseDate: "23 de abril de 2019",
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: {
          price: 3,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      },
      PS5: {
        Principal: {
          price: 3,
          description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        },
        Secundaria: {
          price: 2,
          description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
          discount: "no"
        }
      }
    },
    fotos: [
      ImageData["Mortal Kombat 11 1"],
      ImageData["Mortal Kombat 11 2"],
      ImageData["Mortal Kombat 11 3"],
      ImageData["Mortal Kombat 11 4"],
      ImageData["Mortal Kombat 11 5"]
    ],
    portadaUrl: ImageData["Mortal Kombat 11 Portada"]
  },
  {
    id: 83,
    image: ImageData["Mafia Definitive Edition cover"],
    title: "Mafia: Definitive Edition",
    trailer: "https://www.youtube.com/results?search_query=Mafia%3A%20Definitive%20Edition%20trailer",
    trailerId: "s2lGEhSlOTY",
    Lenguaje: "Español",
    platforms: "PS4",
    sizes: { PS4: 38 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo Abierto, Shooter",
    pegiRating: "PEGI 18",
    developer: "Hangar 13",
    publisher: "2K Games",
    descripcionContenido: "Rehecho desde cero, Mafia: Definitive Edition es una fiel recreación del clásico de 2002. Tras un encuentro con la mafia, el taxista Tommy Angelo se ve inmerso en el mundo del crimen organizado. Acepta trabajos para la familia Salieri y asciende en sus filas, en una ciudad de la era de la Prohibición llena de arquitectura, coches y cultura de la época.",
    releaseDate: "25 de septiembre de 2020",
    editions: {},
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {}

    },
    fotos: [
      ImageData["Mafia Definitive Edition 1"],
      ImageData["Mafia Definitive Edition 2"],
      ImageData["Mafia Definitive Edition 3"],
      ImageData["Mafia Definitive Edition 4"],
      ImageData["Mafia Definitive Edition 5"]
    ],
    portadaUrl: ImageData["Mafia Definitive Edition Portada"]
  },
{
  id: 84,
  image: ImageData["It Takes Two cover"],
  title: "It Takes Two",
  trailer: "https://www.youtube.com/results?search_query=It%20Takes%20Two%20trailer",
  trailerId: "ohClxMmNLQQ",
  Lenguaje: "Español",
  platforms: "PS4, PS5",
    sizes: { PS4: 34.3, PS5: 43 },
  price: "$8",
  stock: "si",
  nuevo: "no",
  Oculto: "no",
  type: "game",
  PlystationPlus: "no",
  discount: "25%",
  discountDate: "2027-01-07",
  ListadaDlcPs4: "",
  ListadaDlcPs5: "",
  JuegosdeRegaloPs4List: "",
  JuegosdeRegaloPs5List: "",
  JuegosdeRegaloPs4: "",
  JuegosdeRegaloPs5: "",
  excluirDeRegalos: "si",
  genre: "Cooperativo, Plataformas, Aventura, Acción",
  pegiRating: "PEGI 12",
  developer: "Hazelight Studios",
  publisher: "Electronic Arts",
  descripcionContenido: "Embárcate en la aventura más alocada de tu vida en It Takes Two. Juega como la conflictiva pareja Cody y May, dos humanos convertidos en muñecos por un hechizo mágico. Atrapados en un mundo fantástico, el gurú del amor, el Dr. Hakim, los desafía a salvar su relación rota. Supera una gran variedad de desafíos de juego alegremente disruptivos en una experiencia puramente cooperativa.",
  releaseDate: "26 de marzo de 2021",
  editions: {
    Ocultar: "si",
    PlayStation: {},
    PS4: {Ocultar: "si"},
    PS5: {Ocultar: "si"}
  },
  licensePrices: {
    PlayStation: {},
    PS3: {},
    PS4: {
      Secundaria: {
        price: 8,
        description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
        discount: "si"
      }
    },
    PS5: {
      Secundaria: {
        price: 9,
        description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
        discount: "si"
      }
    }
  },
  fotos: [
    ImageData["It Takes Two 1"],
    ImageData["It Takes Two 2"],
    ImageData["It Takes Two 3"],
    ImageData["It Takes Two 4"],
    ImageData["It Takes Two 5"]
  ],
  portadaUrl: ImageData["It Takes Two Portada"]
},
{
  id: 85,
  image: ImageData["FC26 cover"],
  title: "EA Sports FC 26",
  trailer: "https://www.youtube.com/results?search_query=EA%20Sports%20FC%2026%20trailer",
  trailerId: "TSi0iJYSQ24",
  Lenguaje: "Español",
  platforms: "PS4, PS5",
    sizes: { PS4: 57.3, PS5: 81.3 },
  price: "$0",
  stock: "no",
  nuevo: "no",
  Oculto: "no",
  type: "game",
  PlystationPlus: "",
  discount: "",
  discountDate: "",
  ListadaDlcPs4: "",
  ListadaDlcPs5: "",
  JuegosdeRegaloPs4List: "",
  JuegosdeRegaloPs5List: "",
  JuegosdeRegaloPs4: "",
  JuegosdeRegaloPs5: "",
  genre: "Deportes, Simulación",
  pegiRating: "PEGI 3",
  developer: "EA Vancouver, EA Romania",
  publisher: "Electronic Arts",
  descripcionContenido: "EA SPORTS FC 26 promete una experiencia de fútbol más inmersiva y realista. Esta entrega introduce innovaciones significativas en la jugabilidad, como una revisión completa de la mecánica de regate, una inteligencia artificial mejorada para el posicionamiento de los jugadores y animaciones de portero más realistas. El juego incluye más de 20,000 jugadores con licencia, más de 750 clubes y selecciones nacionales, y más de 35 ligas, con derechos exclusivos de competiciones de la UEFA y la CONMEBOL.",
  releaseDate: "26 de septiembre de 2025",
  editions: {
    Ocultar: "no",
    PlayStation: {},
    PS4: {
      Ocultar: "si"
    },
    PS5: {
      Ocultar: "si"
    }
  },
  licensePrices: {
    PlayStation: {},
    PS3: {},
    PS4: {
      Principal: {
        price: 0,
        description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
        discount: "no"
      },
      Secundaria: {
        price: 0,
        description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
        discount: "no"
      }
    },
    PS5: {
      Principal: {
        price: 0,
        description: "Licencia principal es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
        discount: "no"
      },
      Secundaria: {
        price: 0,
        description: "Licencia Secundaria es... <a href=\"/PreguntasFrecuentes\" style=\"text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;\">VER MÁS DETALLES.</a>",
        discount: "no"
      }
    }
  },
  fotos: [
    ImageData["FC26 1"],
    ImageData["FC26 2"],
    ImageData["FC26 3"],
    ImageData["FC26 4"],
    ImageData["FC26 5"]
  ],
  portadaUrl: ImageData["FC26 Portada"]
},
   {
    id: 86,
    image: img("Call of Duty Advanced Warfare cover"),
    title: "Call of Duty: Advanced Warfare",
    trailer: "https://www.youtube.com/results?search_query=Call%20of%20Duty%3A%20Advanced%20Warfare%20trailer",
    trailerId: "sFu5qXMuaJU",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 14, PS4: 45, PS5: 45 },
    price: "$10",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Shooter",
    pegiRating: "PEGI 18",
    developer: "Sledgehammer Games",
    publisher: "Activision",
    descripcionContenido: "Call of Duty: Advanced Warfare lleva la franquicia a un futuro cercano donde el poder militar cambia para siempre. Con un exoesqueleto que otorga superpoderes, tecnología de vanguardia y una campaña cinematográfica junto a Kevin Spacey, revolucionas cada batalla en solitario y en multijugador.",
    releaseDate: "4 de noviembre de 2014",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: { price: 10, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 6, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 12, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 6, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Call of Duty Advanced Warfare 1"),
      img("Call of Duty Advanced Warfare 2"),
      img("Call of Duty Advanced Warfare 3"),
      img("Call of Duty Advanced Warfare 4"),
      img("Call of Duty Advanced Warfare 5"),
    ],
    portadaUrl: img("Call of Duty Advanced Warfare Portada"),
  },
  {
    id: 87,
    image: img("Battlefield 1 cover"),
    title: "Battlefield 1",
    trailer: "https://www.youtube.com/results?search_query=Battlefield%201%20trailer",
    trailerId: "c7nRTF2SowQ",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 78.8, PS5: 78.8 },
    price: "$3",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Shooter",
    pegiRating: "PEGI 18",
    developer: "EA DICE",
    publisher: "Electronic Arts",
    descripcionContenido: "Battlefield 1 te sumerge en la Primera Guerra Mundial con combates masivos de hasta 64 jugadores, vehículos épicos como tanques, aviones y dirigibles, y una campaña con distintos protagonistas en lugares nunca antes vistos de la guerra.",
    releaseDate: "21 de octubre de 2016",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 3, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Battlefield 1 1"),
      img("Battlefield 1 2"),
      img("Battlefield 1 3"),
      img("Battlefield 1 4"),
      img("Battlefield 1 5"),
    ],
    portadaUrl: img("Battlefield 1 Portada"),
  },
  {
    id: 88,
    image: img("Tom Clancy's Rainbow Six Siege cover"),
    title: "Tom Clancy's Rainbow Six Siege",
    trailer: "https://www.youtube.com/results?search_query=Tom%20Clancy's%20Rainbow%20Six%20Siege%20trailer",
    trailerId: "BI9fgQY0d5I",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 60, PS5: 55 },
    price: "$6",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Shooter táctico",
    pegiRating: "PEGI 18",
    developer: "Ubisoft Montreal",
    publisher: "Ubisoft",
    descripcionContenido: "Un shooter táctico basado en la destrucción del entorno y el trabajo en equipo. Elige entre decenas de Operadores con habilidades únicas, rompe paredes, crea brechas y coordina cada asalto en partidas intensas de 5 vs 5.",
    releaseDate: "1 de diciembre de 2015",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 6, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 7, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Tom Clancy's Rainbow Six Siege 1"),
      img("Tom Clancy's Rainbow Six Siege 2"),
      img("Tom Clancy's Rainbow Six Siege 3"),
      img("Tom Clancy's Rainbow Six Siege 4"),
      img("Tom Clancy's Rainbow Six Siege 5"),
    ],
    portadaUrl: img("Tom Clancy's Rainbow Six Siege Portada"),
  },
  {
    id: 89,
    image: img("Middle-earth Shadow of Mordor cover"),
    title: "Middle-earth: Shadow of Mordor",
    trailer: "https://www.youtube.com/results?search_query=Middle-earth%3A%20Shadow%20of%20Mordor%20trailer",
    trailerId: "CRLglREYEDs",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 36, PS5: 36 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Monolith Productions",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Incluye todos los DLC. Conviértete en Talion, el Valar, y venga a tu familia en Mordor con el innovador Sistema de Nemesis: cada orco recuerda tus encuentros y asciende de rango. Explora un mundo abierto, roba habilidades a los enemigos y escribe tu propia leyenda en la Tierra Media.",
    releaseDate: "30 de septiembre de 2014",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Middle-earth Shadow of Mordor 1"),
      img("Middle-earth Shadow of Mordor 2"),
      img("Middle-earth Shadow of Mordor 3"),
      img("Middle-earth Shadow of Mordor 4"),
      img("Middle-earth Shadow of Mordor 5"),
    ],
    portadaUrl: img("Middle-earth Shadow of Mordor Portada"),
  },
  {
    id: 90,
    image: img("Tom Clancy's Ghost Recon Wildlands cover"),
    title: "Tom Clancy's Ghost Recon Wildlands",
    trailer: "https://www.youtube.com/results?search_query=Tom%20Clancy's%20Ghost%20Recon%20Wildlands%20trailer",
    trailerId: "WdJub3Kz2wI",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 75, PS5: 75 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Mundo abierto, Táctico",
    pegiRating: "PEGI 18",
    developer: "Ubisoft Paris",
    publisher: "Ubisoft",
    descripcionContenido: "Bolivia está en manos de un cruel cártel de narcotráfico. Como un Fantasma, operas en solitario o en equipo de 4 para desmantelar el cartel: reconocimiento con drones, tiroteos sigilosos, vehículos y un enorme mundo abierto por explorar.",
    releaseDate: "7 de marzo de 2017",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Tom Clancy's Ghost Recon Wildlands 1"),
      img("Tom Clancy's Ghost Recon Wildlands 2"),
      img("Tom Clancy's Ghost Recon Wildlands 3"),
      img("Tom Clancy's Ghost Recon Wildlands 4"),
      img("Tom Clancy's Ghost Recon Wildlands 5"),
    ],
    portadaUrl: img("Tom Clancy's Ghost Recon Wildlands Portada"),
  },
  {
    id: 91,
    image: img("FIFA 19 cover"),
    title: "FIFA 19",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2019%20trailer",
    trailerId: "zX0AV6yxyrQ",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 6, PS4: 42, PS5: 42 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Fútbol",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver",
    publisher: "Electronic Arts",
    descripcionContenido: "FIFA 19 mejora el control de balón con el nuevo sistema de tiempo preciso, incluye la UEFA Champions League y cuenta con modos como El camino al campeón y la Copa Mundial. Con licencias oficiales de ligas, equipos y jugadores.",
    releaseDate: "28 de septiembre de 2018",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: { price: 2, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 1, description: 'undefined', discount: 'no' },
      },
      PS5: {
        Principal: { price: 3, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 1, description: 'undefined', discount: 'no' },
      },
    },
    fotos: [
      img("FIFA 19 1"),
      img("FIFA 19 2"),
      img("FIFA 19 3"),
      img("FIFA 19 4"),
      img("FIFA 19 5"),
    ],
    portadaUrl: img("FIFA 19 Portada"),
  },
  {
    id: 92,
    image: img("Marvel's Spider-Man cover"),
    title: "Marvel's Spider-Man",
    trailer: "https://www.youtube.com/results?search_query=Marvel's%20Spider-Man%20trailer",
    trailerId: "q4GdJVvdxss",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 68, PS5: 55 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo abierto",
    pegiRating: "PEGI 16",
    developer: "Insomniac Games",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Peter Parker ya lleva ocho años como Spider-Man. Balanceate por Nueva York con un combate ágil y espectacular, enfrenta villanos clásicos como el Duende Verde y Electro, y vive una historia original llena de emoción.",
    releaseDate: "7 de septiembre de 2018",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 6, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 3, description: 'undefined', discount: 'no' },
      },
      PS5: {
        Principal: { price: 7, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 3, description: 'undefined', discount: 'no' },
      },
    },
    fotos: [
      img("Marvel's Spider-Man 1"),
      img("Marvel's Spider-Man 2"),
      img("Marvel's Spider-Man 3"),
      img("Marvel's Spider-Man 4"),
      img("Marvel's Spider-Man 5"),
    ],
    portadaUrl: img("Marvel's Spider-Man Portada"),
  },
  {
    id: 93,
    image: img("Marvel's Spider-Man Miles Morales cover"),
    title: "Marvel's Spider-Man: Miles Morales",
    trailer: "https://www.youtube.com/results?search_query=Marvel's%20Spider-Man%3A%20Miles%20Morales%20trailer",
    trailerId: "T03PxxuCfDA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 52, PS5: 39 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo abierto",
    pegiRating: "PEGI 16",
    developer: "Insomniac Games",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Miles Morales descubre poderes eléctricos propios y debe equilibrar su vida como estudiante con la de ser Spider-Man. Explora Harlem en Navidad, con un combate que mezcla sigilo, venom strikes y una emocionante historia sobre identidad y familia.",
    releaseDate: "12 de noviembre de 2020",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 7, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Marvel's Spider-Man Miles Morales 1"),
      img("Marvel's Spider-Man Miles Morales 2"),
      img("Marvel's Spider-Man Miles Morales 3"),
      img("Marvel's Spider-Man Miles Morales 4"),
      img("Marvel's Spider-Man Miles Morales 5"),
    ],
    portadaUrl: img("Marvel's Spider-Man Miles Morales Portada"),
  },
  {
    id: 94,
    image: img("Marvel's Spider-Man 2 cover"),
    title: "Marvel's Spider-Man 2",
    trailer: "https://www.youtube.com/results?search_query=Marvel's%20Spider-Man%202%20trailer",
    trailerId: "nq1M_Wc4FIc",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 86.3 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo abierto",
    pegiRating: "PEGI 16",
    developer: "Insomniac Games",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Peter Parker y Miles Morales unen fuerzas contra Kraven el Cazador y el temible Venom. Explora un Nueva York ampliado con dos distritos, nuevas habilidades como las telarañas de symbiote y el vuelo con telaraña.",
    releaseDate: "20 de octubre de 2023",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS5: {
        Principal: { price: 20, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 10, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Marvel's Spider-Man 2 1"),
      img("Marvel's Spider-Man 2 2"),
      img("Marvel's Spider-Man 2 3"),
      img("Marvel's Spider-Man 2 4"),
      img("Marvel's Spider-Man 2 5"),
    ],
    portadaUrl: img("Marvel's Spider-Man 2 Portada"),
  },
  {
    id: 95,
    image: img("Knack 2 cover"),
    title: "Knack 2",
    trailer: "https://www.youtube.com/results?search_query=Knack%202%20trailer",
    trailerId: "VSz815Srub0",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 38, PS5: 38 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Plataformas, Aventura",
    pegiRating: "PEGI 7",
    developer: "SIE Japan Studio",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Knack, el héroe hecho de reliquias, regresa con combate cuerpo a cuerpo mejorado, puzles y cooperativo para dos jugadores. Crece y encoge para resolver acertijos y enfrentarte a gigantes en una aventura para toda la familia.",
    releaseDate: "8 de septiembre de 2017",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Knack 2 1"),
      img("Knack 2 2"),
      img("Knack 2 3"),
      img("Knack 2 4"),
      img("Knack 2 5"),
    ],
    portadaUrl: img("Knack 2 Portada"),
  },
  {
    id: 96,
    image: img("Little Nightmares cover"),
    title: "Little Nightmares",
    trailer: "https://www.youtube.com/results?search_query=Little%20Nightmares%20trailer",
    trailerId: "aOadxZBsPiA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 4, PS5: 4 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Terror, Plataformas, Aventura",
    pegiRating: "PEGI 16",
    developer: "Tarsier Studios",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "Six, una niña con chaqueta amarilla, escapa del Maw, un barco lleno de criaturas hambrientas. Resuelve puzles, escóndete de enemigos escalofriantes y descubre los oscuros secretos de este mundo de pesadilla.",
    releaseDate: "27 de abril de 2017",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 3, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Little Nightmares 1"),
      img("Little Nightmares 2"),
      img("Little Nightmares 3"),
      img("Little Nightmares 4"),
      img("Little Nightmares 5"),
    ],
    portadaUrl: img("Little Nightmares Portada"),
  },
  {
    id: 97,
    image: img("Marvel's Avengers cover"),
    title: "Marvel's Avengers",
    trailer: "https://www.youtube.com/results?search_query=Marvel's%20Avengers%20trailer",
    trailerId: "LDBojdBAjXU",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 110, PS5: 105 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, RPG",
    pegiRating: "PEGI 16",
    developer: "Crystal Dynamics",
    publisher: "Square Enix",
    descripcionContenido: "Los Vengadores se disuelven tras un desastre en San Francisco y es tu misión reunirlos de nuevo. Juega con Capitán América, Iron Man, Thor, Hulk, Viuda Negra y Kamala Khan, con campaña de historia y misiones en línea.",
    releaseDate: "4 de septiembre de 2020",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Marvel's Avengers 1"),
      img("Marvel's Avengers 2"),
      img("Marvel's Avengers 3"),
      img("Marvel's Avengers 4"),
      img("Marvel's Avengers 5"),
    ],
    portadaUrl: img("Marvel's Avengers Portada"),
  },
  {
    id: 98,
    image: img("Mass Effect Legendary Edition cover"),
    title: "Mass Effect Legendary Edition",
    trailer: "https://www.youtube.com/results?search_query=Mass%20Effect%20Legendary%20Edition%20trailer",
    trailerId: "n8i53TtQ6IQ",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 88, PS5: 88 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, RPG, Ciencia ficción",
    pegiRating: "PEGI 18",
    developer: "BioWare",
    publisher: "Electronic Arts",
    descripcionContenido: "La trilogía completa de Mass Effect remasterizada: más de 75 horas de historia en las que comandas al Comandante Shepard para salvar la galaxia. Incluye todos los DLC, gráficos mejorados y decisiones que cambian tu partida.",
    releaseDate: "14 de mayo de 2021",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Mass Effect Legendary Edition 1"),
      img("Mass Effect Legendary Edition 2"),
      img("Mass Effect Legendary Edition 3"),
      img("Mass Effect Legendary Edition 4"),
      img("Mass Effect Legendary Edition 5"),
    ],
    portadaUrl: img("Mass Effect Legendary Edition Portada"),
  },
  {
    id: 99,
    image: img("Minecraft cover"),
    title: "Minecraft",
    trailer: "https://www.youtube.com/results?search_query=Minecraft%20trailer",
    trailerId: "jrAjYUeEMQc",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 2.4, PS5: 2.4 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Sandbox, Aventura, Construcción",
    pegiRating: "PEGI 7",
    developer: "Mojang Studios",
    publisher: "Mojang Studios",
    descripcionContenido: "El juego más vendido de la historia. Construye, explora y sobrevive en un mundo infinito hecho de bloques: crea tus casas, mina recursos, enfrenta criaturas por la noche y juega en línea con amigos en mundos compartidos.",
    releaseDate: "18 de noviembre de 2011",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 5, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 9, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 5, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Minecraft 1"),
      img("Minecraft 2"),
      img("Minecraft 3"),
      img("Minecraft 4"),
      img("Minecraft 5"),
    ],
    portadaUrl: img("Minecraft Portada"),
  },
  {
    id: 100,
    image: img("Lost Words Beyond the Page cover"),
    title: "Lost Words: Beyond the Page",
    trailer: "https://www.youtube.com/results?search_query=Lost%20Words%3A%20Beyond%20the%20Page%20trailer",
    trailerId: "HwtU5HtFJ80",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 3, PS5: 3 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Plataformas, Puzles, Aventura",
    pegiRating: "PEGI 7",
    developer: "Sketchbook Games",
    publisher: "Modus Games",
    descripcionContenido: "Una aventura emocionante ambientada en el diario de una niña. Usa palabras del diccionario para resolver puzles, camina sobre el texto y explora dos mundos: la realidad y un reino fantástico lleno de magia.",
    releaseDate: "3 de abril de 2020",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 5, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 5, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Lost Words Beyond the Page 1"),
      img("Lost Words Beyond the Page 2"),
      img("Lost Words Beyond the Page 3"),
      img("Lost Words Beyond the Page 4"),
      img("Lost Words Beyond the Page 5"),
    ],
    portadaUrl: img("Lost Words Beyond the Page Portada"),
  },
  {
    id: 101,
    image: img("The Last of Us Part II cover"),
    title: "The Last of Us Part II",
    trailer: "https://www.youtube.com/results?search_query=The%20Last%20of%20Us%20Part%20II%20trailer",
    trailerId: "vhII1qlcZ4E",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 78.3, PS5: 76.2 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Terror",
    pegiRating: "PEGI 18",
    developer: "Naughty Dog",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Cinco años después de los acontecimientos del primer juego, Ellie emprende un viaje de venganza por un Estados Unidos devastado. Combate táctico, sigilo, exploración y una de las narrativas más premiadas de la historia.",
    releaseDate: "19 de junio de 2020",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 14, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 8, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 15, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 8, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("The Last of Us Part II 1"),
      img("The Last of Us Part II 2"),
      img("The Last of Us Part II 3"),
      img("The Last of Us Part II 4"),
      img("The Last of Us Part II 5"),
    ],
    portadaUrl: img("The Last of Us Part II Portada"),
  },
  {
    id: 102,
    image: img("Grand Theft Auto V cover"),
    title: "GTA V - Online",
    trailer: "https://www.youtube.com/results?search_query=GTA%20V%20-%20Online%20trailer",
    trailerId: "P20ASB1MdnI",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 90 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Mundo abierto, Multijugador",
    pegiRating: "PEGI 18",
    developer: "Rockstar North",
    publisher: "Rockstar Games",
    descripcionContenido: "Grand Theft Auto Online en su versión para PS5: un mundo compartido y en constante evolución donde creas tu personaje y ganas dinero con misiones, robos, carreras, negocios y actualizaciones gratuitas. Incluye mejoras gráficas, 4K y carga ultrarrápida.",
    releaseDate: "11 de marzo de 2022",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS5: {
        Principal: { price: 10, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 5, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Grand Theft Auto V 1"),
      img("Grand Theft Auto V 2"),
      img("Grand Theft Auto V 3"),
      img("Grand Theft Auto V 4"),
      img("Grand Theft Auto V 5"),
    ],
    portadaUrl: img("Grand Theft Auto V Portada"),
  },
  {
    id: 103,
    image: img("Mortal Kombat X cover"),
    title: "Mortal Kombat X",
    trailer: "https://www.youtube.com/results?search_query=Mortal%20Kombat%20X%20trailer",
    trailerId: "jSi2LDkyKmI",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 45, PS5: 45 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción",
    pegiRating: "PEGI 18",
    developer: "NetherRealm Studios",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "La franquicia de lucha más brutal regresa con nuevos luchadores, mecánicas de combate por filas y los temibles movimientos X-Ray. Incluye una campaña de historia, los Fatalities y contenido DLC.",
    releaseDate: "14 de abril de 2015",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Mortal Kombat X 1"),
      img("Mortal Kombat X 2"),
      img("Mortal Kombat X 3"),
      img("Mortal Kombat X 4"),
      img("Mortal Kombat X 5"),
    ],
    portadaUrl: img("Mortal Kombat X Portada"),
  },
  {
    id: 104,
    image: img("Need for Speed Heat cover"),
    title: "Need for Speed Heat",
    trailer: "https://www.youtube.com/results?search_query=Need%20for%20Speed%20Heat%20trailer",
    trailerId: "9ewiJJe_nYI",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 35, PS5: 35 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Carreras, Acción, Mundo abierto",
    pegiRating: "PEGI 12",
    developer: "Criterion Games",
    publisher: "Electronic Arts",
    descripcionContenido: "Incluye todos los DLC. Corre de día en pruebas legales y de noche en carreras ilegales contra la policía de Palm City. Personaliza más de 100 autos reales, une tu crew y domina la ciudad abierta.",
    releaseDate: "8 de noviembre de 2019",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Need for Speed Heat 1"),
      img("Need for Speed Heat 2"),
      img("Need for Speed Heat 3"),
      img("Need for Speed Heat 4"),
      img("Need for Speed Heat 5"),
    ],
    portadaUrl: img("Need for Speed Heat Portada"),
  },
  {
    id: 105,
    image: img("Forza Horizon 5 cover"),
    title: "Forza Horizon 5",
    trailer: "https://www.youtube.com/results?search_query=Forza%20Horizon%205%20trailer",
    trailerId: "FYH9n37B7Yw",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 131.9 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Carreras, Mundo abierto",
    pegiRating: "PEGI 3",
    developer: "Playground Games",
    publisher: "Xbox Game Studios",
    descripcionContenido: "Explora un México vibrante y lleno de color con más de 500 autos licenciados. Disfruta de festivales de carreras, desafíos en línea, un mundo abierto enorme y libertad total para conducir donde quieras.",
    releaseDate: "28 de abril de 2025",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS5: {
        Principal: { price: 20, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 8, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Forza Horizon 5 1"),
      img("Forza Horizon 5 2"),
      img("Forza Horizon 5 3"),
      img("Forza Horizon 5 4"),
      img("Forza Horizon 5 5"),
    ],
    portadaUrl: img("Forza Horizon 5 Portada"),
  },
  {
    id: 106,
    image: img("Astro Bot cover"),
    title: "Astro Bot",
    trailer: "https://www.youtube.com/results?search_query=Astro%20Bot%202026%20trailer",
    trailerId: "wHMNQzLG_Jg",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 66 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Plataformas, Aventura",
    pegiRating: "PEGI 7",
    developer: "Team Asobi",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "Astro Bot 2026 lleva al pequeño robot a una nueva aventura de plataformas llena de creatividad, niveles sorprendentes y homenajes a la historia de PlayStation. Acompaña a Astro en un viaje lleno de acción, secretos y diversión para toda la familia.",
    releaseDate: "2026",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS5: {
        Principal: { price: 45, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 20, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Astro Bot 2026 1"),
      img("Astro Bot 2026 2"),
      img("Astro Bot 2026 3"),
      img("Astro Bot 2026 4"),
      img("Astro Bot 2026 5"),
    ],
    portadaUrl: img("Astro Bot 2026 Portada"),
  },
  {
    id: 107,
    image: img("FIFA 27 cover"),
    title: "FIFA 27",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2027%20trailer",
    trailerId: "MOclJJ7IpSY",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 55, PS5: 85.1 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Fútbol",
    pegiRating: "PEGI 3",
    developer: "EA Vancouver",
    publisher: "Electronic Arts",
    descripcionContenido: "La edición más reciente del simulador de fútbol (EA SPORTS FC 27, listada como FIFA 27): nueva física de balón, inteligencia artificial renovada, ligas y equipos oficiales y modos Carrera y Ultimate Team.",
    releaseDate: "25 de septiembre de 2026",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 25, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 15, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 30, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 15, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("FIFA 27 1"),
      img("FIFA 27 2"),
      img("FIFA 27 3"),
      img("FIFA 27 4"),
      img("FIFA 27 5"),
    ],
    portadaUrl: img("FIFA 27 Portada"),
  },
  {
    id: 108,
    image: img("Assassin's Creed Odyssey cover"),
    title: "Assassin's Creed Odyssey",
    trailer: "https://www.youtube.com/results?search_query=Assassin's%20Creed%20Odyssey%20trailer",
    trailerId: "so2SeY_UaeM",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 82, PS5: 82 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, RPG, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Ubisoft Quebec",
    publisher: "Ubisoft",
    descripcionContenido: "Vive la antigua Grecia como Alexios o Kassandra: un RPG con decisiones que cambian la historia, combate con armas legendarias, navegación naval y un enorme mapa con Atenas, Esparta y el mar Egeo.",
    releaseDate: "5 de octubre de 2018",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Assassin's Creed Odyssey 1"),
      img("Assassin's Creed Odyssey 2"),
      img("Assassin's Creed Odyssey 3"),
      img("Assassin's Creed Odyssey 4"),
      img("Assassin's Creed Odyssey 5"),
    ],
    portadaUrl: img("Assassin's Creed Odyssey Portada"),
  },
  {
    id: 109,
    image: img("Assassin's Creed Origins cover"),
    title: "Assassin's Creed Origins",
    trailer: "https://www.youtube.com/results?search_query=Assassin's%20Creed%20Origins%20trailer",
    trailerId: "cK4iAjzAoas",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 53.4, PS5: 53.4 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, RPG, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Ubisoft Montreal",
    publisher: "Ubisoft",
    descripcionContenido: "Descubre el origen de la hermandad en el Egipto ptolemaico. Explora Alejandría, el Nilo y el desierto, participa en duelos sigilosos y disfruta de un mundo abierto con vistas espectaculares.",
    releaseDate: "27 de octubre de 2017",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Assassin's Creed Origins 1"),
      img("Assassin's Creed Origins 2"),
      img("Assassin's Creed Origins 3"),
      img("Assassin's Creed Origins 4"),
      img("Assassin's Creed Origins 5"),
    ],
    portadaUrl: img("Assassin's Creed Origins Portada"),
  },
  {
    id: 110,
    image: img("MLB The Show 23 cover"),
    title: "MLB The Show 23",
    trailer: "https://www.youtube.com/results?search_query=MLB%20The%20Show%2023%20trailer",
    trailerId: "WYn48RgcxXA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 75, PS5: 80 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Béisbol",
    pegiRating: "PEGI 3",
    developer: "San Diego Studio",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "La simulación de béisbol más realista: modo Franchise, Diamond Dynasty, Road to the Show y jugadores con estadísticas oficiales de la MLB. Gráficos mejorados y nuevos comentaristas.",
    releaseDate: "28 de marzo de 2023",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("MLB The Show 23 1"),
      img("MLB The Show 23 2"),
      img("MLB The Show 23 3"),
      img("MLB The Show 23 4"),
      img("MLB The Show 23 5"),
    ],
    portadaUrl: img("MLB The Show 23 Portada"),
  },
  {
    id: 111,
    image: img("MLB The Show 26 cover"),
    title: "MLB The Show 26",
    trailer: "https://www.youtube.com/results?search_query=MLB%20The%20Show%2026%20trailer",
    trailerId: "V1Gfv157EtE",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 95 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Béisbol",
    pegiRating: "PEGI 3",
    developer: "San Diego Studio",
    publisher: "Sony Interactive Entertainment",
    descripcionContenido: "La entrega más reciente de MLB The Show con rosters actualizados, inteligencia artificial de pitcheo renovada, modo Franchise profundo y Diamond Dynasty. Incluye mejoras visuales y nuevas funciones multijugador en línea.",
    releaseDate: "26 de marzo de 2026",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("MLB The Show 26 1"),
      img("MLB The Show 26 2"),
      img("MLB The Show 26 3"),
      img("MLB The Show 26 4"),
      img("MLB The Show 26 5"),
    ],
    portadaUrl: img("MLB The Show 26 Portada"),
  },
  {
    id: 112,
    image: img("Grand Theft Auto VI cover"),
    title: "Grand Theft Auto VI",
    trailer: "https://www.youtube.com/results?search_query=Grand%20Theft%20Auto%20VI%20trailer",
    trailerId: "rz1B4B2yBZY",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 210 },
    price: "$0",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Rockstar Games",
    publisher: "Rockstar Games",
    descripcionContenido: "El esperadísimo regreso a Vice City con Jason y Lucia, la primera pareja protagonista de la serie. Un mundo abierto enorme y lleno de detalles, la mejoría gráfica de la nueva generación y el humor característico de GTA.",
    releaseDate: "19 de noviembre de 2026",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 25, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Grand Theft Auto VI 1"),
      img("Grand Theft Auto VI 2"),
      img("Grand Theft Auto VI 3"),
      img("Grand Theft Auto VI 4"),
      img("Grand Theft Auto VI 5"),
    ],
    portadaUrl: img("Grand Theft Auto VI Portada"),
  },

  // ==========================================================
  //  OFERTAS (ingeniería inversa: precio mayor tachado + %)
  //  Solo licencia Principal PS4 y PS5. Expiran el 21-12-2026.
  // ==========================================================
  {
    id: 113,
    image: img("Mortal Kombat Legacy Kollection cover"),
    title: "Mortal Kombat: Legacy Kollection",
    trailer: "https://www.youtube.com/results?search_query=Mortal+Kombat+Legacy+Kollection+trailer",
    trailerId: "BiKcvGLfkLE",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 12, PS5: 12 },
    price: "$40",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Lucha",
    pegiRating: "PEGI 18",
    developer: "Digital Eclipse",
    publisher: "Atari",
    descripcionContenido: "La colección definitiva de los clásicos de Mortal Kombat: desde el arcade original de 1992 hasta Mortal Kombat: Special Forces, pasando por MK II, MK3 Ultimate, MK4, Deadly Alliance, Tournament Edition y Sub-Zero. Con juego online con rollback netcode, entrenador de Fatalities, desbloqueo inmediato de secretos, línea de tiempo de la saga y material de archivo del equipo original de Midway.",
    releaseDate: "30 de octubre de 2025",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 40, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
      PS5: {
        Principal: { price: 40, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("Mortal Kombat Legacy Kollection 1"),
      img("Mortal Kombat Legacy Kollection 2"),
      img("Mortal Kombat Legacy Kollection 3"),
      img("Mortal Kombat Legacy Kollection 4"),
      img("Mortal Kombat Legacy Kollection 5"),
    ],
    portadaUrl: img("Mortal Kombat Legacy Kollection Portada"),
  },
  {
    id: 114,
    image: img("FINAL FANTASY XV - ROYAL EDITION cover"),
    title: "FINAL FANTASY XV - ROYAL EDITION",
    trailer: "https://www.youtube.com/results?search_query=Final+Fantasy+XV+Royal+Edition+trailer",
    trailerId: "lPHypsuXNKs",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 101, PS5: 101 },
    price: "$19",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "RPG, Aventura, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Square Enix",
    publisher: "Square Enix",
    descripcionContenido: "La versión completa de FINAL FANTASY XV: incluye el juego base, el Season Pass completo (Episodios Gladiolus, Prompto e Ignis), el Royal Pack con la ciudad de Insomnia ampliada, el modo en primera persona, Armiger Unleashed, nuevos jefes, misiones, enemigos y objetos. La aventura de Noctis y sus companeros en un mundo abierto con combate en tiempo real, cocinería, pesca y conducción en el Regalia.",
    releaseDate: "6 de marzo de 2018",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 19, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
      PS5: {
        Principal: { price: 19, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("FINAL FANTASY XV - ROYAL EDITION 1"),
      img("FINAL FANTASY XV - ROYAL EDITION 2"),
      img("FINAL FANTASY XV - ROYAL EDITION 3"),
      img("FINAL FANTASY XV - ROYAL EDITION 4"),
      img("FINAL FANTASY XV - ROYAL EDITION 5"),
    ],
    portadaUrl: img("FINAL FANTASY XV - ROYAL EDITION Portada"),
  },
  {
    id: 115,
    image: img("BioShock Remastered cover"),
    title: "BioShock Remastered",
    trailer: "https://www.youtube.com/results?search_query=BioShock+Remastered+trailer",
    trailerId: "-UaeVy-tutU",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 22.3, PS5: 22.3 },
    price: "$20",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Terror, Shooter",
    pegiRating: "PEGI 18",
    developer: "2K Boston / Blind Squirrel Games",
    publisher: "2K Games",
    descripcionContenido: "El clásico de 2007 remasterizado en alta definición: sumérgete en la ciudad underwater de Rapture, una utopía convertida en pesadilla. Acción en primera persona con armas y plasmids, hackeo de sistemas y una de las mejores historias de la historia de los videojuegos. Incluye todos los contenidos descargables y las mejoras gráficas del remaster oficial.",
    releaseDate: "15 de septiembre de 2016",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 20, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
      PS5: {
        Principal: { price: 20, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("BioShock Remastered 1"),
      img("BioShock Remastered 2"),
      img("BioShock Remastered 3"),
      img("BioShock Remastered 4"),
      img("BioShock Remastered 5"),
    ],
    portadaUrl: img("BioShock Remastered Portada"),
  },

  // ==========================================================
  //  RESIDENT EVIL 9 · HASTA EL 7 DE ENERO DE 2027
  //  Solo licencia Principal PS5.
  // ==========================================================
  {
    id: 116,
    image: img("Resident Evil 9 cover"),
    title: "Resident Evil Requiem",
    trailer: "https://www.youtube.com/results?search_query=Resident+Evil+9+Requiem+trailer",
    trailerId: "9lrThxCoznw",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 72.9 },
    price: "$80",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "50%",
    discountDate: "2027-01-07",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Terror, Supervivencia",
    pegiRating: "PEGI 18",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "El noveno capítulo principal de la saga regresa a Raccoon City unos 30 años después de los eventos de Resident Evil 2 y 3. Grace Ashcroft, agente del FBI, investiga una serie de asesinatos brutales en un hotel ligado al pasado de su madre. Terror, supervivencia y la evolución del survival horror de Capcom en una nueva era para la saga.",
    releaseDate: "27 de febrero de 2026",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS5: {
        Principal: { price: 80, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("Resident Evil 9 1"),
      img("Resident Evil 9 2"),
      img("Resident Evil 9 3"),
      img("Resident Evil 9 4"),
      img("Resident Evil 9 5"),
    ],
    portadaUrl: img("Resident Evil 9 Portada"),
  },

  // ==========================================================
  //  JUEGOS PARA LOS COMBOS 2x1
  // ==========================================================
  {
    id: 117,
    image: img("Tomb Raider Definitive Survivor Trilogy cover"),
    title: "Tomb Raider: Definitive Survivor Trilogy",
    trailer: "https://www.youtube.com/results?search_query=Tomb+Raider+Definitive+Survivor+Trilogy+trailer",
    trailerId: "JNJk3kGgrAE",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 65, PS5: 65 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    regalo: "no",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Crystal Dynamics, Eidos-Montreal",
    publisher: "Crystal Dynamics",
    descripcionContenido: "La trilogía completa del origen de Lara Croft en un solo producto: Tomb Raider: Definitive Edition, Rise of the Tomb Raider: 20 Year Celebration y Shadow of the Tomb Raider: Definitive Edition, con todos los contenidos definitivos y DLC de cada juego. Decenas de horas de exploración, puzles, sigilo y supervivencia con la reina del adventure.",
    releaseDate: "18 de marzo de 2021",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Tomb Raider Definitive Survivor Trilogy 1"),
      img("Tomb Raider Definitive Survivor Trilogy 2"),
      img("Tomb Raider Definitive Survivor Trilogy 3"),
      img("Tomb Raider Definitive Survivor Trilogy 4"),
      img("Tomb Raider Definitive Survivor Trilogy 5"),
    ],
    portadaUrl: img("Tomb Raider Definitive Survivor Trilogy Portada"),
  },
  {
    id: 118,
    image: img("BioShock 2 Remastered cover"),
    title: "BioShock 2 Remastered",
    trailer: "https://www.youtube.com/results?search_query=BioShock+2+Remastered+trailer",
    trailerId: "YasVqns7AVg",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 18, PS5: 18 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    regalo: "no",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Terror, Shooter",
    pegiRating: "PEGI 18",
    developer: "2K Marin / Blind Squirrel Games",
    publisher: "2K Games",
    descripcionContenido: "El segundo viaje a Rapture remasterizado en alta definición: encarnas a un Sujeto Original y debes proteger a las Little Sister en una ciudad en ruinas. Acción en primera persona con armas en ambas manos y plasmids, el modo Protector de Laboratorio y todo el contenido descargable incluido en el remaster oficial.",
    releaseDate: "15 de septiembre de 2016",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("BioShock 2 Remastered 1"),
      img("BioShock 2 Remastered 2"),
      img("BioShock 2 Remastered 3"),
      img("BioShock 2 Remastered 4"),
      img("BioShock 2 Remastered 5"),
    ],
    portadaUrl: img("BioShock 2 Remastered Portada"),
  },
  {
    id: 119,
    image: img("Far Cry 5 cover"),
    title: "Far Cry 5",
    trailer: "https://www.youtube.com/results?search_query=Far+Cry+5+trailer",
    trailerId: "Kdaoe4hbMso",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 45, PS5: 45 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    regalo: "no",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Shooter, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Ubisoft Montreal",
    publisher: "Ubisoft",
    descripcionContenido: "Viaja a Hope County, Montana, y encabeza la resistencia contra el culto apocalíptico de Joseph Seed y sus hermanos. Un mundo abierto enorme con acción en primera persona, cooperativo en línea, caza, conducción, aviación y combate contra una secta bien armada en la tierra de la libertad.",
    releaseDate: "27 de febrero de 2018",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Far Cry 5 1"),
      img("Far Cry 5 2"),
      img("Far Cry 5 3"),
      img("Far Cry 5 4"),
      img("Far Cry 5 5"),
    ],
    portadaUrl: img("Far Cry 5 Portada"),
  },
  {
    id: 120,
    image: img("Far Cry New Dawn cover"),
    title: "Far Cry New Dawn",
    trailer: "https://www.youtube.com/results?search_query=Far+Cry+New+Dawn+trailer",
    trailerId: "6eLHk2Eug78",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 25, PS5: 25 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    regalo: "no",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Shooter, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Ubisoft Montreal",
    publisher: "Ubisoft",
    descripcionContenido: "Continúa la historia de Hope County 17 años después del apocalipsis de Far Cry 5. En una Montana luminosa y salvaje, enfrenta a los Highwaymen, un bando que saquea la región, con armas fabricadas, asaltos a puestos, construcción de base y cooperativo en línea en un mundo abierto colorido y peligroso.",
    releaseDate: "15 de febrero de 2019",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Far Cry New Dawn 1"),
      img("Far Cry New Dawn 2"),
      img("Far Cry New Dawn 3"),
      img("Far Cry New Dawn 4"),
      img("Far Cry New Dawn 5"),
    ],
    portadaUrl: img("Far Cry New Dawn Portada"),
  },
  {
    id: 121,
    image: img("Unravel Two cover"),
    title: "Unravel Two",
    trailer: "https://www.youtube.com/results?search_query=Unravel+Two+trailer",
    trailerId: "j2TmLrTl6gs",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 5.5, PS5: 5.5 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    regalo: "no",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Puzzle, Plataformas, Aventura",
    pegiRating: "PEGI 3",
    developer: "Coldwood Interactive",
    publisher: "Electronic Arts",
    descripcionContenido: "Únete a dos criaturas de hilo al mismo tiempo y supera desafíos de plataformas y puzles en un viaje por bosques costeros y pueblos pintorescos. Modo para dos jugadores en el mismo mando o en solitario, con una aventura sobre amistad, superación y los lazos que nos unen, del estudio de la saga Unravel.",
    releaseDate: "9 de junio de 2018",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Unravel Two 1"),
      img("Unravel Two 2"),
      img("Unravel Two 3"),
      img("Unravel Two 4"),
      img("Unravel Two 5"),
    ],
    portadaUrl: img("Unravel Two Portada"),
  },
  {
    id: 122,
    image: img("Life is Strange 2 cover"),
    title: "Life is Strange 2",
    trailer: "https://www.youtube.com/results?search_query=Life+is+Strange+2+trailer",
    trailerId: "RQqulifdDrQ",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 35, PS5: 35 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    regalo: "no",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Aventura, Drama, Narrativo",
    pegiRating: "PEGI 18",
    developer: "Dontnod Entertainment",
    publisher: "Square Enix",
    descripcionContenido: "Sigue a Sean y Daniel Diaz en una odisea de miles de kilómetros tras un incidente que los obliga a huir de casa rumbo a México. Cada decisión que tomes moldea la relación entre los hermanos y el poder de Daniel en una aventura narrativa episódica con cinco capítulos, de los creadores de Life is Strange.",
    releaseDate: "3 de diciembre de 2019",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Life is Strange 2 1"),
      img("Life is Strange 2 2"),
      img("Life is Strange 2 3"),
      img("Life is Strange 2 4"),
      img("Life is Strange 2 5"),
    ],
    portadaUrl: img("Life is Strange 2 Portada"),
  },
  {
    id: 123,
    image: img("Tom Clancy's Ghost Recon Breakpoint cover"),
    title: "Tom Clancy's Ghost Recon Breakpoint",
    trailer: "https://www.youtube.com/results?search_query=Ghost+Recon+Breakpoint+trailer",
    trailerId: "BLWt9MQLVgU",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 60, PS5: 60 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    regalo: "no",
    PlystationPlus: "si",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Táctico, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Ubisoft Paris",
    publisher: "Ubisoft",
    descripcionContenido: "Aislado en la isla de Auroa, entra en la piel de un Ghost y caza a tu antiguo compañero Cole D. Walker, líder de los Wolves. Combate táctico en mundo abierto con clases de operador, sigilo, vehículos, campamentos, fabricación de equipo y cooperativo en línea en el universo de Tom Clancy.",
    releaseDate: "4 de octubre de 2019",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
        licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Tom Clancy's Ghost Recon Breakpoint 1"),
      img("Tom Clancy's Ghost Recon Breakpoint 2"),
      img("Tom Clancy's Ghost Recon Breakpoint 3"),
      img("Tom Clancy's Ghost Recon Breakpoint 4"),
      img("Tom Clancy's Ghost Recon Breakpoint 5"),
    ],
    portadaUrl: img("Tom Clancy's Ghost Recon Breakpoint Portada"),
  },
  {
    id: 124,
    image: img("Cyberpunk 2077 cover"),
    title: "Cyberpunk 2077",
    trailer: "https://www.youtube.com/results?search_query=Cyberpunk%202077%20trailer",
    trailerId: "8X2kIfS6fb8",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 71.1, PS5: 56.4 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, RPG, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    descripcionContenido: "Cyberpunk 2077 te sumerge en Night City, una megalópolis obsesionada con el poder, el glamour y la modificación corporal. Encarna a V, un mercenario en busca de un implante único que le permita alcanzar la inmortalidad, y decide cómo forjar tu leyenda entre facciones, implantes y decisiones que cambian la historia.",
    releaseDate: "10 de diciembre de 2020",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 13, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 7, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 12, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 7, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Cyberpunk 2077 1"),
      img("Cyberpunk 2077 2"),
      img("Cyberpunk 2077 3"),
      img("Cyberpunk 2077 4"),
      img("Cyberpunk 2077 5"),
    ],
    portadaUrl: img("Cyberpunk 2077 Portada"),
  },
  {
    id: 126,
    image: img("Dead Island 2 cover"),
    title: "Dead Island 2",
    trailer: "https://www.youtube.com/results?search_query=Dead%20Island%202%20trailer",
    trailerId: "u6Qypoo0a8w",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 19.9, PS5: 48.2 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Terror, Supervivencia, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Dambuster Studios",
    publisher: "Deep Silver",
    descripcionContenido: "Dead Island 2 te lleva a una Los Ángeles invadida por los muertos vivientes. Encarna a uno de los supervivientes inmunes al brote y descubre la verdad detrás de la epidemia mientras combates hordas de zombis con un sistema de combate cuerpo a cuerpo visceral y un mundo abierto lleno de peligros.",
    releaseDate: "21 de abril de 2023",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 12, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 6, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Dead Island 2 1"),
      img("Dead Island 2 2"),
      img("Dead Island 2 3"),
      img("Dead Island 2 4"),
      img("Dead Island 2 5"),
    ],
    portadaUrl: img("Dead Island 2 Portada"),
  },
  {
    id: 127,
    image: ImageData["Injustice Gods Among Us cover"],
    title: "Injustice: Gods Among Us (Con todos los DLC)",
    trailer: "https://www.youtube.com/results?search_query=Injustice%3A%20Gods%20Among%20Us%20trailer",
    trailerId: "l27-3NJqpiA",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 24, PS5: 24 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Todos los DLCs",
    ListadaDlcPs5: "Todos los DLCs",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción",
    pegiRating: "PEGI 16",
    developer: "NetherRealm Studios",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Injustice: Gods Among Us con todos los DLC incluidos. Desdibuja la línea entre el bien y el mal en una épica batalla de superhéroes y villanos del universo de DC Comics, con un amplio elenco de personajes, escenarios interactivos y todo el contenido adicional desbloqueado.",
    releaseDate: "16 de abril de 2013",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 7, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Injustice Gods Among Us 1"],
      ImageData["Injustice Gods Among Us 2"],
      ImageData["Injustice Gods Among Us 3"],
      ImageData["Injustice Gods Among Us 4"],
      ImageData["Injustice Gods Among Us 5"],
    ],
    portadaUrl: ImageData["Injustice Gods Among Us Portada"],
  },
  {
    id: 128,
    image: img("LEGO Marvel's Avengers cover"),
    title: "LEGO Marvel Avengers",
    trailer: "https://www.youtube.com/results?search_query=LEGO%20Marvel%20Avengers%20trailer",
    trailerId: "FJrGmo_BEXY",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 8, PS4: 16, PS5: 16 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Cooperativo",
    pegiRating: "PEGI 7",
    developer: "TT Games",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Los Vengadores llegan al mundo LEGO. Revive las historias de las películas de Marvel mientras controlas a Iron Man, Capitán América, Thor, Hulk, Viuda Negra y muchos más en una aventura llena de acción, humor y cooperativo para dos jugadores.",
    releaseDate: "27 de enero de 2016",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: { price: 5, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 3, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 5, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 3, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("LEGO Marvel's Avengers 1"),
      img("LEGO Marvel's Avengers 2"),
      img("LEGO Marvel's Avengers 3"),
      img("LEGO Marvel's Avengers 4"),
      img("LEGO Marvel's Avengers 5"),
    ],
    portadaUrl: img("LEGO Marvel's Avengers Portada"),
  },
  {
    id: 129,
    image: ImageData["Dragon Ball Xenoverse cover"],
    title: "Dragon Ball Xenoverse (Con todos los DLC)",
    trailer: "https://www.youtube.com/results?search_query=Dragon%20Ball%20Xenoverse%20trailer",
    trailerId: "2iBqy2uUOz0",
    Lenguaje: "Español",
    platforms: "PS3, PS4, PS5",
    sizes: { PS3: 8, PS4: 12, PS5: 12 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Todos los DLCs",
    ListadaDlcPs5: "Todos los DLCs",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción, RPG",
    pegiRating: "PEGI 12",
    developer: "Dimps",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "Dragon Ball Xenoverse con todos los DLC incluidos. Crea tu propio guerrero, viaja en el tiempo junto a Trunks y corrige los cambios de la historia de Dragon Ball. Incluye todos los personajes, trajes, misiones y contenido adicional del Season Pass.",
    releaseDate: "24 de febrero de 2015",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: 'no'
        },
      },
      PS4: {
        Principal: { price: 11, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 6, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 12, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 6, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Dragon Ball Xenoverse 1"],
      ImageData["Dragon Ball Xenoverse 2"],
      ImageData["Dragon Ball Xenoverse 3"],
      ImageData["Dragon Ball Xenoverse 4"],
      ImageData["Dragon Ball Xenoverse 5"],
    ],
    portadaUrl: ImageData["Dragon Ball Xenoverse Portada"],
  },
  {
    id: 130,
    image: ImageData["Call of Duty Black Ops 3 cover"],
    title: "Call of Duty: Black Ops 3 (Incluye DLC)",
    trailer: "https://www.youtube.com/results?search_query=Call%20of%20Duty%3A%20Black%20Ops%203%20trailer",
    trailerId: "qAUYNIDEJ6o",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 115, PS5: 115 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Incluye DLC",
    ListadaDlcPs5: "Incluye DLC",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Shooter",
    pegiRating: "PEGI 18",
    developer: "Treyarch",
    publisher: "Activision",
    descripcionContenido: "Call of Duty: Black Ops 3 incluye DLC. Adéntrate en un futuro oscuro y retorcido en este shooter en primera persona, con campaña cooperativa, multijugador completo y el aclamado modo Zombies. Esta edición añade contenido adicional con mapas y extras.",
    releaseDate: "6 de noviembre de 2015",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 4, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Call of Duty Black Ops 3 1"],
      ImageData["Call of Duty Black Ops 3 2"],
      ImageData["Call of Duty Black Ops 3 3"],
      ImageData["Call of Duty Black Ops 3 4"],
      ImageData["Call of Duty Black Ops 3 5"],
    ],
    portadaUrl: ImageData["Call of Duty Black Ops 3 Portada"],
  },
  {
    id: 131,
    image: ImageData["Mortal Kombat 11 cover"],
    title: "Mortal Kombat 11 (Con DLC)",
    trailer: "https://www.youtube.com/results?search_query=Mortal%20Kombat%2011%20trailer",
    trailerId: "UoTams2yc0s",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 70.1, PS5: 100 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Incluye DLC",
    ListadaDlcPs5: "Incluye DLC",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción",
    pegiRating: "PEGI 18",
    developer: "NetherRealm Studios",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Mortal Kombat 11 con DLC incluido. Disfruta de la experiencia completa de lucha con variantes de personajes, personalización de luchadores y todo el contenido adicional que amplía el plantel y los modos de juego.",
    releaseDate: "23 de abril de 2019",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 4, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 5, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 2, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Mortal Kombat 11 1"],
      ImageData["Mortal Kombat 11 2"],
      ImageData["Mortal Kombat 11 3"],
      ImageData["Mortal Kombat 11 4"],
      ImageData["Mortal Kombat 11 5"],
    ],
    portadaUrl: ImageData["Mortal Kombat 11 Portada"],
  },
  {
    id: 132,
    image: img("Need for Speed Heat cover"),
    title: "Need for Speed Heat (Con DLC)",
    trailer: "https://www.youtube.com/results?search_query=Need%20for%20Speed%20Heat%20trailer",
    trailerId: "9ewiJJe_nYI",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 38, PS5: 38 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "Incluye DLC",
    ListadaDlcPs5: "Incluye DLC",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Carreras, Acción, Mundo abierto",
    pegiRating: "PEGI 12",
    developer: "Criterion Games",
    publisher: "Electronic Arts",
    descripcionContenido: "Need for Speed Heat con DLC incluido. Corre de día en pruebas legales y de noche en carreras ilegales contra la policía de Palm City. Personaliza más de 100 autos reales, une tu crew y domina la ciudad abierta con contenido adicional.",
    releaseDate: "8 de noviembre de 2019",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 6, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 3, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 6, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 3, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      ImageData["Need for Speed Heat 1"],
      ImageData["Need for Speed Heat 2"],
      ImageData["Need for Speed Heat 3"],
      ImageData["Need for Speed Heat 4"],
      ImageData["Need for Speed Heat 5"],
    ],
    portadaUrl: ImageData["Need for Speed Heat Portada"],
  },
  {
    id: 133,
    image: img("Dying Light The Following - Enhanced Edition cover"),
    title: "Dying Light The Following - Enhanced Edition",
    trailer: "https://www.youtube.com/results?search_query=Dying%20Light%20trailer",
    trailerId: "CWX6DbAMTR4",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 30, PS5: 30 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Supervivencia, Horror, Mundo Abierto, RPG",
    pegiRating: "PEGI 18",
    developer: "Techland",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "Dying Light The Following - Enhanced Edition es la versión mejorada del juego de supervivencia y horror en primera persona ambientado en una ciudad postapocalíptica invadida por zombis. Durante el día explora y saquea suministros; al caer la noche, los infectados se vuelven más peligrosos. Incluye mejoras y contenido adicional de la edición Enhanced.",
    releaseDate: "27 de enero de 2015",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 14, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 8, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 16, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 8, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Dying Light The Following - Enhanced Edition 1"),
      img("Dying Light The Following - Enhanced Edition 2"),
      img("Dying Light The Following - Enhanced Edition 3"),
      img("Dying Light The Following - Enhanced Edition 4"),
      img("Dying Light The Following - Enhanced Edition 5"),
    ],
    portadaUrl: img("Dying Light The Following - Enhanced Edition Portada"),
  },
  {
    id: 134,
    image: img("Moss VR cover"),
    title: "Moss VR",
    trailer: "https://www.youtube.com/results?search_query=Moss%20PSVR%20trailer",
    trailerId: "Hbsfgsncdzw",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 10, PS5: 10 },
    price: "$0",
    stock: "si",
    nuevo: "no",
    Oculto: "si",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Aventura, Plataformas, Puzles, Realidad Virtual",
    pegiRating: "PEGI 7",
    developer: "Polyarc",
    publisher: "Polyarc",
    descripcionContenido: "Moss VR es una aventura de puzles y acción en realidad virtual donde acompañas a Quill, una pequeña ratoncita, en un viaje épico para salvar a su tío. Explora mundos de cuento, resuelve puzles y combate enemigos en una historia llena de magia.",
    releaseDate: "27 de febrero de 2018",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Moss VR 1"),
      img("Moss VR 2"),
      img("Moss VR 3"),
      img("Moss VR 4"),
      img("Moss VR 5"),
    ],
    portadaUrl: img("Moss VR Portada"),
  },

  // ==========================================================
  //  PRAGMATA · HASTA EL 7 DE ENERO DE 2027
  //  Solo licencia Principal PS5.
  // ==========================================================
  {
    id: 135,
    image: img("PRAGMATA cover"),
    title: "PRAGMATA",
    trailer: "https://www.youtube.com/results?search_query=PRAGMATA+official+trailer",
    trailerId: "oncaa_fMsyw",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 33.5 },
    price: "$40",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "25%",
    discountDate: "2027-01-07",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Ciencia ficción, Aventura",
    pegiRating: "PEGI 16",
    developer: "Capcom",
    publisher: "Capcom",
    descripcionContenido: "PRAGMATA es una aventura de acción y ciencia ficción ambientada en un futuro cercano. Hugh, un astronauta, y Diana, una androide con poderes especiales, deberán colaborar para sobrevivir en una estación espacial hostil, combinando combates, hackeo y puzles en una experiencia única.",
    releaseDate: "24 de abril de 2026",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Principal: { price: 40, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("PRAGMATA 1"),
      img("PRAGMATA 2"),
      img("PRAGMATA 3"),
      img("PRAGMATA 4"),
      img("PRAGMATA 5"),
    ],
    portadaUrl: img("PRAGMATA Portada"),
  },

  // ==========================================================
  //  NBA 2K27 · HASTA EL 7 DE ENERO DE 2027
  //  Solo licencia Principal PS5.
  // ==========================================================
  {
    id: 136,
    image: img("NBA 2K27 cover"),
    title: "NBA 2K27",
    trailer: "https://www.youtube.com/results?search_query=NBA+2K27+official+trailer",
    trailerId: "vQ2jNNbh1TU",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 110 },
    price: "$30",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "25%",
    discountDate: "2027-01-07",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Deportes, Simulación",
    pegiRating: "PEGI 3",
    developer: "Visual Concepts",
    publisher: "2K Sports",
    descripcionContenido: "NBA 2K27 continúa la saga de baloncesto más reconocida con gráficos de nueva generación, controles refinados y una simulación más realista. Disfruta de MyCAREER, MyTEAM y partidos online con las plantillas y estrellas de la temporada.",
    releaseDate: "4 de septiembre de 2026",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Principal: { price: 30, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("NBA 2K27 1"),
      img("NBA 2K27 2"),
      img("NBA 2K27 3"),
      img("NBA 2K27 4"),
      img("NBA 2K27 5"),
    ],
    portadaUrl: img("NBA 2K27 Portada"),
  },

  // ==========================================================
  //  007 FIRST LIGHT · HASTA EL 7 DE ENERO DE 2027
  //  Solo licencia Secundaria PS5.
  // ==========================================================
  {
    id: 137,
    image: img("007 First Light cover"),
    title: "007 First Light",
    trailer: "https://www.youtube.com/results?search_query=007+First+Light+official+trailer",
    trailerId: "gDvbGANDH4E",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 50.8 },
    price: "$30",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "25%",
    discountDate: "2027-01-07",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Espionaje",
    pegiRating: "PEGI 16",
    developer: "IO Interactive",
    publisher: "IO Interactive",
    descripcionContenido: "007 First Light narra los orígenes de James Bond como agente del MI6. Con una mezcla de acción, sigilo, conducción e investigación, encarna a un joven Bond en su primera gran misión para obtener el estatus de licencia para matar.",
    releaseDate: "27 de marzo de 2026",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Secundaria: { price: 30, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("007 First Light 1"),
      img("007 First Light 2"),
      img("007 First Light 3"),
      img("007 First Light 4"),
      img("007 First Light 5"),
    ],
    portadaUrl: img("007 First Light Portada"),
  },

  // ==========================================================
  //  CALL OF DUTY: BLACK OPS 7 · HASTA EL 7 DE ENERO DE 2027
  //  Solo licencia Secundaria PS4 y PS5.
  // ==========================================================
  {
    id: 138,
    image: img("Call of Duty Black Ops 7 cover"),
    title: "Call of Duty: Black Ops 7",
    trailer: "https://www.youtube.com/results?search_query=Call+of+Duty+Black+Ops+7+official+trailer",
    trailerId: "9txkGBj_trg",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 62, PS5: 96.7 },
    price: "$30",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "25%",
    discountDate: "2027-01-07",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Shooter, Primera persona",
    pegiRating: "PEGI 18",
    developer: "Treyarch",
    publisher: "Activision",
    descripcionContenido: "Call of Duty: Black Ops 7 lleva la subserie a una nueva era con una campaña cooperativa, multijugador de ritmo intenso y el regreso de Zombies. Combates de disparos modernos, personalización de armas y acción de primera persona.",
    releaseDate: "14 de noviembre de 2025",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Secundaria: { price: 30, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
      PS5: {
        Secundaria: { price: 32, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("Call of Duty Black Ops 7 1"),
      img("Call of Duty Black Ops 7 2"),
      img("Call of Duty Black Ops 7 3"),
      img("Call of Duty Black Ops 7 4"),
      img("Call of Duty Black Ops 7 5"),
    ],
    portadaUrl: img("Call of Duty Black Ops 7 Portada"),
  },

  // ==========================================================
  //  GRAND THEFT AUTO: THE TRILOGY · HASTA EL 7 DE ENERO DE 2027
  //  Solo licencia Secundaria PS4 y PS5.
  // ==========================================================
  {
    id: 139,
    image: img("Grand Theft Auto The Trilogy cover"),
    title: "Grand Theft Auto: The Trilogy",
    trailer: "https://www.youtube.com/results?search_query=Grand+Theft+Auto+The+Trilogy+official+trailer",
    trailerId: "mtyOXKB0M5o",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 35, PS5: 38.7 },
    price: "$16",
    stock: "si",
    nuevo: "si",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "25%",
    discountDate: "2027-01-07",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo Abierto",
    pegiRating: "PEGI 18",
    developer: "Grove Street Games",
    publisher: "Rockstar Games",
    descripcionContenido: "Grand Theft Auto: The Trilogy reúne Grand Theft Auto III, Vice City y San Andreas con mejoras visuales y de control. Tres clásicos de mundo abierto con sus historias, personajes y bandas sonoras inolvidables, ahora con controles actualizados.",
    releaseDate: "11 de noviembre de 2021",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {
        Secundaria: { price: 16, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
      PS5: {
        Secundaria: { price: 18, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'si' },
      },
    },
    fotos: [
      img("Grand Theft Auto The Trilogy 1"),
      img("Grand Theft Auto The Trilogy 2"),
      img("Grand Theft Auto The Trilogy 3"),
      img("Grand Theft Auto The Trilogy 4"),
      img("Grand Theft Auto The Trilogy 5"),
    ],
    portadaUrl: img("Grand Theft Auto The Trilogy Portada"),
  },

  // ==========================================================
  //  MORTAL KOMBAT 1 · CARD SIN OFERTA POR EL MOMENTO
  // ==========================================================
  {
    id: 140,
    image: img("Mortal Kombat 1 cover"),
    title: "Mortal Kombat 1",
    trailer: "https://www.youtube.com/results?search_query=Mortal+Kombat+1+official+trailer",
    trailerId: "UZ6eFEjFfJ0",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 114.4 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Lucha, Acción",
    pegiRating: "PEGI 18",
    developer: "NetherRealm Studios",
    publisher: "Warner Bros. Games",
    descripcionContenido: "Mortal Kombat 1 reinventa la saga con un nuevo universo, un sistema de lucha remodelado y el modo Invasiones. Elige entre un amplio plantel de luchadores y disfruta de fatalities, brutalities y una historia cinematográfica.",
    releaseDate: "19 de septiembre de 2023",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Mortal Kombat 1 1"),
      img("Mortal Kombat 1 2"),
      img("Mortal Kombat 1 3"),
      img("Mortal Kombat 1 4"),
      img("Mortal Kombat 1 5"),
    ],
    portadaUrl: img("Mortal Kombat 1 Portada"),
  },

  // ==========================================================
  //  BORDERLANDS 4 · CARD SIN OFERTA POR EL MOMENTO
  // ==========================================================
  {
    id: 141,
    image: img("Borderlands 4 cover"),
    title: "Borderlands 4",
    trailer: "https://www.youtube.com/results?search_query=Borderlands+4+official+trailer",
    trailerId: "NtSRtcXcCnk",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 28.2 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Shooter, Rol",
    pegiRating: "PEGI 18",
    developer: "Gearbox Software",
    publisher: "2K Games",
    descripcionContenido: "Borderlands 4 te lleva a Kairos, un mundo peligroso gobernado por un tirano. Disfruta de los clásicos disparos con botín, millones de armas generadas y cooperación para hasta cuatro jugadores en una nueva aventura de la saga.",
    releaseDate: "12 de septiembre de 2025",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Borderlands 4 1"),
      img("Borderlands 4 2"),
      img("Borderlands 4 3"),
      img("Borderlands 4 4"),
      img("Borderlands 4 5"),
    ],
    portadaUrl: img("Borderlands 4 Portada"),
  },

  // ==========================================================
  //  SILENT HILL 2 · CARD SIN OFERTA POR EL MOMENTO
  // ==========================================================
  {
    id: 142,
    image: img("Silent Hill 2 cover"),
    title: "Silent Hill 2",
    trailer: "https://www.youtube.com/results?search_query=Silent+Hill+2+official+trailer",
    trailerId: "M_WNxWctGsk",
    Lenguaje: "Español",
    platforms: "PS5",
    sizes: { PS5: 50.5 },
    price: "$0",
    stock: "no",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Terror, Supervivencia, Aventura",
    pegiRating: "PEGI 18",
    developer: "Bloober Team",
    publisher: "Konami",
    descripcionContenido: "Remake del clásico de terror psicológico. James Sunderland regresa a Silent Hill tras recibir una carta de su esposa fallecida. Explora la niebla, resuelve puzles y enfrenta criaturas inquietantes en una historia de culpa y redención.",
    releaseDate: "8 de octubre de 2024",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS3: {},
      PS4: {},
      PS5: {
        Principal: { price: 0, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
        Secundaria: { price: 0, description: 'Licencia Secundaria es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Silent Hill 2 1"),
      img("Silent Hill 2 2"),
      img("Silent Hill 2 3"),
      img("Silent Hill 2 4"),
      img("Silent Hill 2 5"),
    ],
    portadaUrl: img("Silent Hill 2 Portada"),
  },
  // ========================================================== 
  //  FIFA 16 ? PS3 ? $1
  // ==========================================================
  {
    id: 143,
    image: img("FIFA 16" + " cover"),
    title: "FIFA 16",
    trailer: "https://www.youtube.com/results?search_query=FIFA%2016%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "FIFA 16 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("FIFA 16" + " Portada"),
  },
  // ========================================================== 
  //  BATTLEFIELD 4 + HARDLINE + BATMAN: ARKHAM ORIGINS ? PS3 ? $1
  // ==========================================================
  {
    id: 144,
    image: img("Battlefield 4 + Hardline + Batman: Arkham Origins" + " cover"),
    title: "Battlefield 4 + Hardline + Batman: Arkham Origins",
    trailer: "https://www.youtube.com/results?search_query=Battlefield%204%20%2B%20Hardline%20%2B%20Batman%3A%20Arkham%20Origins%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 38 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Battlefield 4 + Hardline + Batman: Arkham Origins para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Battlefield 4 + Hardline + Batman: Arkham Origins" + " Portada"),
  },
  // ========================================================== 
  //  GAME OF THRONES (6 EPISODIOS DE TELLTALE) ? PS3 ? $1
  // ==========================================================
  {
    id: 145,
    image: img("Game of Thrones (6 episodios de Telltale)" + " cover"),
    title: "Game of Thrones (6 episodios de Telltale)",
    trailer: "https://www.youtube.com/results?search_query=Game%20of%20Thrones%20(6%20episodios%20de%20Telltale)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 7 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Game of Thrones (6 episodios de Telltale) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Game of Thrones (6 episodios de Telltale)" + " Portada"),
  },
  // ========================================================== 
  //  PES 17 ? PS3 ? $1
  // ==========================================================
  {
    id: 146,
    image: img("PES 17" + " cover"),
    title: "PES 17",
    trailer: "https://www.youtube.com/results?search_query=PES%2017%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "PES 17 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("PES 17" + " Portada"),
  },
  // ========================================================== 
  //  SAINT SEIYA: SOLDIERS' SOUL ? PS3 ? $1
  // ==========================================================
  {
    id: 147,
    image: img("Saint Seiya: Soldiers' Soul" + " cover"),
    title: "Saint Seiya: Soldiers' Soul",
    trailer: "https://www.youtube.com/results?search_query=Saint%20Seiya%3A%20Soldiers'%20Soul%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 6 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Saint Seiya: Soldiers' Soul para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Saint Seiya: Soldiers' Soul" + " Portada"),
  },
  // ========================================================== 
  //  FAR CRY 3 + FAR CRY 4 ? PS3 ? $1
  // ==========================================================
  {
    id: 148,
    image: img("Far Cry 3 + Far Cry 4" + " cover"),
    title: "Far Cry 3 + Far Cry 4",
    trailer: "https://www.youtube.com/results?search_query=Far%20Cry%203%20%2B%20Far%20Cry%204%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 16 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Far Cry 3 + Far Cry 4 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Far Cry 3 + Far Cry 4" + " Portada"),
  },
  // ========================================================== 
  //  CRASH TEAM RACING ? PS3 ? $1
  // ==========================================================
  {
    id: 149,
    image: img("Crash Team Racing" + " cover"),
    title: "Crash Team Racing",
    trailer: "https://www.youtube.com/results?search_query=Crash%20Team%20Racing%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 0.5 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Crash Team Racing para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Crash Team Racing" + " Portada"),
  },
  // ========================================================== 
  //  CRASH BANDICOOT 2 + CRASH BANDICOOT 3 + CRASH TEAM RACING ? PS3 ? $1
  // ==========================================================
  {
    id: 150,
    image: img("Crash Bandicoot 2 + Crash Bandicoot 3 + Crash Team Racing" + " cover"),
    title: "Crash Bandicoot 2 + Crash Bandicoot 3 + Crash Team Racing",
    trailer: "https://www.youtube.com/results?search_query=Crash%20Bandicoot%202%20%2B%20Crash%20Bandicoot%203%20%2B%20Crash%20Team%20Racing%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 1 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Crash Bandicoot 2 + Crash Bandicoot 3 + Crash Team Racing para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Crash Bandicoot 2 + Crash Bandicoot 3 + Crash Team Racing" + " Portada"),
  },
  // ========================================================== 
  //  NARUTO SHIPPUDEN: ULTIMATE NINJA STORM REVOLUTION ? PS3 ? $1
  // ==========================================================
  {
    id: 151,
    image: img("Naruto Shippuden: Ultimate Ninja Storm Revolution" + " cover"),
    title: "Naruto Shippuden: Ultimate Ninja Storm Revolution",
    trailer: "https://www.youtube.com/results?search_query=Naruto%20Shippuden%3A%20Ultimate%20Ninja%20Storm%20Revolution%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Naruto Shippuden: Ultimate Ninja Storm Revolution para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Naruto Shippuden: Ultimate Ninja Storm Revolution" + " Portada"),
  },
  // ========================================================== 
  //  SAGA BATMAN (ARKHAM ASYLUM + ARKHAM CITY + ARKHAM ORIGINS) ? PS3 ? $1
  // ==========================================================
  {
    id: 152,
    image: img("Saga Batman (Arkham Asylum + Arkham City + Arkham Origins)" + " cover"),
    title: "Saga Batman (Arkham Asylum + Arkham City + Arkham Origins)",
    trailer: "https://www.youtube.com/results?search_query=Saga%20Batman%20(Arkham%20Asylum%20%2B%20Arkham%20City%20%2B%20Arkham%20Origins)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 32 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Saga Batman (Arkham Asylum + Arkham City + Arkham Origins) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Saga Batman (Arkham Asylum + Arkham City + Arkham Origins)" + " Portada"),
  },
  // ========================================================== 
  //  CRASH BANDICOOT TRILOGY + CRASH TEAM RACING ? PS3 ? $1
  // ==========================================================
  {
    id: 153,
    image: img("Crash Bandicoot Trilogy + Crash Team Racing" + " cover"),
    title: "Crash Bandicoot Trilogy + Crash Team Racing",
    trailer: "https://www.youtube.com/results?search_query=Crash%20Bandicoot%20Trilogy%20%2B%20Crash%20Team%20Racing%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 2 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Crash Bandicoot Trilogy + Crash Team Racing para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Crash Bandicoot Trilogy + Crash Team Racing" + " Portada"),
  },
  // ========================================================== 
  //  CALL OF DUTY: BLACK OPS II - SEASON PASS ? PS3 ? $1
  // ==========================================================
  {
    id: 154,
    image: img("Call of Duty: Black Ops II - Season Pass" + " cover"),
    title: "Call of Duty: Black Ops II - Season Pass",
    trailer: "https://www.youtube.com/results?search_query=Call%20of%20Duty%3A%20Black%20Ops%20II%20-%20Season%20Pass%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 7 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Call of Duty: Black Ops II - Season Pass para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Call of Duty: Black Ops II - Season Pass" + " Portada"),
  },
  // ========================================================== 
  //  SNIPER ELITE III CON DLC ? PS3 ? $1
  // ==========================================================
  {
    id: 155,
    image: img("Sniper Elite III con DLC" + " cover"),
    title: "Sniper Elite III con DLC",
    trailer: "https://www.youtube.com/results?search_query=Sniper%20Elite%20III%20con%20DLC%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 7 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Sniper Elite III con DLC para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Sniper Elite III con DLC" + " Portada"),
  },
  // ========================================================== 
  //  SONIC & ALL-STARS RACING TRANSFORMED ? PS3 ? $1
  // ==========================================================
  {
    id: 156,
    image: img("Sonic & All-Stars Racing Transformed" + " cover"),
    title: "Sonic & All-Stars Racing Transformed",
    trailer: "https://www.youtube.com/results?search_query=Sonic%20%26%20All-Stars%20Racing%20Transformed%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 6 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Sonic & All-Stars Racing Transformed para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Sonic & All-Stars Racing Transformed" + " Portada"),
  },
  // ========================================================== 
  //  BIOSHOCK 1 + 2 + INFINITE ? PS3 ? $1
  // ==========================================================
  {
    id: 157,
    image: img("BioShock 1 + 2 + Infinite" + " cover"),
    title: "BioShock 1 + 2 + Infinite",
    trailer: "https://www.youtube.com/results?search_query=BioShock%201%20%2B%202%20%2B%20Infinite%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 30 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "BioShock 1 + 2 + Infinite para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("BioShock 1 + 2 + Infinite" + " Portada"),
  },
  // ========================================================== 
  //  CASTLEVANIA: LORDS OF SHADOW 2 ? PS3 ? $1
  // ==========================================================
  {
    id: 158,
    image: img("Castlevania: Lords of Shadow 2" + " cover"),
    title: "Castlevania: Lords of Shadow 2",
    trailer: "https://www.youtube.com/results?search_query=Castlevania%3A%20Lords%20of%20Shadow%202%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 5 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Castlevania: Lords of Shadow 2 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Castlevania: Lords of Shadow 2" + " Portada"),
  },
  // ========================================================== 
  //  THE WALKING DEAD: SEASON TWO + MICHONNE ? PS3 ? $1
  // ==========================================================
  {
    id: 159,
    image: img("The Walking Dead: Season Two + Michonne" + " cover"),
    title: "The Walking Dead: Season Two + Michonne",
    trailer: "https://www.youtube.com/results?search_query=The%20Walking%20Dead%3A%20Season%20Two%20%2B%20Michonne%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 6 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "The Walking Dead: Season Two + Michonne para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("The Walking Dead: Season Two + Michonne" + " Portada"),
  },
  // ========================================================== 
  //  GOD OF WAR COLLECTION ? PS3 ? $1
  // ==========================================================
  {
    id: 160,
    image: img("God of War Collection" + " cover"),
    title: "God of War Collection",
    trailer: "https://www.youtube.com/results?search_query=God%20of%20War%20Collection%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 17 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "God of War Collection para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("God of War Collection" + " Portada"),
  },
  // ========================================================== 
  //  THE LAST OF US ? PS3 ? $1
  // ==========================================================
  {
    id: 161,
    image: img("The Last of Us" + " cover"),
    title: "The Last of Us",
    trailer: "https://www.youtube.com/results?search_query=The%20Last%20of%20Us%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 28 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "The Last of Us para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("The Last of Us" + " Portada"),
  },
  // ========================================================== 
  //  PACK RESIDENT EVIL ? PS3 ? $1
  // ==========================================================
  {
    id: 162,
    image: img("Pack Resident Evil" + " cover"),
    title: "Pack Resident Evil",
    trailer: "https://www.youtube.com/results?search_query=Pack%20Resident%20Evil%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 26 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Pack Resident Evil para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Pack Resident Evil" + " Portada"),
  },
  // ========================================================== 
  //  DEMON'S SOULS ? PS3 ? $1
  // ==========================================================
  {
    id: 163,
    image: img("Demon's Souls" + " cover"),
    title: "Demon's Souls",
    trailer: "https://www.youtube.com/results?search_query=Demon's%20Souls%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Demon's Souls para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Demon's Souls" + " Portada"),
  },
  // ========================================================== 
  //  MIRROR'S EDGE ? PS3 ? $1
  // ==========================================================
  {
    id: 164,
    image: img("Mirror's Edge" + " cover"),
    title: "Mirror's Edge",
    trailer: "https://www.youtube.com/results?search_query=Mirror's%20Edge%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 5 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Mirror's Edge para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Mirror's Edge" + " Portada"),
  },
  // ========================================================== 
  //  UNCHARTED 1 + 2 (CON DLC) ? PS3 ? $1
  // ==========================================================
  {
    id: 165,
    image: img("Uncharted 1 + 2 (con DLC)" + " cover"),
    title: "Uncharted 1 + 2 (con DLC)",
    trailer: "https://www.youtube.com/results?search_query=Uncharted%201%20%2B%202%20(con%20DLC)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 42 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Uncharted 1 + 2 (con DLC) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Uncharted 1 + 2 (con DLC)" + " Portada"),
  },
  // ========================================================== 
  //  KILLER IS DEAD ? PS3 ? $1
  // ==========================================================
  {
    id: 166,
    image: img("Killer Is Dead" + " cover"),
    title: "Killer Is Dead",
    trailer: "https://www.youtube.com/results?search_query=Killer%20Is%20Dead%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 6 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Killer Is Dead para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Killer Is Dead" + " Portada"),
  },
  // ========================================================== 
  //  DEAD ISLAND + RIPTIDE (CON DLC) ? PS3 ? $1
  // ==========================================================
  {
    id: 167,
    image: img("Dead Island + Riptide (con DLC)" + " cover"),
    title: "Dead Island + Riptide (con DLC)",
    trailer: "https://www.youtube.com/results?search_query=Dead%20Island%20%2B%20Riptide%20(con%20DLC)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Dead Island + Riptide (con DLC) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Dead Island + Riptide (con DLC)" + " Portada"),
  },
  // ========================================================== 
  //  MLB THE SHOW 16 ? PS3 ? $1
  // ==========================================================
  {
    id: 168,
    image: img("MLB The Show 16" + " cover"),
    title: "MLB The Show 16",
    trailer: "https://www.youtube.com/results?search_query=MLB%20The%20Show%2016%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 21 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "MLB The Show 16 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("MLB The Show 16" + " Portada"),
  },
  // ========================================================== 
  //  BATTLEFIELD 4 (TODOS LOS DLC) ? PS3 ? $1
  // ==========================================================
  {
    id: 169,
    image: img("Battlefield 4 (todos los DLC)" + " cover"),
    title: "Battlefield 4 (todos los DLC)",
    trailer: "https://www.youtube.com/results?search_query=Battlefield%204%20(todos%20los%20DLC)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 24 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Battlefield 4 (todos los DLC) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Battlefield 4 (todos los DLC)" + " Portada"),
  },
  // ========================================================== 
  //  GOD OF WAR + GOD OF WAR II (EN ESPAÑOL) ? PS3 ? $1
  // ==========================================================
  {
    id: 170,
    image: img("God of War + God of War II (en español)" + " cover"),
    title: "God of War + God of War II (en español)",
    trailer: "https://www.youtube.com/results?search_query=God%20of%20War%20%2B%20God%20of%20War%20II%20(en%20espa%C3%B1ol)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 17 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "God of War + God of War II (en español) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("God of War + God of War II (en español)" + " Portada"),
  },
  // ========================================================== 
  //  LITTLEBIGPLANET 3 ? PS3 ? $1
  // ==========================================================
  {
    id: 171,
    image: img("LittleBigPlanet 3" + " cover"),
    title: "LittleBigPlanet 3",
    trailer: "https://www.youtube.com/results?search_query=LittleBigPlanet%203%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "LittleBigPlanet 3 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("LittleBigPlanet 3" + " Portada"),
  },
  // ========================================================== 
  //  TOMB RAIDER ? PS3 ? $1
  // ==========================================================
  {
    id: 172,
    image: img("Tomb Raider" + " cover"),
    title: "Tomb Raider",
    trailer: "https://www.youtube.com/results?search_query=Tomb%20Raider%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 10 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Tomb Raider para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Tomb Raider" + " Portada"),
  },
  // ========================================================== 
  //  MEDAL OF HONOR: FRONTLINE (INCLUYE DLC DE BO1 + BO2) ? PS3 ? $1
  // ==========================================================
  {
    id: 173,
    image: img("Medal of Honor: Frontline (incluye DLC de BO1 + BO2)" + " cover"),
    title: "Medal of Honor: Frontline (incluye DLC de BO1 + BO2)",
    trailer: "https://www.youtube.com/results?search_query=Medal%20of%20Honor%3A%20Frontline%20(incluye%20DLC%20de%20BO1%20%2B%20BO2)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 18 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Medal of Honor: Frontline (incluye DLC de BO1 + BO2) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Medal of Honor: Frontline (incluye DLC de BO1 + BO2)" + " Portada"),
  },
  // ========================================================== 
  //  DEAD SPACE 3 ? PS3 ? $1
  // ==========================================================
  {
    id: 174,
    image: img("Dead Space 3" + " cover"),
    title: "Dead Space 3",
    trailer: "https://www.youtube.com/results?search_query=Dead%20Space%203%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 11 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Dead Space 3 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Dead Space 3" + " Portada"),
  },
  // ========================================================== 
  //  BEYOND: TWO SOULS (EN ESPAÑOL) ? PS3 ? $1
  // ==========================================================
  {
    id: 175,
    image: img("Beyond: Two Souls (en español)" + " cover"),
    title: "Beyond: Two Souls (en español)",
    trailer: "https://www.youtube.com/results?search_query=Beyond%3A%20Two%20Souls%20(en%20espa%C3%B1ol)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 28 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Beyond: Two Souls (en español) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Beyond: Two Souls (en español)" + " Portada"),
  },
  // ========================================================== 
  //  CALL OF DUTY: BLACK OPS II ? PS3 ? $1
  // ==========================================================
  {
    id: 176,
    image: img("Call of Duty: Black Ops II" + " cover"),
    title: "Call of Duty: Black Ops II",
    trailer: "https://www.youtube.com/results?search_query=Call%20of%20Duty%3A%20Black%20Ops%20II%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 17 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Call of Duty: Black Ops II para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Call of Duty: Black Ops II" + " Portada"),
  },
  // ========================================================== 
  //  DIABLO III: REAPER OF SOULS ? PS3 ? $1
  // ==========================================================
  {
    id: 177,
    image: img("Diablo III: Reaper of Souls" + " cover"),
    title: "Diablo III: Reaper of Souls",
    trailer: "https://www.youtube.com/results?search_query=Diablo%20III%3A%20Reaper%20of%20Souls%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 16 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Diablo III: Reaper of Souls para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Diablo III: Reaper of Souls" + " Portada"),
  },
  // ========================================================== 
  //  JUST DANCE 2018 ? PS3 ? $1
  // ==========================================================
  {
    id: 178,
    image: img("Just Dance 2018" + " cover"),
    title: "Just Dance 2018",
    trailer: "https://www.youtube.com/results?search_query=Just%20Dance%202018%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 9 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Just Dance 2018 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Just Dance 2018" + " Portada"),
  },
  // ========================================================== 
  //  PES 18 ? PS3 ? $1
  // ==========================================================
  {
    id: 179,
    image: img("PES 18" + " cover"),
    title: "PES 18",
    trailer: "https://www.youtube.com/results?search_query=PES%2018%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "PES 18 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("PES 18" + " Portada"),
  },
  // ========================================================== 
  //  WATCH DOGS ? PS3 ? $1
  // ==========================================================
  {
    id: 180,
    image: img("Watch Dogs" + " cover"),
    title: "Watch Dogs",
    trailer: "https://www.youtube.com/results?search_query=Watch%20Dogs%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 15 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Watch Dogs para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Watch Dogs" + " Portada"),
  },
  // ========================================================== 
  //  YAKUZA 5 ? PS3 ? $1
  // ==========================================================
  {
    id: 181,
    image: img("Yakuza 5" + " cover"),
    title: "Yakuza 5",
    trailer: "https://www.youtube.com/results?search_query=Yakuza%205%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 23 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Yakuza 5 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Yakuza 5" + " Portada"),
  },
  // ========================================================== 
  //  BLACK OPS II (INCLUYE 1 DLC) + CRASH BANDICOOT 3 ? PS3 ? $1
  // ==========================================================
  {
    id: 182,
    image: img("Black Ops II (incluye 1 DLC) + Crash Bandicoot 3" + " cover"),
    title: "Black Ops II (incluye 1 DLC) + Crash Bandicoot 3",
    trailer: "https://www.youtube.com/results?search_query=Black%20Ops%20II%20(incluye%201%20DLC)%20%2B%20Crash%20Bandicoot%203%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 19 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Black Ops II (incluye 1 DLC) + Crash Bandicoot 3 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Black Ops II (incluye 1 DLC) + Crash Bandicoot 3" + " Portada"),
  },
  // ========================================================== 
  //  TEKKEN TAG TOURNAMENT 2 ? PS3 ? $1
  // ==========================================================
  {
    id: 183,
    image: img("Tekken Tag Tournament 2" + " cover"),
    title: "Tekken Tag Tournament 2",
    trailer: "https://www.youtube.com/results?search_query=Tekken%20Tag%20Tournament%202%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 18 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Tekken Tag Tournament 2 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Tekken Tag Tournament 2" + " Portada"),
  },
  // ========================================================== 
  //  RESIDENT EVIL 5: GOLD EDITION ? PS3 ? $1
  // ==========================================================
  {
    id: 184,
    image: img("Resident Evil 5: Gold Edition" + " cover"),
    title: "Resident Evil 5: Gold Edition",
    trailer: "https://www.youtube.com/results?search_query=Resident%20Evil%205%3A%20Gold%20Edition%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Resident Evil 5: Gold Edition para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Resident Evil 5: Gold Edition" + " Portada"),
  },
  // ========================================================== 
  //  WWE 2K17 CON DLC ? PS3 ? $1
  // ==========================================================
  {
    id: 185,
    image: img("WWE 2K17 con DLC" + " cover"),
    title: "WWE 2K17 con DLC",
    trailer: "https://www.youtube.com/results?search_query=WWE%202K17%20con%20DLC%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 9 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "WWE 2K17 con DLC para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("WWE 2K17 con DLC" + " Portada"),
  },
  // ========================================================== 
  //  BATTLEFIELD HARDLINE (INCLUYE WORMS ULTIMATE MAYHEM) ? PS3 ? $1
  // ==========================================================
  {
    id: 186,
    image: img("Battlefield Hardline (incluye Worms Ultimate Mayhem)" + " cover"),
    title: "Battlefield Hardline (incluye Worms Ultimate Mayhem)",
    trailer: "https://www.youtube.com/results?search_query=Battlefield%20Hardline%20(incluye%20Worms%20Ultimate%20Mayhem)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 16 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Battlefield Hardline (incluye Worms Ultimate Mayhem) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Battlefield Hardline (incluye Worms Ultimate Mayhem)" + " Portada"),
  },
  // ========================================================== 
  //  GTA V (INCLUYE $1.250.000) ? PS3 ? $1
  // ==========================================================
  {
    id: 187,
    image: img("GTA V (incluye $1.250.000)" + " cover"),
    title: "GTA V (incluye $1.250.000)",
    trailer: "https://www.youtube.com/results?search_query=GTA%20V%20(incluye%20%241.250.000)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 19 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "GTA V (incluye $1.250.000) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("GTA V (incluye $1.250.000)" + " Portada"),
  },
  // ========================================================== 
  //  SAINTS ROW IV ? PS3 ? $1
  // ==========================================================
  {
    id: 188,
    image: img("Saints Row IV" + " cover"),
    title: "Saints Row IV",
    trailer: "https://www.youtube.com/results?search_query=Saints%20Row%20IV%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Saints Row IV para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Saints Row IV" + " Portada"),
  },
  // ========================================================== 
  //  ASSASSIN'S CREED IV: BLACK FLAG ? PS3 ? $1
  // ==========================================================
  {
    id: 189,
    image: img("Assassin's Creed IV: Black Flag" + " cover"),
    title: "Assassin's Creed IV: Black Flag",
    trailer: "https://www.youtube.com/results?search_query=Assassin's%20Creed%20IV%3A%20Black%20Flag%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 11 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Assassin's Creed IV: Black Flag para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Assassin's Creed IV: Black Flag" + " Portada"),
  },
  // ========================================================== 
  //  MIDDLE-EARTH: SHADOW OF MORDOR (CON DLC) ? PS3 ? $1
  // ==========================================================
  {
    id: 190,
    image: img("Middle-earth: Shadow of Mordor (con DLC)" + " cover"),
    title: "Middle-earth: Shadow of Mordor (con DLC)",
    trailer: "https://www.youtube.com/results?search_query=Middle-earth%3A%20Shadow%20of%20Mordor%20(con%20DLC)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 10 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Middle-earth: Shadow of Mordor (con DLC) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Middle-earth: Shadow of Mordor (con DLC)" + " Portada"),
  },
  // ========================================================== 
  //  DARK SOULS II (CON DLC) ? PS3 ? $1
  // ==========================================================
  {
    id: 191,
    image: img("Dark Souls II (con DLC)" + " cover"),
    title: "Dark Souls II (con DLC)",
    trailer: "https://www.youtube.com/results?search_query=Dark%20Souls%20II%20(con%20DLC)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 7 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Dark Souls II (con DLC) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Dark Souls II (con DLC)" + " Portada"),
  },
  // ========================================================== 
  //  CALL OF DUTY: BLACK OPS ? PS3 ? $1
  // ==========================================================
  {
    id: 192,
    image: img("Call of Duty: Black Ops" + " cover"),
    title: "Call of Duty: Black Ops",
    trailer: "https://www.youtube.com/results?search_query=Call%20of%20Duty%3A%20Black%20Ops%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 17 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Call of Duty: Black Ops para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Call of Duty: Black Ops" + " Portada"),
  },
  // ========================================================== 
  //  DARK SOULS II (CON TODOS LOS DLC) ? PS3 ? $1
  // ==========================================================
  {
    id: 193,
    image: img("Dark Souls II (con todos los DLC)" + " cover"),
    title: "Dark Souls II (con todos los DLC)",
    trailer: "https://www.youtube.com/results?search_query=Dark%20Souls%20II%20(con%20todos%20los%20DLC)%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 8 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Dark Souls II (con todos los DLC) para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Dark Souls II (con todos los DLC)" + " Portada"),
  },
  // ========================================================== 
  //  JUST DANCE 2017 ? PS3 ? $1
  // ==========================================================
  {
    id: 194,
    image: img("Just Dance 2017" + " cover"),
    title: "Just Dance 2017",
    trailer: "https://www.youtube.com/results?search_query=Just%20Dance%202017%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 9 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Just Dance 2017 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Just Dance 2017" + " Portada"),
  },
  // ========================================================== 
  //  ONE PIECE: PIRATE WARRIORS 3 ? PS3 ? $1
  // ==========================================================
  {
    id: 195,
    image: img("One Piece: Pirate Warriors 3" + " cover"),
    title: "One Piece: Pirate Warriors 3",
    trailer: "https://www.youtube.com/results?search_query=One%20Piece%3A%20Pirate%20Warriors%203%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 13 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "One Piece: Pirate Warriors 3 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("One Piece: Pirate Warriors 3" + " Portada"),
  },
  // ========================================================== 
  //  METAL GEAR SOLID V: THE PHANTOM PAIN ? PS3 ? $1
  // ==========================================================
  {
    id: 196,
    image: img("Metal Gear Solid V: The Phantom Pain" + " cover"),
    title: "Metal Gear Solid V: The Phantom Pain",
    trailer: "https://www.youtube.com/results?search_query=Metal%20Gear%20Solid%20V%3A%20The%20Phantom%20Pain%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 12 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Metal Gear Solid V: The Phantom Pain para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Metal Gear Solid V: The Phantom Pain" + " Portada"),
  },
  // ========================================================== 
  //  BATTLEFIELD HARDLINE ? PS3 ? $1
  // ==========================================================
  {
    id: 197,
    image: img("Battlefield Hardline" + " cover"),
    title: "Battlefield Hardline",
    trailer: "https://www.youtube.com/results?search_query=Battlefield%20Hardline%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 14 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Battlefield Hardline para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Battlefield Hardline" + " Portada"),
  },
  // ========================================================== 
  //  THIEF + MMA SPORTS + MOTOGP 14 ? PS3 ? $1
  // ==========================================================
  {
    id: 198,
    image: img("Thief + MMA Sports + MotoGP 14" + " cover"),
    title: "Thief + MMA Sports + MotoGP 14",
    trailer: "https://www.youtube.com/results?search_query=Thief%20%2B%20MMA%20Sports%20%2B%20MotoGP%2014%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 24 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Thief + MMA Sports + MotoGP 14 para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Thief + MMA Sports + MotoGP 14" + " Portada"),
  },
  // ========================================================== 
  //  SAGA GOD OF WAR ? PS3 ? $1
  // ==========================================================
  {
    id: 199,
    image: img("Saga God of War" + " cover"),
    title: "Saga God of War",
    trailer: "https://www.youtube.com/results?search_query=Saga%20God%20of%20War%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 70 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Saga God of War para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Saga God of War" + " Portada"),
  },
  // ========================================================== 
  //  METAL GEAR ONE ? PS3 ? $1
  // ==========================================================
  {
    id: 200,
    image: img("Metal Gear One" + " cover"),
    title: "Metal Gear One",
    trailer: "https://www.youtube.com/results?search_query=Metal%20Gear%20One%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 1 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Metal Gear One para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Metal Gear One" + " Portada"),
  },
  // ========================================================== 
  //  GRID 2 RELOADED ? PS3 ? $1
  // ==========================================================
  {
    id: 201,
    image: img("Grid 2 Reloaded" + " cover"),
    title: "Grid 2 Reloaded",
    trailer: "https://www.youtube.com/results?search_query=Grid%202%20Reloaded%20trailer",
    trailerId: "",
    Lenguaje: "Espa?ol",
    platforms: "PS3",
    sizes: { PS3: 7 },
    price: "$1",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acci?n, Aventura",
    pegiRating: "PEGI 18",
    developer: "",
    publisher: "",
    descripcionContenido: "Grid 2 Reloaded para PS3. Juego disponible con licencia Valor por $1.",
    releaseDate: "",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS3: {Ocultar: "si"},
    },
    licensePrices: {
      PlayStation: {},
      PS3: {
        Valor: {
          price: 1,
          description: 'Licencia Valor para PS3. <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER M?S DETALLES.</a>',
          discount: "no"
        },
      },
    },
    fotos: [],
    portadaUrl: img("Grid 2 Reloaded" + " Portada"),
  },

  // ==========================================================
  //  BORDERLANDS - GAME OF THE YEAR EDITION · PS4/PS5 · $8
  // ==========================================================
  {
    id: 202,
    image: img("Borderlands - Game of the Year Edition cover"),
    title: "Borderlands - Game of the Year Edition",
    trailer: "https://www.youtube.com/results?search_query=Borderlands%20Game%20of%20the%20Year%20Edition%20trailer",
    trailerId: "",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 42, PS5: 42 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    regalo: "si",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Shooter, Rol",
    pegiRating: "PEGI 18",
    developer: "Gearbox Software",
    publisher: "2K Games",
    descripcionContenido: "Vive el origen de la saga Borderlands con esta edición definitiva: incluye el juego original y sus cuatro expansiones principales (The Zombie Island of Dr. Ned, Mad Moxxi's Underdome Riot, The Secret Armory of General Knoxx y Claptrap's New Robot Revolution), además de contenido adicional. Recorre Pandora en solitario o en cooperativo, descubre miles de armas generadas proceduralmente y enfréntate a enemigos y jefes icónicos con el característico estilo cel-shading.",
    releaseDate: "23 de noviembre de 2010",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Borderlands - Game of the Year Edition 1"),
      img("Borderlands - Game of the Year Edition 2"),
      img("Borderlands - Game of the Year Edition 3"),
      img("Borderlands - Game of the Year Edition 4"),
      img("Borderlands - Game of the Year Edition 5"),
    ],
    portadaUrl: img("Borderlands - Game of the Year Edition Portada"),
  },
  // ==========================================================
  //  ONE PIECE PIRATE WARRIORS 3 · PS4/PS5 · $8
  // ==========================================================
  {
    id: 203,
    image: img("One Piece Pirate Warriors 3 cover"),
    title: "One Piece Pirate Warriors 3",
    trailer: "https://www.youtube.com/results?search_query=One%20Piece%20Pirate%20Warriors%203%20trailer",
    trailerId: "",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 18, PS5: 18 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    regalo: "si",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Musou, Aventura",
    pegiRating: "PEGI 12",
    developer: "Omega Force",
    publisher: "Bandai Namco Entertainment",
    descripcionContenido: "Únete a Monkey D. Luffy y a los Piratas del Sombrero de Paja en su camino por el Nuevo Mundo. One Piece Pirate Warriors 3 combina la acción musou de Omega Force con la historia del anime: enfréntate a oleadas de enemigos, juega con decenas de personajes y revive arcos emblemáticos en escenarios llenos de acción.",
    releaseDate: "25 de agosto de 2015",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("One Piece Pirate Warriors 3 1"),
      img("One Piece Pirate Warriors 3 2"),
      img("One Piece Pirate Warriors 3 3"),
      img("One Piece Pirate Warriors 3 4"),
      img("One Piece Pirate Warriors 3 5"),
    ],
    portadaUrl: img("One Piece Pirate Warriors 3 Portada"),
  },
  // ==========================================================
  //  BATMAN ARKHAM KNIGHT · PS4/PS5 · $8
  // ==========================================================
  {
    id: 204,
    image: img("Batman Arkham Knight cover"),
    title: "Batman Arkham Knight",
    trailer: "https://www.youtube.com/results?search_query=Batman%20Arkham%20Knight%20trailer",
    trailerId: "",
    Lenguaje: "Español",
    platforms: "PS4, PS5",
    sizes: { PS4: 55, PS5: 55 },
    price: "$8",
    stock: "si",
    nuevo: "no",
    Oculto: "no",
    type: "game",
    regalo: "si",
    PlystationPlus: "no",
    discount: "",
    discountDate: "",
    ListadaDlcPs4: "",
    ListadaDlcPs5: "",
    JuegosdeRegaloPs4: "",
    JuegosdeRegaloPs5: "",
    genre: "Acción, Aventura, Mundo abierto",
    pegiRating: "PEGI 18",
    developer: "Rocksteady Studios",
    publisher: "Warner Bros. Interactive Entertainment",
    descripcionContenido: "En la culminación de la saga Arkham, Batman se enfrenta a su mayor amenaza: el Espantapájaros y el misterioso Arkham Knight, que han unido a los villanos de Gotham para destruir al Caballero Oscuro. Recorre una Gotham City más grande y detallada con el Batmóvil, combina el combate FreeFlow con el sigilo y vive una historia épica llena de acción.",
    releaseDate: "23 de junio de 2015",
    languages: [
      { name: 'English', image: 'idioma-ingles.svg', description: 'Audio & Text' },
      { name: 'Spanish', image: 'venezuela.svg', description: 'Audio & Text' },
    ],
    editions: {
      Ocultar: "si",
      PlayStation: {},
      PS4: {Ocultar: "si"},
      PS5: {Ocultar: "si"}
    },
    licensePrices: {
      PlayStation: {},
      PS4: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
      PS5: {
        Principal: { price: 8, description: 'Licencia principal es... <a href="/PreguntasFrecuentes" style="text-decoration: underline; font-weight: bold; font-size: 1.1em; color:#FFFF00;">VER MÁS DETALLES.</a>', discount: 'no' },
      },
    },
    fotos: [
      img("Batman Arkham Knight 1"),
      img("Batman Arkham Knight 2"),
      img("Batman Arkham Knight 3"),
      img("Batman Arkham Knight 4"),
      img("Batman Arkham Knight 5"),
    ],
    portadaUrl: img("Batman Arkham Knight Portada"),
  },
];




const GameDatabase = () => {
  const handleClick = (id) => {
    console.log(`Ver detalles del juego con ID: ${id}`);
  };

  return (
    <div>
      {games.map(game => (
        <Card
          key={game.id}
          id={game.id}
          image={game.image}
          title={game.title}
          platforms={game.platforms}
          price={game.price}
          discount={game.discount}
          nuevo={game.nuevo}
          PlystationPlus={game.PlystationPlus}
          genre={game.genre}
          stock={game.stock}
          onButtonClick={() => handleClick(game.id)}
          language={game.Lenguaje}
        />
      ))}
    </div>
  );
};

export default GameDatabase;