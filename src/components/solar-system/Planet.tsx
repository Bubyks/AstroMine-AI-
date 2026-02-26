import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";
import type { PlanetData } from "@/data/solarSystemData";
import SaturnRings from "./SaturnRings";
import OrbitRing from "./OrbitRing";

interface Props {
  data: PlanetData;
  onHover: (name: string | null, pos: [number, number] | null) => void;
}

const Planet = ({ data, onHover }: Props) => {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  const angle = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    angle.current += delta * data.speed * 0.15;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angle.current) * data.orbitRadius;
      groupRef.current.position.z = Math.sin(angle.current) * data.orbitRadius;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <>
      <OrbitRing radius={data.orbitRadius} />
      <group ref={groupRef}>
        <Sphere
          ref={meshRef}
          args={[data.radius, 32, 32]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            const canvas = e.nativeEvent.target as HTMLElement;
            const rect = canvas.getBoundingClientRect?.() ?? { left: 0, top: 0 };
            onHover(data.name, [e.nativeEvent.clientX, e.nativeEvent.clientY]);
          }}
          onPointerOut={() => {
            setHovered(false);
            onHover(null, null);
          }}
        >
          <meshStandardMaterial
            color={data.color}
            roughness={0.8}
            metalness={0.1}
            emissive={hovered ? data.color : "#000000"}
            emissiveIntensity={hovered ? 0.2 : 0}
          />
        </Sphere>
        {data.ringColor && <SaturnRings color={data.ringColor} />}
      </group>
    </>
  );
};

export default Planet;
