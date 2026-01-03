"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const ParticleField = () => {
  const particlesRef = useRef<THREE.Points | null>(null);

  const particleCount = 2000;
  const maxRadius = 150;
  const VELOCITY_SCALE = 0.2;

  const { positions, colors, velocities } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color().setHSL(0.51, 1, 0.5), // cyan
      new THREE.Color().setHSL(0.88, 1, 0.6), // magenta
      new THREE.Color().setHSL(0.75, 1, 0.65), // purple
    ] as const;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // ✅ Uniform distribution inside sphere
      const radius = maxRadius * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      const color = palette[Math.floor(Math.random() * palette.length)]!;
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      velocities[i3] = (Math.random() - 0.5) * VELOCITY_SCALE;
      velocities[i3 + 1] = (Math.random() - 0.5) * VELOCITY_SCALE;
      velocities[i3 + 2] = (Math.random() - 0.5) * VELOCITY_SCALE;
    }

    return { positions, colors, velocities };
  }, [particleCount, maxRadius]);

  useFrame((state, delta) => {
    const points = particlesRef.current;
    if (!points) return;

    const positionAttr = points.geometry.getAttribute(
      "position"
    ) as THREE.BufferAttribute;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      positions[i3] += velocities[i3] * delta;
      positions[i3 + 1] += velocities[i3 + 1] * delta;
      positions[i3 + 2] += velocities[i3 + 2] * delta;

      // Wrap bounds
      for (let axis = 0; axis < 3; axis++) {
        const idx = i3 + axis;
        if (positions[idx] > maxRadius) positions[idx] = -maxRadius;
        else if (positions[idx] < -maxRadius) positions[idx] = maxRadius;
      }
    }

    positionAttr.needsUpdate = true;

    points.rotation.y += delta * 0.02;
    points.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
  });

  return (
    <points ref={particlesRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute args={[positions, 3]} attach="attributes-position" />
        <bufferAttribute args={[colors, 3]} attach="attributes-color" />
      </bufferGeometry>

      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
};
