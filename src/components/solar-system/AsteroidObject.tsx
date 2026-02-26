import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";
import type { AsteroidData } from "@/data/solarSystemData";
import OrbitRing from "./OrbitRing";

interface Props {
  data: AsteroidData;
  onHover: (data: AsteroidData | null, pos: [number, number] | null) => void;
}

const AsteroidObject = ({ data, onHover }: Props) => {
  const groupRef = useRef<THREE.Group>(null!);
  const angle = useRef(data.orbitOffset);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    angle.current += delta * data.speed * 0.15;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angle.current) * data.orbitRadius;
      groupRef.current.position.z = Math.sin(angle.current) * data.orbitRadius;
    }
  });

  return (
    <>
      <OrbitRing
        radius={data.orbitRadius}
        color={data.hazardous ? "#ff3333" : "#8b5cf6"}
        opacity={data.hazardous ? 0.25 : 0.1}
      />
      <group ref={groupRef}>
        {/* Hazardous glow ring */}
        {data.hazardous && (
          <Sphere args={[data.radius * 2.5, 16, 16]}>
            <meshBasicMaterial color="#ff0000" transparent opacity={0.08} />
          </Sphere>
        )}
        <Sphere
          args={[data.radius, 12, 12]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            onHover(data, [e.nativeEvent.clientX, e.nativeEvent.clientY]);
          }}
          onPointerOut={() => {
            setHovered(false);
            onHover(null, null);
          }}
        >
          <meshStandardMaterial
            color={data.color}
            roughness={0.9}
            metalness={data.hazardous ? 0.3 : 0.1}
            emissive={hovered || data.hazardous ? data.color : "#000000"}
            emissiveIntensity={data.hazardous ? 0.4 : hovered ? 0.3 : 0}
          />
        </Sphere>
      </group>
    </>
  );
};

export default AsteroidObject;
