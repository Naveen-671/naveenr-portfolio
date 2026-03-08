import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function NeuralMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const { pointer } = useThree();

  const { nodePositions, lineGeometry } = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(2.2, 2);
    const positions = ico.attributes.position;
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < positions.count; i++) {
      nodes.push(new THREE.Vector3(positions.getX(i), positions.getY(i), positions.getZ(i)));
    }

    // Create connection lines between nearby nodes
    const linePositions: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.0) {
          linePositions.push(nodes[i].x, nodes[i].y, nodes[i].z);
          linePositions.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

    return { nodePositions: positions, lineGeometry: lineGeo };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.08 + pointer.x * 0.3;
      meshRef.current.rotation.x = Math.sin(t * 0.05) * 0.1 + pointer.y * 0.2;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.08 + pointer.x * 0.3;
      pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.1 + pointer.y * 0.2;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.08 + pointer.x * 0.3;
      linesRef.current.rotation.x = Math.sin(t * 0.05) * 0.1 + pointer.y * 0.2;
    }
  });

  return (
    <group>
      {/* Wireframe mesh */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshBasicMaterial wireframe transparent opacity={0.06} color="#3b82f6" />
      </mesh>

      {/* Nodes as points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodePositions.count}
            array={nodePositions.array as Float32Array}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#60a5fa" transparent opacity={0.9} sizeAttenuation />
      </points>

      {/* Connection lines */}
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}

function FloatingParticles() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={200} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#8b5cf6" transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

function OrbitingRing({ radius, speed, color }: { radius: number; speed: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.getElapsedTime() * speed;
      ref.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.getElapsedTime() * speed * 0.5) * 0.2;
    }
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.008, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.2} />
    </mesh>
  );
}

export default function NeuralNetwork3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={0.5} color="#3b82f6" />
        <pointLight position={[-5, -5, 5]} intensity={0.3} color="#8b5cf6" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <NeuralMesh />
        </Float>

        <OrbitingRing radius={3.2} speed={0.15} color="#3b82f6" />
        <OrbitingRing radius={3.8} speed={-0.1} color="#8b5cf6" />
        <OrbitingRing radius={4.3} speed={0.08} color="#06b6d4" />

        <FloatingParticles />
      </Canvas>
    </div>
  );
}
