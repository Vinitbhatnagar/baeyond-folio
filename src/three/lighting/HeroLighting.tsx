import { Environment } from '@react-three/drei';

export default function HeroLighting() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 3]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-3, 2, -2]} intensity={0.6} color="#E8B4B8" distance={8} />
      <pointLight position={[0, -3, 2]} intensity={0.3} color="#ffffff" distance={6} />
      <Environment preset="studio" />
    </>
  );
}
