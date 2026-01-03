import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { ParticleField } from './ParticleField';
import { GridFloor } from './GridFloor';
import { FloatingPanel } from './FloatingPanel';
import { AboutContent } from '../panels/AboutContent';
import { SkillsContent } from '../panels/SkillsContent';
import { ProjectsContent } from '../panels/ProjectsContent';
import { ExperienceContent } from '../panels/ExperienceContent';
import { ContactContent } from '../panels/ContactContent';

interface PanelData {
  id: string;
  title: string;
  icon: string;
  position: [number, number, number];
  rotation: [number, number, number];
  color: 'primary' | 'secondary' | 'tertiary' | 'accent';
  content: React.ReactNode;
}

const CameraController = ({ activePanel }: { activePanel: string | null }) => {
  const { camera } = useThree();
  const targetPosition = useRef(new THREE.Vector3(0, 5, 25));

  useFrame(() => {
    // Smooth camera movement
    camera.position.lerp(targetPosition.current, 0.02);
    camera.lookAt(0, 0, 0);
  });

  return null;
};

const SceneContent = () => {
  const [activePanel, setActivePanel] = useState<string | null>(null);

  const panels: PanelData[] = [
    {
      id: 'about',
      title: 'About Me',
      icon: '👤',
      position: [-12, 3, 0],
      rotation: [0, 0.3, 0],
      color: 'primary',
      content: <AboutContent />,
    },
    {
      id: 'skills',
      title: 'Skills',
      icon: '⚡',
      position: [-6, 0, 8],
      rotation: [0, 0.15, 0],
      color: 'secondary',
      content: <SkillsContent />,
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: '🚀',
      position: [0, 5, 5],
      rotation: [0, 0, 0],
      color: 'tertiary',
      content: <ProjectsContent />,
    },
    {
      id: 'experience',
      title: 'Experience',
      icon: '💼',
      position: [6, 0, 8],
      rotation: [0, -0.15, 0],
      color: 'accent',
      content: <ExperienceContent />,
    },
    {
      id: 'contact',
      title: 'Contact',
      icon: '📡',
      position: [12, 3, 0],
      rotation: [0, -0.3, 0],
      color: 'primary',
      content: <ContactContent />,
    },
  ];

  const handlePanelClick = (id: string) => {
    setActivePanel(activePanel === id ? null : id);
  };

  return (
    <>
      <CameraController activePanel={activePanel} />
      
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[-10, 10, -10]} intensity={0.3} color="#ff00ff" />
      <pointLight position={[0, -10, 0]} intensity={0.2} color="#8b5cf6" />
      
      {/* Environment */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ParticleField />
      <GridFloor />

      {/* Floating Panels */}
      {panels.map((panel) => (
        <FloatingPanel
          key={panel.id}
          position={panel.position}
          rotation={panel.rotation}
          title={panel.title}
          icon={panel.icon}
          color={panel.color}
          isActive={activePanel === panel.id}
          onClick={() => handlePanelClick(panel.id)}
        >
          {panel.content}
        </FloatingPanel>
      ))}

      {/* Camera controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={15}
        maxDistance={50}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
        autoRotate={!activePanel}
        autoRotateSpeed={0.3}
      />
    </>
  );
};

export const Scene3D = () => {
  return (
    <div className="w-full h-screen bg-background">
      <Canvas
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 5, 25]} fov={60} />
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
};
