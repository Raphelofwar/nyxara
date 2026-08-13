export type PlanetData = {
  id: string;
  name: string;
  code: string;
  className: string;
  description: string;

  colorA: string;
  colorB: string;
  glow: string;

  size: number;
  orbitRadius: number;
  orbitSpeed: number;
  rotationSpeed: number;
  initialAngle: number;

  atmosphere: string;
  temperature: string;
  gravity: string;

  habitability: number;
  life: number;
  danger: number;

  moons: number;
  rings?: boolean;
};


export const planets: PlanetData[] = [
  {
    id: "elyra",
    name: "ELYRA",
    code: "AETHER-7",
    className: "Living Ocean World",

    description:
      "A biological sanctuary covered by turquoise oceans, luminous forests and vast floating ecosystems.",

    colorA: "#033a46",
    colorB: "#15c98b",
    glow: "#50fff2",

    size: 1.15,
    orbitRadius: 5.2,
    orbitSpeed: 0.09,
    rotationSpeed: 0.22,
    initialAngle: 0.5,

    atmosphere: "N₂ / O₂ / Aether",
    temperature: "18°C",
    gravity: "0.91 G",

    habitability: 94,
    life: 100,
    danger: 24,

    moons: 2,
  },

  {
    id: "vulkaris",
    name: "VULKARIS",
    code: "IGNIS-4",
    className: "Volcanic Inferno",

    description:
      "A fractured volcanic world covered by magma oceans, metallic mountains and permanent electrical storms.",

    colorA: "#200304",
    colorB: "#ff3918",
    glow: "#ff762d",

    size: 0.88,
    orbitRadius: 7.3,
    orbitSpeed: 0.068,
    rotationSpeed: 0.3,
    initialAngle: 2.1,

    atmosphere: "CO₂ / Sulfur / Ash",
    temperature: "684°C",
    gravity: "1.18 G",

    habitability: 3,
    life: 8,
    danger: 98,

    moons: 1,
  },

  {
    id: "cyrion",
    name: "CYRION",
    code: "CRYSTAL-9",
    className: "Crystalline World",

    description:
      "An exotic planet where enormous mineral structures refract stellar radiation across its violet surface.",

    colorA: "#180b47",
    colorB: "#985cff",
    glow: "#cf93ff",

    size: 0.72,
    orbitRadius: 9.3,
    orbitSpeed: 0.052,
    rotationSpeed: 0.17,
    initialAngle: 4,

    atmosphere: "Ne / Xe / Unknown",
    temperature: "-34°C",
    gravity: "0.72 G",

    habitability: 32,
    life: 18,
    danger: 55,

    moons: 0,
  },

  {
    id: "naeris",
    name: "NAERIS",
    code: "ABYSS-2",
    className: "Abyssal Water World",

    description:
      "A deep ocean planet dominated by kilometer-high storms and immense bioluminescent organisms.",

    colorA: "#001a40",
    colorB: "#087ca7",
    glow: "#28dfff",

    size: 1.05,
    orbitRadius: 11.5,
    orbitSpeed: 0.04,
    rotationSpeed: 0.12,
    initialAngle: 5.3,

    atmosphere: "H₂O / N₂ / O₂",
    temperature: "7°C",
    gravity: "1.03 G",

    habitability: 71,
    life: 88,
    danger: 43,

    moons: 3,
  },

  {
    id: "oryon",
    name: "ORYON",
    code: "TITAN-1",
    className: "Ringed Gas Giant",

    description:
      "The largest known world in the Nyxara system, surrounded by luminous rings and a family of unexplored moons.",

    colorA: "#251047",
    colorB: "#d88aef",
    glow: "#f1b8ff",

    size: 1.8,
    orbitRadius: 14.7,
    orbitSpeed: 0.025,
    rotationSpeed: 0.38,
    initialAngle: 3,

    atmosphere: "H₂ / He / Methane",
    temperature: "-121°C",
    gravity: "2.24 G",

    habitability: 0,
    life: 4,
    danger: 86,

    moons: 7,
    rings: true,
  },
];