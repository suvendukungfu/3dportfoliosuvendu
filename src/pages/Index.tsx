import { Scene3D } from '@/components/3d/Scene3D';
import { HUD } from '@/components/ui/HUD';

const Index = () => {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      <Scene3D />
      <HUD />
    </main>
  );
};

export default Index;
