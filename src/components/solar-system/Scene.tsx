import { Stars } from "@react-three/drei";
import { planets, asteroids } from "@/data/solarSystemData";
import Planet from "./Planet";
import AsteroidObject from "./AsteroidObject";
import Sun from "./Sun";
import type { AsteroidData } from "@/data/solarSystemData";

interface Props {
  onPlanetHover: (name: string | null, pos: [number, number] | null) => void;
  onAsteroidHover: (data: AsteroidData | null, pos: [number, number] | null) => void;
}

const Scene = ({ onPlanetHover, onAsteroidHover }: Props) => (
  <>
    <ambientLight intensity={0.06} />
    <Stars radius={200} depth={60} count={5000} factor={3} saturation={0} fade speed={0.5} />

    <Sun />

    {planets.map((p) => (
      <Planet key={p.name} data={p} onHover={onPlanetHover} />
    ))}

    {asteroids.map((a) => (
      <AsteroidObject key={a.id} data={a} onHover={onAsteroidHover} />
    ))}
  </>
);

export default Scene;
