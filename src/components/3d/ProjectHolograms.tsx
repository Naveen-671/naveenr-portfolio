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
      meshRef.current.position.y = position[1] + Math.sin(t * 0.6 + delay) * 0.15;
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.04 + Math.sin(t * 1.2 + delay) * 0.02;
    }
    if (edgeRef.current) {
      edgeRef.current.position.y = position[1] + Math.sin(t * 0.6 + delay) * 0.15;
      const mat = edgeRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.15 + Math.sin(t * 1.2 + delay) * 0.05;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <planeGeometry args={[1.8, 1.2]} />
        <meshBasicMaterial color={color} transparent opacity={0.05} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments ref={edgeRef} position={position} rotation={rotation}>
        <edgesGeometry args={[new THREE.PlaneGeometry(1.8, 1.2)]} />
        <lineBasicMaterial color={color} transparent opacity={0.2} />
      </lineSegments>
    </group>
  );
}

function ConnectorLines() {
  const ref = useRef<THREE.Points>(null);
  const count = 150;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#8b5cf6" transparent opacity={0.35} sizeAttenuation />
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
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.08, 0.03);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.04, 0.03);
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
        <ambientLight intensity={0.1} />
        <HologramScene />
      </Canvas>
    </div>
  );
}
