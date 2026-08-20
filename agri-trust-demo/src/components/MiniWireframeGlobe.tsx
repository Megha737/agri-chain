"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NodeWireframe() {
  const meshRef = useRef<THREE.Group>(null);

  const points = useMemo(() => {
    const coords: [number, number, number][] = [];
    for (let i = 0; i < 40; i++) {
      const phi = Math.acos(-1 + (2 * i) / 40);
      const theta = Math.sqrt(40 * Math.PI) * phi;
      coords.push([
        1.5 * Math.cos(theta) * Math.sin(phi),
        1.5 * Math.sin(theta) * Math.sin(phi),
        1.5 * Math.cos(phi),
      ]);
    }
    return coords;
  }, []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <sphereGeometry args={[1.5, 18, 18]} />
        <meshBasicMaterial wireframe color="#00E599" transparent opacity={0.35} />
      </mesh>
      {points.map((p, idx) => (
        <mesh key={idx} position={p}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color={idx % 3 === 0 ? "#00E599" : "#00E5FF"} />
        </mesh>
      ))}
    </group>
  );
}

export default function MiniWireframeGlobe() {
  return (
    <div className="w-28 h-28 relative">
      <Canvas camera={{ position: [0, 0, 3.8], fov: 45 }}>
        <ambientLight intensity={1} />
        <NodeWireframe />
      </Canvas>
    </div>
  );
}