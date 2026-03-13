"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import { AdditiveBlending, Color, Vector3 } from "three";

function createSeededValue(seed: number) {
  const next = Math.sin(seed * 999.91) * 43758.5453;

  return next - Math.floor(next);
}

function WireOrb({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    const mesh = meshRef.current;

    if (!mesh) {
      return;
    }

    mesh.rotation.x = state.clock.elapsedTime * 0.12;
    mesh.rotation.y = state.clock.elapsedTime * 0.18;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[1.05, 8]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} wireframe />
    </mesh>
  );
}

function ParticleField() {
  const pointsRef = useRef<Group>(null);
  const [positions, colors] = useMemo(() => {
    const nextPositions: number[] = [];
    const nextColors: number[] = [];
    const palette = [new Color("#7cf5d2"), new Color("#7ba4ff"), new Color("#f5b66d")];

    for (let index = 0; index < 180; index += 1) {
      const radius = 3 + createSeededValue(index + 1) * 8;
      const angle = createSeededValue(index + 101) * Math.PI * 2;
      const spread = (createSeededValue(index + 1001) - 0.5) * 7;
      const vector = new Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, spread);
      const tint = palette[index % palette.length];

      nextPositions.push(vector.x, vector.y, vector.z);
      nextColors.push(tint.r, tint.g, tint.b);
    }

    return [new Float32Array(nextPositions), new Float32Array(nextColors)];
  }, []);

  useFrame((state) => {
    const group = pointsRef.current;

    if (!group) {
      return;
    }

    group.rotation.z = state.clock.elapsedTime * 0.025;
    group.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={pointsRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          sizeAttenuation
          transparent
          opacity={0.95}
          vertexColors
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function Scene() {
  const rigRef = useRef<Group>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      setPointer({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      });
    }

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useFrame((state) => {
    const rig = rigRef.current;

    if (!rig) {
      return;
    }

    rig.rotation.x += ((pointer.y * 0.18 - rig.rotation.x) * 0.035);
    rig.rotation.y += ((pointer.x * 0.22 - rig.rotation.y) * 0.035);
    rig.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.16;
  });

  return (
    <group ref={rigRef}>
      <ParticleField />
      <WireOrb position={[0, 0, 0]} color="#7ba4ff" />
      <WireOrb position={[-2.2, 1.1, -1.5]} color="#7cf5d2" />
      <WireOrb position={[2.6, -1.4, 0.8]} color="#f5b66d" />
      <mesh position={[0.6, 0.4, -2.2]} rotation={[0.3, 0.4, 0]}>
        <torusKnotGeometry args={[0.85, 0.22, 180, 24]} />
        <meshStandardMaterial color="#d7e4ff" metalness={0.45} roughness={0.15} />
      </mesh>
    </group>
  );
}

export function AnimatedBackground() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas dpr={[1, 1.8]} camera={{ position: [0, 0, 8], fov: 42 }}>
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#08111c", 6, 18]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 4, 3]} intensity={1.4} color="#ffffff" />
        <pointLight position={[-4, 2, 2]} intensity={18} distance={14} color="#7cf5d2" />
        <pointLight position={[4, -2, 3]} intensity={20} distance={16} color="#7ba4ff" />
        <pointLight position={[0, 0, 4]} intensity={14} distance={12} color="#f5b66d" />
        <Scene />
      </Canvas>
    </div>
  );
}
