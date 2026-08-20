"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { TextureLoader } from "three";
import { Layers, Globe, Plus, Minus, Maximize2 } from "lucide-react";

function latLngToVec3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

const INDIA_HUBS = [
  { name: "Ludhiana", sub: "Punjab Hub", lat: 30.9, lng: 75.85, color: "#00E599" },
  { name: "Lucknow", sub: "UP Hub", lat: 26.84, lng: 80.94, color: "#00E599" },
  { name: "Kolkata", sub: "East Hub", lat: 22.57, lng: 88.36, color: "#00E599" },
  { name: "Nagpur", sub: "Central Hub", lat: 21.14, lng: 79.08, color: "#00E599" },
  { name: "Mumbai", sub: "West Hub", lat: 19.07, lng: 72.87, color: "#00E599" },
  { name: "Hyderabad", sub: "South Hub", lat: 17.38, lng: 78.48, color: "#FACC15" },
  { name: "Bangalore", sub: "Karnataka Hub", lat: 12.97, lng: 77.59, color: "#00E599" },
  { name: "Chennai", sub: "Tamil Nadu Hub", lat: 13.08, lng: 80.27, color: "#A855F7" },
];

const CORRIDORS = [
  { from: 0, to: 1 }, // Ludhiana -> Lucknow
  { from: 1, to: 2 }, // Lucknow -> Kolkata
  { from: 0, to: 4 }, // Ludhiana -> Mumbai
  { from: 1, to: 3 }, // Lucknow -> Nagpur
  { from: 4, to: 3 }, // Mumbai -> Nagpur
  { from: 3, to: 5 }, // Nagpur -> Hyderabad
  { from: 5, to: 6 }, // Hyderabad -> Bangalore
  { from: 6, to: 7 }, // Bangalore -> Chennai
  { from: 2, to: 5 }, // Kolkata -> Hyderabad
];

function EarthGlobeWithIndiaMesh() {
  const globeGroup = useRef<THREE.Group>(null);
  const texture = useLoader(TextureLoader, "/earth-texture.jpg");

  const arcs = useMemo(() => {
    return CORRIDORS.map((c) => {
      const p1 = new THREE.Vector3(...latLngToVec3(INDIA_HUBS[c.from].lat, INDIA_HUBS[c.from].lng, 2.02));
      const p2 = new THREE.Vector3(...latLngToVec3(INDIA_HUBS[c.to].lat, INDIA_HUBS[c.to].lng, 2.02));
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(2.18);
      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      return new THREE.BufferGeometry().setFromPoints(curve.getPoints(30));
    });
  }, []);

  useFrame((_, delta) => {
    if (globeGroup.current) {
      globeGroup.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <group ref={globeGroup} rotation={[0.2, 3.8, -0.1]}>
      {/* High-Resolution Earth Sphere */}
      <mesh>
        <sphereGeometry args={[2.0, 64, 64]} />
        <meshStandardMaterial map={texture} roughness={0.35} metalness={0.2} emissive="#03261c" emissiveIntensity={0.3} />
      </mesh>

      {/* Outer Cyan Atmosphere Rim */}
      <mesh>
        <sphereGeometry args={[2.05, 32, 32]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.08} side={THREE.BackSide} />
      </mesh>

      {/* Animated Glowing Freight Corridors */}
      {arcs.map((geo, i) => (
        // @ts-ignore
        <line key={i} geometry={geo}>
          <lineBasicMaterial color="#00E599" transparent opacity={0.8} linewidth={2} />
        </line>
      ))}

      {/* Hub Pins on Indian Subcontinent */}
      {INDIA_HUBS.map((hub, idx) => {
        const pos = latLngToVec3(hub.lat, hub.lng, 2.03);
        return (
          <group key={idx} position={pos}>
            <mesh>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshBasicMaterial color={hub.color} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshBasicMaterial color={hub.color} transparent opacity={0.3} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function PanIndiaAgroStage() {
  return (
    <div className="relative w-full h-[400px] bg-[#04110E] border border-[#103026] rounded-3xl overflow-hidden shadow-2xl">
      
      {/* Top Overlay Badge */}
      <div className="absolute top-5 left-6 z-10">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold tracking-wider text-white uppercase font-sans">
            PAN-INDIA AGRO NETWORK
          </h2>
          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-[#00E599] border border-emerald-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E599] animate-pulse" /> LIVE
          </span>
        </div>
        <p className="text-[11px] text-slate-400 mt-0.5">Real-time Multi-Modal Agro-Logistics Network</p>
      </div>

      {/* Left Stat Overlays */}
      <div className="absolute top-20 left-6 z-10 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#08221B] border border-[#134636] flex items-center justify-center text-[#00E599]">
            🏛
          </div>
          <div>
            <p className="text-base font-bold font-mono text-white leading-none">8</p>
            <span className="text-[10px] text-slate-400">State Hubs Synced</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#08221B] border border-[#134636] flex items-center justify-center text-[#00E5FF]">
            ⚡
          </div>
          <div>
            <p className="text-base font-bold font-mono text-white leading-none">7</p>
            <span className="text-[10px] text-slate-400">Active Freight Corridors</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#08221B] border border-[#134636] flex items-center justify-center text-purple-400">
            📍
          </div>
          <div>
            <p className="text-base font-bold font-mono text-white leading-none">124+</p>
            <span className="text-[10px] text-slate-400">District Nodes Connected</span>
          </div>
        </div>
      </div>

      {/* Right Controls Overlay */}
      <div className="absolute top-6 right-6 z-10 flex flex-col gap-2">
        <button className="w-8 h-8 rounded-xl bg-[#072019]/90 border border-[#144234] flex items-center justify-center text-slate-300 hover:text-[#00E599] transition-colors"><Globe className="w-4 h-4" /></button>
        <button className="w-8 h-8 rounded-xl bg-[#072019]/90 border border-[#144234] flex items-center justify-center text-slate-300 hover:text-[#00E599] transition-colors"><Layers className="w-4 h-4" /></button>
        <div className="pt-2 flex flex-col gap-1">
          <button className="w-8 h-8 rounded-xl bg-[#072019]/90 border border-[#144234] flex items-center justify-center text-slate-300 hover:text-[#00E599]"><Plus className="w-3.5 h-3.5" /></button>
          <button className="w-8 h-8 rounded-xl bg-[#072019]/90 border border-[#144234] flex items-center justify-center text-slate-300 hover:text-[#00E599]"><Minus className="w-3.5 h-3.5" /></button>
          <button className="w-8 h-8 rounded-xl bg-[#072019]/90 border border-[#144234] flex items-center justify-center text-slate-300 hover:text-[#00E599]"><Maximize2 className="w-3.5 h-3.5" /></button>
        </div>
      </div>

      {/* 3D WebGL Canvas */}
      <div className="w-full h-full cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 5, 5]} intensity={2.0} color="#FFFFFF" />
          <pointLight position={[-6, -4, -6]} intensity={1.2} color="#00E5FF" />
          <React.Suspense fallback={null}>
            <EarthGlobeWithIndiaMesh />
          </React.Suspense>
          <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Bottom Hub Tags Overlay */}
      <div className="absolute bottom-4 left-6 z-10 flex items-center gap-5 text-[10px] font-mono text-slate-400 bg-[#04110E]/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-[#103026]">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#00E599]" /><span className="text-slate-300">State Hub</span></div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#00E5FF]" /><span className="text-slate-300">Major Corridor</span></div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#A855F7]" /><span className="text-slate-300">District Node</span></div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#FACC15]" /><span className="text-slate-300">Active Shipment</span></div>
      </div>

      {/* Drag Hint */}
      <div className="absolute bottom-4 right-6 z-10 text-[9px] font-mono text-slate-500 bg-[#04110E]/80 px-2.5 py-1 rounded-lg border border-[#103026]">
        Drag to rotate • Scroll to zoom
      </div>
    </div>
  );
}