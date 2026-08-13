export type Language =
  | "en"
  | "es";


type PlanetTranslation = {
  className: string;
  description: string;
  biomes: string[];
};


type TranslationData = {
  intro: {
    archiveAccess: string;
    universeUnknown: string;
    pretitle: string;
    tagline: string;
    description: string;
    starSystem: string;
    worlds: string;
    status: string;
    unexplored: string;
    enter: string;
    protocol: string;
    archive: string;
    signal: string;
  };

  hud: {
    archive: string;
    exploration: string;
    tagline: string;

    systemIdentified: string;
    fiveWorlds: string;
    selectPlanet: string;

    worldAnalysis: string;

    class: string;
    atmosphere: string;
    temperature: string;
    gravity: string;
    moons: string;

    habitability: string;
    biologicalActivity: string;
    dangerIndex: string;

    exploreWorld: string;
    returnSystem: string;

    orbitalExploration: string;
    liveScan: string;

    scanDescription: string;

    detectedEnvironments: string;
    sensorReadings: string;
    surfaceTemp: string;

    exitExploration: string;

    drag: string;
    rotateView: string;
    rotatePlanet: string;

    scroll: string;
    deepZoom: string;
    orbitalZoom: string;

    click: string;
    analyzeWorld: string;

    systemOnline: string;
    scanActive: string;

    language: string;
  };

  planets: Record<
    string,
    PlanetTranslation
  >;
};


export const translations: Record<
  Language,
  TranslationData
> = {

  /* =====================================================
     ENGLISH
  ===================================================== */

  en: {

    intro: {
      archiveAccess:
        "NX // ARCHIVE ACCESS",

      universeUnknown:
        "UNIVERSE // UNKNOWN",

      pretitle:
        "DEEP SPACE EXPLORATION ARCHIVE",

      tagline:
        "BEYOND THE KNOWN UNIVERSE",

      description:
        "An interactive expedition into a classified alien planetary system beyond mapped space.",

      starSystem:
        "STAR SYSTEM",

      worlds:
        "WORLDS",

      status:
        "STATUS",

      unexplored:
        "UNEXPLORED",

      enter:
        "ENTER NYXARA",

      protocol:
        "VISUAL RECONSTRUCTION PROTOCOL ACTIVE",

      archive:
        "NX INTERSTELLAR ARCHIVE",

      signal:
        "SIGNAL STABLE // 98.7%",
    },


    hud: {
      archive:
        "NX // DEEP SPACE ARCHIVE",

      exploration:
        "NX // ORBITAL EXPLORATION",

      tagline:
        "Beyond the known universe",

      systemIdentified:
        "SYSTEM IDENTIFIED",

      fiveWorlds:
        "Five classified worlds detected within an unexplored alien system.",

      selectPlanet:
        "SELECT A PLANET TO BEGIN EXPLORATION",

      worldAnalysis:
        "NX // WORLD ANALYSIS",

      class:
        "CLASS",

      atmosphere:
        "ATMOSPHERE",

      temperature:
        "TEMPERATURE",

      gravity:
        "GRAVITY",

      moons:
        "MOONS",

      habitability:
        "HABITABILITY",

      biologicalActivity:
        "BIOLOGICAL ACTIVITY",

      dangerIndex:
        "DANGER INDEX",

      exploreWorld:
        "EXPLORE WORLD",

      returnSystem:
        "RETURN TO SYSTEM",

      orbitalExploration:
        "NX // ORBITAL EXPLORATION",

      liveScan:
        "LIVE SCAN",

      scanDescription:
        "Real-time orbital survey active. Surface structures and atmospheric anomalies are being reconstructed from remote sensor data.",

      detectedEnvironments:
        "DETECTED ENVIRONMENTS",

      sensorReadings:
        "SENSOR READINGS",

      surfaceTemp:
        "SURFACE TEMP",

      exitExploration:
        "EXIT EXPLORATION",

      drag:
        "DRAG",

      rotateView:
        "Rotate view",

      rotatePlanet:
        "Rotate planet",

      scroll:
        "SCROLL",

      deepZoom:
        "Deep-space zoom",

      orbitalZoom:
        "Orbital zoom",

      click:
        "CLICK",

      analyzeWorld:
        "Analyze world",

      systemOnline:
        "SYSTEM ONLINE",

      scanActive:
        "SCAN ACTIVE",

      language:
        "LANGUAGE",
    },


    planets: {

      elyra: {
        className:
          "Living Ocean World",

        description:
          "A biological sanctuary covered by turquoise oceans, luminous forests and vast floating ecosystems.",

        biomes: [
          "Luminous Forests",
          "Turquoise Oceans",
          "Floating Ecosystems",
          "Polar Crystal Fields",
        ],
      },


      vulkaris: {
        className:
          "Volcanic Inferno",

        description:
          "A fractured volcanic world covered by magma oceans, metallic mountains and permanent electrical storms.",

        biomes: [
          "Magma Oceans",
          "Obsidian Highlands",
          "Electrical Wastelands",
          "Sulfur Basins",
        ],
      },


      cyrion: {
        className:
          "Crystalline World",

        description:
          "An exotic planet where enormous mineral structures refract stellar radiation across its violet surface.",

        biomes: [
          "Crystal Valleys",
          "Violet Ridges",
          "Photon Fields",
          "Subsurface Caverns",
        ],
      },


      naeris: {
        className:
          "Abyssal Water World",

        description:
          "A deep ocean planet dominated by kilometer-high storms and immense bioluminescent organisms.",

        biomes: [
          "Abyssal Oceans",
          "Permanent Storm Belts",
          "Bioluminescent Trenches",
          "Floating Ice Fields",
        ],
      },


      oryon: {
        className:
          "Ringed Gas Giant",

        description:
          "The largest known world in the Nyxara system, surrounded by luminous rings and a family of unexplored moons.",

        biomes: [
          "Upper Cloud Layers",
          "Methane Storm Belts",
          "Ring Debris Fields",
          "Magnetic Polar Zones",
        ],
      },
    },
  },


  /* =====================================================
     ESPAÑOL
  ===================================================== */

  es: {

    intro: {
      archiveAccess:
        "NX // ACCESO AL ARCHIVO",

      universeUnknown:
        "UNIVERSO // DESCONOCIDO",

      pretitle:
        "ARCHIVO DE EXPLORACIÓN DEL ESPACIO PROFUNDO",

      tagline:
        "MÁS ALLÁ DEL UNIVERSO CONOCIDO",

      description:
        "Una expedición interactiva hacia un sistema planetario alienígena clasificado más allá del espacio cartografiado.",

      starSystem:
        "SISTEMA ESTELAR",

      worlds:
        "MUNDOS",

      status:
        "ESTADO",

      unexplored:
        "INEXPLORADO",

      enter:
        "ENTRAR A NYXARA",

      protocol:
        "PROTOCOLO DE RECONSTRUCCIÓN VISUAL ACTIVO",

      archive:
        "ARCHIVO INTERESTELAR NX",

      signal:
        "SEÑAL ESTABLE // 98.7%",
    },


    hud: {
      archive:
        "NX // ARCHIVO DEL ESPACIO PROFUNDO",

      exploration:
        "NX // EXPLORACIÓN ORBITAL",

      tagline:
        "Más allá del universo conocido",

      systemIdentified:
        "SISTEMA IDENTIFICADO",

      fiveWorlds:
        "Cinco mundos clasificados detectados dentro de un sistema alienígena inexplorado.",

      selectPlanet:
        "SELECCIONA UN PLANETA PARA INICIAR LA EXPLORACIÓN",

      worldAnalysis:
        "NX // ANÁLISIS PLANETARIO",

      class:
        "CLASE",

      atmosphere:
        "ATMÓSFERA",

      temperature:
        "TEMPERATURA",

      gravity:
        "GRAVEDAD",

      moons:
        "LUNAS",

      habitability:
        "HABITABILIDAD",

      biologicalActivity:
        "ACTIVIDAD BIOLÓGICA",

      dangerIndex:
        "ÍNDICE DE PELIGRO",

      exploreWorld:
        "EXPLORAR MUNDO",

      returnSystem:
        "VOLVER AL SISTEMA",

      orbitalExploration:
        "NX // EXPLORACIÓN ORBITAL",

      liveScan:
        "ESCANEO ACTIVO",

      scanDescription:
        "Inspección orbital en tiempo real activa. Las estructuras de la superficie y las anomalías atmosféricas están siendo reconstruidas mediante sensores remotos.",

      detectedEnvironments:
        "ENTORNOS DETECTADOS",

      sensorReadings:
        "LECTURAS DE SENSORES",

      surfaceTemp:
        "TEMP. SUPERFICIAL",

      exitExploration:
        "SALIR DE EXPLORACIÓN",

      drag:
        "ARRASTRAR",

      rotateView:
        "Rotar vista",

      rotatePlanet:
        "Rotar planeta",

      scroll:
        "RUEDA",

      deepZoom:
        "Zoom espacial",

      orbitalZoom:
        "Zoom orbital",

      click:
        "CLIC",

      analyzeWorld:
        "Analizar mundo",

      systemOnline:
        "SISTEMA EN LÍNEA",

      scanActive:
        "ESCANEO ACTIVO",

      language:
        "IDIOMA",
    },


    planets: {

      elyra: {
        className:
          "Mundo Oceánico Viviente",

        description:
          "Un santuario biológico cubierto por océanos turquesa, bosques luminosos y enormes ecosistemas flotantes.",

        biomes: [
          "Bosques Luminosos",
          "Océanos Turquesa",
          "Ecosistemas Flotantes",
          "Campos Cristalinos Polares",
        ],
      },


      vulkaris: {
        className:
          "Infierno Volcánico",

        description:
          "Un mundo volcánico fracturado cubierto por océanos de magma, montañas metálicas y tormentas eléctricas permanentes.",

        biomes: [
          "Océanos de Magma",
          "Tierras Altas de Obsidiana",
          "Desiertos Eléctricos",
          "Cuencas de Azufre",
        ],
      },


      cyrion: {
        className:
          "Mundo Cristalino",

        description:
          "Un planeta exótico donde enormes estructuras minerales refractan la radiación estelar sobre su superficie violeta.",

        biomes: [
          "Valles Cristalinos",
          "Cordilleras Violetas",
          "Campos Fotónicos",
          "Cavernas Subterráneas",
        ],
      },


      naeris: {
        className:
          "Mundo Oceánico Abisal",

        description:
          "Un planeta oceánico profundo dominado por tormentas kilométricas y enormes organismos bioluminiscentes.",

        biomes: [
          "Océanos Abisales",
          "Cinturones de Tormentas",
          "Fosas Bioluminiscentes",
          "Campos de Hielo Flotante",
        ],
      },


      oryon: {
        className:
          "Gigante Gaseoso Anillado",

        description:
          "El mundo más grande conocido del sistema Nyxara, rodeado por anillos luminosos y una familia de lunas inexploradas.",

        biomes: [
          "Capas Superiores de Nubes",
          "Tormentas de Metano",
          "Campos de Escombros de los Anillos",
          "Zonas Polares Magnéticas",
        ],
      },
    },
  },
};