"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const GridFloor = () => {
  const gridRef = useRef<THREE.Group | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value =
        state.clock.elapsedTime;
    }
  });

  useEffect(() => {
    return () => {
      materialRef.current?.dispose();
    };
  }, []);

  return (
    <group
      ref={gridRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, 0]}
    >
      <mesh>
        <planeGeometry args={[200, 200, 50, 50]} />
        <shaderMaterial
          ref={materialRef}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
          uniforms={{
            time: { value: 0 },
            primaryColor: {
              value: new THREE.Color().setHSL(0.51, 1, 0.5),
            },
            secondaryColor: {
              value: new THREE.Color().setHSL(0.88, 1, 0.6),
            },
          }}
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            precision highp float;

            uniform float time;
            uniform vec3 primaryColor;
            uniform vec3 secondaryColor;
            varying vec2 vUv;

            void main() {
              vec2 uv = vUv * 20.0;

              vec2 grid = abs(fract(uv - 0.5) - 0.5) / fwidth(uv);
              float line = min(grid.x, grid.y);
              float gridAlpha = 1.0 - min(line, 1.0);

              float pulse = sin(time * 2.0 + vUv.y * 10.0) * 0.5 + 0.5;
              vec3 color = mix(primaryColor, secondaryColor, pulse * 0.4);

              float dist = length(vUv - 0.5) * 2.0;
              float fade = 1.0 - smoothstep(0.3, 1.0, dist);

              gl_FragColor = vec4(color, gridAlpha * 0.55 * fade);
            }
          `}
        />
      </mesh>
    </group>
  );
};
