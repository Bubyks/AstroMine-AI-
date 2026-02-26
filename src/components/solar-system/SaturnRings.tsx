import { useMemo } from "react";
import * as THREE from "three";
import { extend } from "@react-three/fiber";

extend({ THREE });

interface Props {
  color: string;
}

const SaturnRings = ({ color }: Props) => {
  const geometry = useMemo(() => new THREE.RingGeometry(1.1, 1.9, 64), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      }),
    [color]
  );

  return <primitive object={new THREE.Mesh(geometry, material)} rotation={[Math.PI / 2.3, 0, 0]} />;
};

export default SaturnRings;
