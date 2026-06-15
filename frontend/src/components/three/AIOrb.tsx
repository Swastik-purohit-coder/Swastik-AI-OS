"use client";

import { Canvas } from "@react-three/fiber";
import {
  Float,
  Sphere,
  MeshDistortMaterial,
  OrbitControls,
} from "@react-three/drei";

export default function AIOrb() {
  return (
    <div className="relative h-[500px] w-full flex items-center justify-center">

      {/* Glow Background */}

      <div
        className="
          absolute
          w-[350px]
          h-[350px]
          rounded-full
          bg-cyan-500/20
          blur-[120px]
          animate-pulse
        "
      />

      <Canvas
        camera={{
          position: [0, 0, 4],
          fov: 50,
        }}
      >
        <ambientLight intensity={2} />

        <directionalLight
          position={[2, 2, 2]}
          intensity={2}
        />

        <Float
          speed={1.5}
          rotationIntensity={1}
          floatIntensity={0.8}
        >
          <Sphere args={[1.2, 128, 128]}>
            <MeshDistortMaterial
              color="#06b6d4"
              distort={0.35}
              speed={2}
              roughness={0}
            />
          </Sphere>
        </Float>

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1}
        />
      </Canvas>
    </div>
  );
}