"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles as Particles, Cloud } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function AnimatedParticles() {
  return <Particles count={300} speed={0.05} scale={150} />;
}

function LowPolyMountains() {
  const mountainRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (mountainRef.current) {
      mountainRef.current.rotation.z += 0.0001;
    }
  });

  return (
    <mesh ref={mountainRef} position={[0, -2, -50]} scale={[80, 40, 40]}>
      <coneGeometry args={[1, 2, 8]} />
      <meshStandardMaterial
        color="#1e293b"
        emissive="#0f172a"
        emissiveIntensity={0.1}
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  );
}

function MovingClouds() {
  return (
    <>
      <Cloud
        position={[-20, 8, -60]}
        scale={[15, 8, 1]}
        speed={0.02}
        opacity={0.2}
        color="#64748b"
      />
      <Cloud
        position={[15, 5, -50]}
        scale={[20, 10, 1]}
        speed={0.015}
        opacity={0.15}
        color="#475569"
      />
      <Cloud
        position={[0, 12, -70]}
        scale={[25, 12, 1]}
        speed={0.01}
        opacity={0.1}
        color="#334155"
      />
    </>
  );
}

function CinematicLighting() {
  return (
    <>
      <ambientLight intensity={0.4} color="#64748b" />
      <directionalLight
        position={[30, 50, 40]}
        intensity={1.2}
        color="#f3f4f6"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[-40, 30, -50]} intensity={0.6} color="#0ea5e9" />
      <pointLight position={[0, 20, 0]} intensity={0.3} distance={100} color="#3b82f6" />
    </>
  );
}

export function CinematicNatureBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <Canvas
        camera={{ position: [0, 5, 30], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#02040b"]} />
        
        <CinematicLighting />
        <LowPolyMountains />
        <MovingClouds />
        <AnimatedParticles />

        <fog attach="fog" args={["#02040b", 20, 120]} />
      </Canvas>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-950/5 to-slate-950/30" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent" />
    </div>
  );
}

function LuxuryCar() {
  const carRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (carRef.current) {
      carRef.current.position.x = Math.sin(Date.now() * 0.0002) * 2;
      carRef.current.position.y = Math.cos(Date.now() * 0.0001) * 0.5;
    }
  });

  return (
    <group ref={carRef} position={[0, 2, -40]}>
      {/* Car body - simplified */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[6, 2, 12]} />
        <meshStandardMaterial
          color="#1a1a1a"
          roughness={0.15}
          metalness={0.95}
          emissive="#0f172a"
        />
      </mesh>
      {/* Headlights glow */}
      <pointLight position={[1.5, 0.8, 5]} intensity={2} color="#fbbf24" distance={15} />
      <pointLight position={[-1.5, 0.8, 5]} intensity={2} color="#fbbf24" distance={15} />
    </group>
  );
}

function WetRoad() {
  return (
    <mesh position={[0, -3, -40]} rotation={[-Math.PI / 8, 0, 0]}>
      <planeGeometry args={[150, 200]} />
      <meshStandardMaterial
        color="#0f172a"
        roughness={0.2}
        metalness={0.8}
        envMapIntensity={1}
      />
    </mesh>
  );
}

function NeonReflections() {
  return (
    <group>
      <directionalLight
        position={[50, 30, -50]}
        intensity={1.5}
        color="#f3f4f6"
        castShadow
      />
      <directionalLight position={[-40, 20, 30]} intensity={0.8} color="#0ea5e9" />
      <pointLight position={[0, 10, 0]} intensity={0.5} distance={80} color="#ec4899" />
      <pointLight position={[30, 5, -60]} intensity={0.6} color="#10b981" />
    </group>
  );
}

export function LuxuryAutomotiveBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <Canvas
        camera={{ position: [0, 8, 35], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#02040b"]} />

        <NeonReflections />
        <LuxuryCar />
        <WetRoad />
        <AnimatedParticles />

        <fog attach="fog" args={["#02040b", 15, 100]} />
      </Canvas>

      {/* Overlay gradients */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-slate-950/10 to-slate-950/40" />
      <div className="absolute inset-0 bg-linear-to-tr from-transparent via-transparent to-slate-950/50" />
    </div>
  );
}
