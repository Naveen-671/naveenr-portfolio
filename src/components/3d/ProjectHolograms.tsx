import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function HologramPanel({ position, rotation, color, delay }: {
  position: [number, number, number];
  rotation?: [number, number, number];
  color: string;
  delay: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const edgeRef = useRef<THREE.LineSegments>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(t * 0.6 + delay) * 0.2;
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.12 + Math.sin(t * 1.2 + delay) * 0.05;
    }
    if (edgeRef.current) {
      edgeRef.current.position.y = position[1] + Math.sin(t * 0.6 + delay) * 0.2;
      const mat = edgeRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.4 + Math.sin(t * 1.2 + delay) * 0.15;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <planeGeometry args={[2, 1.4]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments ref={edgeRef} position={position} rotation={rotation}>
        <edgesGeometry args={[new THREE.PlaneGeometry(2, 1.4)]} />
        <lineBasicMaterial color={color} transparent opacity={0.5} />
      </lineSegments>
    </group>
  );
}

function ConnectorLines() {
  const ref = useRef<THREE.Points>(null);
  const count = 250;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#8b5cf6" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function HologramScene() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const panels = useMemo(() => [
    { position: [-2.5, 0.5, -1] as [number, number, number], rotation: [0, 0.3, 0] as [number, number, number], color: '#3b82f6', delay: 0 },
    { position: [-0.8, -0.3, -0.5] as [number, number, number], rotation: [0, 0.1, 0.02] as [number, number, number], color: '#8b5cf6', delay: 1.5 },
    { position: [0.8, 0.6, -0.8] as [number, number, number], rotation: [0, -0.15, -0.03] as [number, number, number], color: '#06b6d4', delay: 3 },
    { position: [2.5, -0.2, -1.2] as [number, number, number], rotation: [0, -0.3, 0.01] as [number, number, number], color: '#3b82f6', delay: 4.5 },
  ], []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.12, 0.03);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.06, 0.03);
    }
  });

  return (
    <group ref={groupRef}>
      {panels.map((p, i) => (
        <HologramPanel key={i} {...p} />
      ))}
      <ConnectorLines />
    </group>
  );
}

export default function ProjectHolograms() {
  return (
    <div className="absolute inset-0 z-0 hidden md:block">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.25} />
        <pointLight position={[3, 3, 3]} intensity={0.5} color="#3b82f6" />
        <pointLight position={[-3, -2, 2]} intensity={0.3} color="#8b5cf6" />
        <HologramScene />
      </Canvas>
    </div>
  );
}
