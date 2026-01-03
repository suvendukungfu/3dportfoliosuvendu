import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

interface FloatingPanelProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  title: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
  children?: React.ReactNode;
  color?: 'primary' | 'secondary' | 'tertiary' | 'accent';
}

const colorMap = {
  primary: 'hsl(185, 100%, 50%)',
  secondary: 'hsl(320, 100%, 60%)',
  tertiary: 'hsl(270, 100%, 65%)',
  accent: 'hsl(150, 100%, 50%)',
};

export const FloatingPanel = ({
  position,
  rotation = [0, 0, 0],
  title,
  icon,
  isActive,
  onClick,
  children,
  color = 'primary',
}: FloatingPanelProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const glowColor = colorMap[color];

  useFrame((state) => {
    if (groupRef.current) {
      // Floating animation
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.3;
      
      // Subtle rotation when not active
      if (!isActive) {
        groupRef.current.rotation.y = rotation[1] + Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
      }
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <Html
        transform
        distanceFactor={10}
        style={{
          width: isActive ? '500px' : '200px',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          pointerEvents: 'auto',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          onClick={onClick}
          className={`
            glass-panel p-6 cursor-pointer transition-all duration-500
            ${isActive ? 'neon-border' : 'hover:scale-105'}
          `}
          style={{
            borderColor: glowColor,
            boxShadow: isActive 
              ? `0 0 40px ${glowColor}40, 0 0 80px ${glowColor}20, inset 0 0 30px ${glowColor}10`
              : `0 0 20px ${glowColor}20`,
          }}
        >
          {/* Panel Header */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">{icon}</span>
            <h3 
              className="font-display text-lg uppercase tracking-wider"
              style={{ color: glowColor, textShadow: `0 0 10px ${glowColor}` }}
            >
              {title}
            </h3>
            {/* Status indicator */}
            <div 
              className="ml-auto w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: glowColor, boxShadow: `0 0 10px ${glowColor}` }}
            />
          </div>

          {/* Panel Content */}
          {isActive && children && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="text-foreground/90 font-body"
            >
              {children}
            </motion.div>
          )}

          {/* Expand hint when not active */}
          {!isActive && (
            <p className="text-sm text-muted-foreground font-body">
              Click to explore →
            </p>
          )}

          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2" style={{ borderColor: glowColor }} />
          <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2" style={{ borderColor: glowColor }} />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2" style={{ borderColor: glowColor }} />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2" style={{ borderColor: glowColor }} />
        </motion.div>
      </Html>
    </group>
  );
};
