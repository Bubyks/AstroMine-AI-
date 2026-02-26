import { Sphere } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

// Pulsing glow around the sun
const SunGlow = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (meshRef.current) {
      const s = 1 + Math.sin(clock.elapsedTime * 1.5) * 0.04;
      meshRef.current.scale.set(s, s, s);
    }
  });
  return (
    <Sphere ref={meshRef} args={[1.6, 32, 32]}>
      <meshBasicMaterial color="#ff8800" transparent opacity={0.07} />
    </Sphere>
  );
};

const Sun = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.05;
  });

  return (
    <group>
      {/* Point light radiating from sun */}
      <pointLight color="#fff5e0" intensity={3} distance={80} decay={1.5} />
      <SunGlow />
      <Sphere ref={meshRef} args={[1.4, 48, 48]}>
        <meshStandardMaterial
          color="#ffaa00"
          emissive="#ff6600"
          emissiveIntensity={1.2}
          roughness={1}
          metalness={0}
        />
      </Sphere>
    </group>
  );
};

export default Sun;
