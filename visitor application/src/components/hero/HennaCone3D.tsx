"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function HennaCone() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.25;
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.08;
  });

  const emerald = "#0E5B52";
  const gold = "#8A8E4B";

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.5}>
        <mesh position={[0, 0.2, 0]}>
          <coneGeometry args={[0.55, 1.8, 24]} />
          <meshStandardMaterial
            color={emerald}
            metalness={0.35}
            roughness={0.4}
          />
        </mesh>

        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.56, 0.58, 0.12, 24]} />
          <meshStandardMaterial color={gold} metalness={0.7} roughness={0.25} />
        </mesh>

        <mesh position={[0, 1.15, 0]}>
          <coneGeometry args={[0.08, 0.35, 12]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.35} />
        </mesh>

        <mesh position={[0, 0.1, 0.52]}>
          <planeGeometry args={[0.5, 0.7]} />
          <meshStandardMaterial
            color="#F5F0E8"
            transparent
            opacity={0.35}
            metalness={0.2}
            roughness={0.1}
          />
        </mesh>

        {[0.5, 0.8].map((y, i) => (
          <mesh key={i} position={[0, y - 0.5, 0]}>
            <torusGeometry args={[0.54, 0.008, 6, 32]} />
            <meshStandardMaterial color={gold} metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.45} color="#F5F0E8" />
      <directionalLight position={[5, 8, 5]} intensity={1.4} color="#8A8E4B" />
      <directionalLight position={[-4, 3, -2]} intensity={0.6} color="#0E5B52" />
    </>
  );
}

type HennaCone3DProps = {
  className?: string;
  active?: boolean;
};

export default function HennaCone3D({ className, active = true }: HennaCone3DProps) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0.5, 4.5], fov: 35 }}
        dpr={[1, 1.25]}
        frameloop={active ? "always" : "never"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <SceneLights />
        <HennaCone />
        <fog attach="fog" args={["#16342F", 8, 16]} />
      </Canvas>
    </div>
  );
}

export function useHeroVisible(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return visible;
}
