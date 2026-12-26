import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import HeroLighting from '../lighting/HeroLighting';
import SignatureSculpture from '../objects/SignatureSculpture';

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <HeroLighting />
        <SignatureSculpture />
      </Suspense>
    </Canvas>
  );
}
