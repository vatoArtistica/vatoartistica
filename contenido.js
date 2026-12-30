/* ==========================================================
   CONTENIDO DEL SITIO
   Este es el único archivo que tenés que editar para agregar
   proyectos y piezas. No hace falta tocar index.html.
   ========================================================== */

const SITIO = {
  nombre: "VaTó Artística Colectiva",
  bajada: "Una forma de hacer arte en comunidad en tiempos de exaltación de lo individual.",
  imagenPortada: "img/LogoRojo0.png",
  altPortada: "Descripción de la imagen para accesibilidad",  
  email: "vato.artistica.colectiva@gmail.com",
  instagram: "https://instagram.com/vato.artistica.colectiva",
  /*imagenFondo: "img/LogoVatoNegro.svg",*/
  velo: 50,
  quienesSomos: {
    bajada: "Somos un grupo de artistas amigos que apostamos en el arte colaborativo para sacar lo mejor de cada uno.",
    parrafos: [
      "VaTó nació de la reunión de 4 amigos músicos que veniamos compartiendo escenarios, música y arte en general hace mucho tiempo...",
      "Hasta que nos dimos cuenta que en conjunto todo es más fácil.",
      "y hoy, a solo un año de haber empezado, ya sumamos muchos más artistas.",
      "Tenemos en el equipo varios músicos (bateros, bajistas, guitarristas, tecladistas, cantantes, etc.), productores musicales, técnicos en grabación, directores de cine, camarógrafos, diseñadores gráficos, fotógrafos, actores, pintores, escritores y seguimos sumando artistas para sacar lo mejor de cada proyecto!."
    ]
  } 
  /*colaborar: {
    titulo: "Colaborá con el proyecto",
    texto: "Si querés acompañar lo que hacemos, podés aportar de estas formas.",
    alias: "vato.colectiva",
    etiquetaAlias: "Alias Mercado Pago",
    links: [
      { nombre: "Aportá por Mercado Pago", url: "https://mpago.la/XXXXX" }
    ]
  }*/
};

/* ----------------------------------------------------------
   PROYECTOS
   id:  una palabra en minúsculas, sin espacios ni acentos (va en la URL)
   ---------------------------------------------------------- */
const PROYECTOS = [
  { 
    id: "theravennas",
    nombre: "The Ravennas",
    descripcion: "Somos una banda de rock sin más ataduras que nuestras propias limitaciones, destinada al éxito por no tener objetivos, que nace y muere en la contradicción, con un pequeño impass por la coherencia.",
    imagen: "img/TheRavennas/TheRavennas.png",
    links: [
      { nombre: "Instagram", url: "https://instagram.com/the.ravennas" },
      { nombre: "YouTube",   url: "https://youtube.com/@TheRavennas" },
      { nombre: "Spotify",   url: "https://open.spotify.com/artist/3y3kPrt6pOd0n4nilL18k4" }
    ]
  },
  { 
    id: "maquinas",
    nombre: "Máquinas de Emoción Perpetua",
    descripcion: "Máquinas de Emoción Perpetua es un proyecto que nace de una pregunta básica: ¿Se puede hacer arte desde una oficina? Pretenden responderlo con canciones que nacen a partir de la obsesión por una realidad nueva y digital, hechas con guitarras desafinadas, baterías a destiempo y melodías imperfectas. '¿Puede un oficinista hacer arte? Creemos que si, pero podemos estar equivocados' nos responden a través de un educado correo electrónico", 
    imagen: "img/Maquinas/Tapa.png"
  },
  { 
    id: "onnichan",
    nombre: "Onnichan",
    descripcion: "Onnichan: desde jujuy", 
    imagen: "img/onnichan/logo.jpg"
  }
];

/* ----------------------------------------------------------
   PIEZAS
   Cada pieza lleva: proyecto (el id de arriba), tipo y titulo.
   "anio" es opcional y sirve para ordenar (las más nuevas primero).

   tipo: "video"
     youtube: "ID"     → de youtube.com/watch?v=ID

   tipo: "musica"   (elegí UNA de estas tres formas)
     youtube: "ID"
     spotify: "track/ID"   (también "album/ID" o "playlist/ID")
     embed:   "https://..." (src del iframe de Bandcamp, SoundCloud u otro)
              alto: 120      (opcional, altura en px del reproductor)

   tipo: "foto"
     archivo: "img/nombre.jpg"

   tipo: "texto"
     archivo: "textos/nombre.pdf"      (para descargar)
     descripcion: "..."                (opcional)
     parrafos: ["...", "..."]          (opcional, para leerlo dentro de la web)
   ---------------------------------------------------------- */
const ITEMS = [
  // ---- Ravennas ----
  { proyecto: "theravennas", tipo: "video",  titulo: "Las máscaras modificadoras de la personalidad - INTRO", anio: 2026, youtube: "lpFNldZWI6Y" },
  /*{ proyecto: "theravennas", tipo: "musica", titulo: "Las máscaras modificadoras de la personalidad - INTRO", anio: 2026, spotify: "track/3Bq8ofXsAxoSppHT2c8Tjz" },*/
  { proyecto: "theravennas", tipo: "musica", titulo: "Las máscaras modificadoras de la personalidad - INTRO", anio: 2026, youtube: "UxzvG8mewkc" },
  { proyecto: "theravennas", tipo: "musica", titulo: "Las máscaras modificadoras de la personalidad - OUTRO", anio: 2026, youtube: "Njyr_oCqv48" },
  { proyecto: "theravennas", tipo: "foto",   titulo: "Descripción de la foto", anio: 2026, archivo: "img/TheRavennas/img1.jpg" },
  /*{ proyecto: "theravennas", tipo: "texto",  titulo: "Título del texto", anio: 2026,
    descripcion: "De qué trata este texto.", archivo: "textos/test.pdf" },*/

  // ---- Maquinas ----
  { proyecto: "maquinas", tipo: "video",  titulo: "Yo quiero ser tu #", anio: 2026, youtube: "cDm0K4q2J6o" },
  /*{ proyecto: "maquinas", tipo: "musica", titulo: "Fantasmagoria", anio: 2026, embed: "https://bandcamp.com/EmbeddedPlayer/album=000000/size=large/bgcol=ffffff/linkcol=0687f5/tracklist=false/transparent=true/", alto: 120 },*/
  { proyecto: "maquinas", tipo: "musica", titulo: "Fantasmagoria", anio: 2026, youtube: "4Ph4TIya2hY"},
  { proyecto: "maquinas", tipo: "musica", titulo: "Yo quiero ser tu #", anio: 2026, youtube: "ISLbDQlvfQQ"},
  
  // ---- Onnichan ----
  { proyecto: "onnichan", tipo: "musica",  titulo: "Sus garras", anio: 2026, youtube: "GYxqquASEio" }
];

const NOVEDADES = [
  {
    fecha: "2026-10-13",
    titulo: "Nuevo video de The Ravennas",
    imagen: "img/Novedades/ravennas_mascaras.png",
    proyecto: "theravennas",
    texto: "Ya salió el primer corte difusión del EP 'Las máscaras modificadoras de la personalidad' de los Ravennas!. Disponible en todas las plataformas!",
    textoLink: "Ver el video!"
  },
  {
    fecha: "2026-11-02",
    titulo: "Nuevo video de Maquinas de Emoción Perpetua",
    imagen: "img/Maquinas/Tapa.png",
    proyecto: "maquinas",
    texto: "Ya salio el video difusión de Fantasmagoria, el primer EP de las Máquinas de Emoción Perpetua!",
    textoLink: "Ver el video!"
  },
  {
    fecha: "2026-12-17",
    titulo: "Festival 'Celebración del instante III' 9 y 10 de enero en Jujuy",
    parrafos: [
        "Tenemos el agrado de anunciar el Festival 'Celebración del instante III' que tendrá lugar el 9 y 10 de enero en el Paraíso Club () en nuestra querida S.S. de Jujuy.",
        "Con 12 bandas confirmadas, ferias gráficas, proyecciones de video y mucho más!!!",
        "9 de enero:",
        "Tid Kicio, Chantin y los yerkis, Cebu del Huaico, Héroes de Nadie & Marti Chumacero",
        "10 de enero:",
        "Algún Lugar Felíz (A.L.F.), Miscelánea, Las Reynas del Vapor, Chica Nexia, Los Nasos & Polvo de Estrellas"
    ],
    imagen: "img/Novedades/celInstante3.jpeg",
    link: "https://instagram.com/vato.artistica.colectiva",
    textoLink: "Más info en Instagram"
  }
];
