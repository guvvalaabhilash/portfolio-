"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Environment, Stars, Text, PerspectiveCamera, Sparkles as Particles } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";

function AnimatedTypography() {
  const groupRef = useRef<THREE.Group>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    if (groupRef.current) {
      gsap.fromTo(
        groupRef.current.position,
        { z: -8, opacity: 0 },
        { z: 0, duration: 2, ease: "power2.out" }
      );
    }
  }, []);

  return (
    <group ref={groupRef}>
      <Text
        position={[0, 1.2, 0]}
        fontSize={1.2}
        color="#94a3b8"
        letterSpacing={0.12}
        maxWidth={10}
        textAlign="center"
        font="/fonts/inter-bold.woff"
      >
        Hello 👋 I'm
      </Text>
      <Text
        position={[0, 0, 0]}
        fontSize={2.4}
        color="#ffffff"
        letterSpacing={0.08}
        maxWidth={10}
        textAlign="center"
        font="/fonts/inter-bold.woff"
      >
        Abhilash Guvvala
      </Text>
      <Text
        position={[0, -1.2, 0]}
        fontSize={0.8}
        color="#64748b"
        letterSpacing={0.1}
        maxWidth={12}
        textAlign="center"
      >
        Creative Developer • Problem Solver
      </Text>
    </group>
  );
}

function FloatingTechOrb({ position, color, label }: { position: [number, number, number]; color: string; label: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const labelRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.008;
      meshRef.current.rotation.y += 0.012;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 0.8) * 0.002;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.4} position={position}>
      <group ref={labelRef}>
        <mesh ref={meshRef} castShadow>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            roughness={0.1}
            metalness={0.85}
            transparent
            opacity={0.92}
          />
        </mesh>
        <pointLight position={[0, 0, 0.8]} intensity={1.2} color={color} distance={4} />
      </group>
    </Float>
  );
}

function CinematicCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const startTimeRef = useRef(Date.now());

  useFrame(({ camera }) => {
    const elapsed = (Date.now() - startTimeRef.current) / 1000;
    
    // Subtle cinematic pan
    camera.position.x = Math.sin(elapsed * 0.1) * 0.3;
    camera.position.y = 0.2 + Math.cos(elapsed * 0.08) * 0.15;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function AdvancedHeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-100">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={Math.min(window.devicePixelRatio, 2)}
      >
        <color attach="background" args={["#02040b"]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.65} />
        <directionalLight position={[10, 15, 8]} intensity={1.4} castShadow />
        <directionalLight position={[-8, 5, -10]} intensity={0.7} color="#10b981" />
        <pointLight position={[0, 0, 0]} intensity={0.4} distance={20} color="#3b82f6" />

        {/* Environment */}
        <Stars radius={150} depth={80} count={2200} factor={5.2} saturation={0.08} fade speed={0.15} />
        <Environment preset="city" />
        <Particles count={800} speed={0.5} />

        {/* Cinematic Camera */}
        <CinematicCamera />

        {/* Main Animation */}
        <AnimatedTypography />

        {/* Floating Tech Objects */}
        <FloatingTechOrb position={[3.5, 1.5, -2]} color="#3b82f6" label="React" />
        <FloatingTechOrb position={[-3.2, -1, -1.8]} color="#10b981" label="Three.js" />
        <FloatingTechOrb position={[2, -2.2, 0.5]} color="#0ea5e9" label="Next.js" />
        <FloatingTechOrb position={[-2.8, 1.8, -0.5]} color="#8b5cf6" label="GSAP" />

        {/* Decorative Elements */}
        <Float speed={0.8} rotationIntensity={0.3} floatIntensity={1}>
          <mesh rotation={[0.3, 1.1, 0.2]}>
            <torusKnotGeometry args={[1.8, 0.35, 140, 28]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.15}
              metalness={0.88}
              emissive="#164e9f"
              emissiveIntensity={0.22}
            />
          </mesh>
        </Float>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={6}
          maxDistance={18}
          autoRotate
          autoRotateSpeed={0.12}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  );
}
