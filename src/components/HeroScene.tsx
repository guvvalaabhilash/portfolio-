"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Environment, Stars, Text } from "@react-three/drei";

function FloatingObject({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  return (
    <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.6}>
      <mesh position={position} scale={scale} castShadow>
        <icosahedronGeometry args={[0.95, 2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.22}
          roughness={0.16}
          metalness={0.9}
          transparent
          opacity={0.94}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-95">
      <Canvas camera={{ position: [0, 0, 12], fov: 35 }} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={["#02040b"]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[8, 12, 6]} intensity={1.2} />
        <directionalLight position={[-6, 4, -8]} intensity={0.6} color="#10b981" />
        <Stars radius={120} depth={60} count={1800} factor={4} saturation={0.1} fade speed={0.2} />
        <Environment preset="city" />

        <Float speed={1.1} rotationIntensity={0.4} floatIntensity={1.2}>
          <mesh rotation={[0.2, 0.9, 0]}>
            <torusKnotGeometry args={[1.6, 0.3, 128, 24]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.18}
              metalness={0.82}
              emissive="#164e9f"
              emissiveIntensity={0.18}
            />
          </mesh>
        </Float>

        <FloatingObject position={[2.8, 0.7, -1.2]} color="#3b82f6" scale={1.1} />
        <FloatingObject position={[-2.1, -0.6, 1.4]} color="#10b981" scale={1} />
        <FloatingObject position={[1.9, -2.3, 0.4]} color="#0ea5e9" scale={0.8} />

        <Text
          position={[0, -2.8, 0]}
          fontSize={0.7}
          color="#e2e8f0"
          maxWidth={8}
          lineHeight={1.3}
          letterSpacing={0.08}
        >
          Premium digital exhibition · elegant motion · immersive exploration
        </Text>

        <OrbitControls enablePan={false} enableZoom={true} minDistance={7} maxDistance={16} autoRotate autoRotateSpeed={0.18} enableDamping dampingFactor={0.1} />
      </Canvas>
    </div>
  );
}
