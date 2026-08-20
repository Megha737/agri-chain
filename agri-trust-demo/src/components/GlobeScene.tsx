"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import * as THREE from "three";
import { TextureLoader } from "three";

function latLngToVec3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

// 1. Orbital Ring Filaments with Floating Data Packets
function OrbitalFilament({
  radius,
  tiltX,
  tiltY,
  tiltZ,
  color,
  speed,
}: {
  radius: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  color: string;
  speed: number;
}) {
  const ringRef = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.Mesh>(null);

  const curve = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const theta = (i / 64) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius * 0.94, 0));
    }
    return new THREE.CatmullRomCurve3(points, true);
  }, [radius]);

  const lineGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(curve.getPoints(90));
  }, [curve]);

  useFrame(({ clock }) => {
    if (ringRef.current) ringRef.current.rotation.z += speed;
    const t = (clock.getElapsedTime() * 0.16 * (speed > 0 ? 1 : -1)) % 1;
    if (packetRef.current) {
      const pos = curve.getPoint(t < 0 ? 1 + t : t);
      packetRef.current.position.copy(pos);
    }
  });

  return (
    <group rotation={[tiltX, tiltY, tiltZ]}>
      <group ref={ringRef}>
        {/* @ts-ignore */}
        <line geometry={lineGeometry}>
          <lineBasicMaterial color={color} transparent opacity={0.7} linewidth={1.5} />
        </line>
        <mesh ref={packetRef}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color={color === "#FACC15" ? "#FEF08A" : "#67E8F9"} />
        </mesh>
      </group>
    </group>
  );
}

// 2. Real Earth Texture Tinted to Glowing Cyber-Green
function CyberGreenEarth() {
  const globeRef = useRef<THREE.Group>(null);
  const rawTexture = useLoader(TextureLoader, "/earth-texture.jpg");

  // Key validator hubs on the earth surface
  const nodes = useMemo(() => [
    { lat: 48.8, lng: 2.3, color: "#FACC15", size: 0.055, beacon: true }, // Europe
    { lat: 4.5, lng: 0.0, color: "#22D3EE", size: 0.045 },                // Central
    { lat: -1.2, lng: 36.8, color: "#FACC15", size: 0.05, beacon: true },// Africa
    { lat: 22.5, lng: 88.3, color: "#22D3EE", size: 0.05 },               // India
    { lat: -14.2, lng: -51.9, color: "#FACC15", size: 0.052, beacon: true }, // South America
    { lat: 40.7, lng: -74.0, color: "#22D3EE", size: 0.045 },             // North America
  ], []);

  // Interconnected Golden Arcs
  const arcs = useMemo(() => {
    const center = new THREE.Vector3(...latLngToVec3(48.8, 2.3, 1.25));
    const targets = [
      new THREE.Vector3(...latLngToVec3(4.5, 0.0, 1.25)),
      new THREE.Vector3(...latLngToVec3(-1.2, 36.8, 1.25)),
      new THREE.Vector3(...latLngToVec3(-14.2, -51.9, 1.25)),
      new THREE.Vector3(...latLngToVec3(40.7, -74.0, 1.25)),
    ];

    return targets.map((t) => {
      const mid = new THREE.Vector3().addVectors(center, t).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(1.52);
      const curve = new THREE.QuadraticBezierCurve3(center, mid, t);
      return new THREE.BufferGeometry().setFromPoints(curve.getPoints(35));
    });
  }, []);

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Real Earth Sphere with Cyber-Green Tint + Emerald Emissive Atmosphere */}
      <mesh>
        <sphereGeometry args={[1.25, 64, 64]} />
        <meshStandardMaterial
          map={rawTexture}
          color="#10B981"               /* Tints real continents into lush vivid green */
          roughness={0.25}
          metalness={0.4}
          emissive="#047857"            /* Inner glowing emerald pulse */
          emissiveIntensity={0.65}
          emissiveMap={rawTexture}      /* Continents glow bright while oceans stay dark */
        />
      </mesh>

      {/* Outer Cyan Atmosphere Rim Glow */}
      <mesh>
        <sphereGeometry args={[1.275, 32, 32]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>

      {/* Golden Intercontinental Arcs */}
      {arcs.map((geo, idx) => (
        // @ts-ignore
        <line key={idx} geometry={geo}>
          <lineBasicMaterial color="#FACC15" transparent opacity={0.85} linewidth={2} />
        </line>
      ))}

      {/* Validator Starflare Node Points */}
      {nodes.map((n, idx) => {
        const [x, y, z] = latLngToVec3(n.lat, n.lng, 1.26);
        return (
          <group key={idx} position={[x, y, z]}>
            <mesh>
              <sphereGeometry args={[n.size, 16, 16]} />
              <meshBasicMaterial color={n.color} />
            </mesh>
            {n.beacon && (
              <mesh>
                <sphereGeometry args={[n.size * 2.2, 16, 16]} />
                <meshBasicMaterial color="#FEF08A" transparent opacity={0.45} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

// 3. Main Export Canvas
export default function GlobeScene() {
  return (
    <div className="w-full h-full min-h-[160px] relative select-none flex items-center justify-center">
      <Canvas camera={{ position: [0, 0.2, 4.0], fov: 42 }}>
        <ambientLight intensity={1.8} />
        <directionalLight position={[6, 4, 6]} intensity={2.8} color="#A7F3D0" />
        <pointLight position={[-8, -5, -8]} intensity={1.8} color="#00E5FF" />

        <Float speed={1.1} rotationIntensity={0.2} floatIntensity={0.3}>
          <group>
            {/* Real Earth Model in Cyber-Green Color */}
            <React.Suspense fallback={null}>
              <CyberGreenEarth />
            </React.Suspense>

            {/* Orbit Ring 1 (Gold) */}
            <OrbitalFilament
              radius={1.72}
              tiltX={Math.PI / 3.2}
              tiltY={Math.PI / 6}
              tiltZ={0}
              color="#FACC15"
              speed={0.0035}
            />

            {/* Orbit Ring 2 (Cyan) */}
            <OrbitalFilament
              radius={1.82}
              tiltX={-Math.PI / 3.6}
              tiltY={-Math.PI / 4}
              tiltZ={Math.PI / 5}
              color="#00E5FF"
              speed={-0.004}
            />

            {/* Orbit Ring 3 (Emerald) */}
            <OrbitalFilament
              radius={1.94}
              tiltX={Math.PI / 2.2}
              tiltY={0}
              tiltZ={Math.PI / 8}
              color="#00E599"
              speed={0.005}
            />
          </group>
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
      </Canvas>
    </div>
  );
}