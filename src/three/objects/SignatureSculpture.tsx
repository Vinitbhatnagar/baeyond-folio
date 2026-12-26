import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createMobiusGeometry() {
  const segments = 200;
  const radialSegments = 32;
  const R = 1.6;
  const w = 0.35;
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const u = (i / segments) * Math.PI * 2;
    const cosU = Math.cos(u);
    const sinU = Math.sin(u);
    const twist = u / 2;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);
    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const r = w * (0.6 + 0.4 * Math.cos(v));
      const x = (R + r * cosT) * cosU;
      const y = r * sinT;
      const z = (R + r * cosT) * sinU;
      positions.push(x, y, z);
      // normal approx
      normals.push(cosU, 1, sinU);
      uvs.push(i / segments, j / radialSegments);
    }
  }
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;
      const b = a + radialSegments + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export default function SignatureSculpture() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geom = useMemo(() => createMobiusGeometry(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.y = t * 0.08;
    meshRef.current.rotation.x = Math.sin(t * 0.15) * 0.05;
    meshRef.current.position.y = Math.sin(t * 0.4) * 0.08;
  });

  return (
    <mesh ref={meshRef} geometry={geom}>
      <meshStandardMaterial
        color="#C7C9D1"
        metalness={0.95}
        roughness={0.12}
        envMapIntensity={1.4}
      />
    </mesh>
  );
}
