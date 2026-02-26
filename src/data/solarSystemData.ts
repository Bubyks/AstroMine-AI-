export interface PlanetData {
  name: string;
  radius: number;       // visual radius in scene units
  orbitRadius: number;  // AU-ish units scaled for scene
  color: string;
  speed: number;        // orbit speed multiplier
  tilt: number;         // axial tilt in radians
  ringColor?: string;   // Saturn rings
}

export interface AsteroidData {
  id: string;
  name: string;
  orbitRadius: number;
  radius: number;
  color: string;
  speed: number;
  orbitOffset: number;  // starting angle offset
  hazardous: boolean;
  tooltip: {
    type: string;
    diameter: string;
    deltaV: string;
    value: string;
    risk: string;
    summary: string;
  };
}

export const planets: PlanetData[] = [
  { name: "Mercury", radius: 0.18, orbitRadius: 3.5,  color: "#b5b5b5", speed: 1.60, tilt: 0.01 },
  { name: "Venus",   radius: 0.30, orbitRadius: 5.2,  color: "#e8cda0", speed: 1.17, tilt: 3.09 },
  { name: "Earth",   radius: 0.32, orbitRadius: 7.0,  color: "#4fa3e0", speed: 1.00, tilt: 0.41 },
  { name: "Mars",    radius: 0.22, orbitRadius: 9.5,  color: "#c1440e", speed: 0.80, tilt: 0.44 },
  { name: "Jupiter", radius: 0.90, orbitRadius: 15.5, color: "#c88b3a", speed: 0.43, tilt: 0.05 },
  { name: "Saturn",  radius: 0.75, orbitRadius: 21.0, color: "#e4d191", speed: 0.32, tilt: 0.47, ringColor: "#c4a96088" },
];

export const asteroids: AsteroidData[] = [
  {
    id: "apophis",
    name: "99942 Apophis",
    orbitRadius: 7.2,
    radius: 0.12,
    color: "#ff3333",
    speed: 1.02,
    orbitOffset: 0.8,
    hazardous: true,
    tooltip: {
      type: "S-type (Sq)",
      diameter: "~370 m",
      deltaV: "3.2 km/s (2029 flyby)",
      value: "$2.9T estimated",
      risk: "Medium",
      summary: "Passes within 31,600 km of Earth on April 13, 2029 — closer than geostationary satellites. Prime 2029 prospecting window with minimal Δv required.",
    },
  },
  {
    id: "bennu",
    name: "101955 Bennu",
    orbitRadius: 6.8,
    radius: 0.09,
    color: "#00f0ff",
    speed: 0.95,
    orbitOffset: 2.1,
    hazardous: false,
    tooltip: {
      type: "B-type (Carbonaceous)",
      diameter: "~492 m",
      deltaV: "5.2 km/s",
      value: "$1.2T estimated",
      risk: "Low",
      summary: "OSIRIS-REx sample return confirmed rich organics and hydrated silicates. Water content ~11% by mass. Prime candidate for fuel depot missions.",
    },
  },
  {
    id: "psyche",
    name: "16 Psyche",
    orbitRadius: 17.8,
    radius: 0.18,
    color: "#a78bfa",
    speed: 0.29,
    orbitOffset: 4.5,
    hazardous: false,
    tooltip: {
      type: "M-type (Metallic)",
      diameter: "~226 km",
      deltaV: "7.1 km/s",
      value: "$10,000T estimated",
      risk: "Low",
      summary: "Believed to be an exposed iron-nickel core of a differentiated protoplanet. Potentially the most valuable single object in the solar system.",
    },
  },
  {
    id: "ryugu",
    name: "162173 Ryugu",
    orbitRadius: 7.4,
    radius: 0.08,
    color: "#34d399",
    speed: 0.97,
    orbitOffset: 1.4,
    hazardous: false,
    tooltip: {
      type: "C-type (Carbonaceous)",
      diameter: "~900 m",
      deltaV: "4.7 km/s",
      value: "$82.8B estimated",
      risk: "Low",
      summary: "Hayabusa2 sample return revealed pristine carbonaceous material. Highly porous rubble-pile structure. Ideal for resource extraction studies.",
    },
  },
  {
    id: "davida",
    name: "511 Davida",
    orbitRadius: 19.5,
    radius: 0.14,
    color: "#fbbf24",
    speed: 0.26,
    orbitOffset: 3.2,
    hazardous: false,
    tooltip: {
      type: "C-type (Carbonaceous)",
      diameter: "~289 km",
      deltaV: "8.9 km/s",
      value: "$4,200T estimated",
      risk: "Low",
      summary: "One of the largest C-type asteroids in the main belt. High water content expected. Key long-term mining target as Starship enables deeper access.",
    },
  },
  {
    id: "itokawa",
    name: "25143 Itokawa",
    orbitRadius: 6.5,
    radius: 0.07,
    color: "#f97316",
    speed: 1.05,
    orbitOffset: 5.8,
    hazardous: false,
    tooltip: {
      type: "S-type (Silicaceous)",
      diameter: "~540 m",
      deltaV: "4.9 km/s",
      value: "$7.1B estimated",
      risk: "Low",
      summary: "First asteroid from which samples were successfully returned (Hayabusa, 2010). Rubble-pile structure well characterized. Proven extraction analog.",
    },
  },
];
