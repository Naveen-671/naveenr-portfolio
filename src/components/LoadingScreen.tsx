import { useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function LoadingMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.5;
      meshRef.current.rotation.y = t * 0.7;
      meshRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.1);
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.5;
      wireRef.current.rotation.y = t * 0.7;
      wireRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.1);
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial wireframe transparent opacity={0.15} color="#3b82f6" />
      </mesh>
      <lineSegments ref={wireRef}>
        <edgesGeometry args={[new THREE.IcosahedronGeometry(1.5, 1)]} />
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.4} />
      </lineSegments>
    </group>
  );
}

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFading(true);
          setTimeout(onComplete, 800);
          return 100;
        }
        // Accelerating progress
        const increment = prev < 60 ? 3 : prev < 90 ? 2 : 1;
        return Math.min(prev + increment, 100);
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center transition-opacity duration-700 ${fading ? 'opacity-0' : 'opacity-100'}`}
    >
      {/* 3D Scene */}
      <div className="w-48 h-48 mb-8">
        <Canvas camera={{ position: [0, 0, 4], fov: 50 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[3, 3, 3]} intensity={0.5} color="#3b82f6" />
          <pointLight position={[-3, -3, 3]} intensity={0.3} color="#8b5cf6" />
          <LoadingMesh />
        </Canvas>
      </div>

      {/* Text */}
      <h2 className="text-xl font-bold gradient-text mb-6">Naveen R</h2>

      {/* Progress bar */}
      <div className="w-48 h-[2px] bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-100 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, hsl(var(--neon-blue)), hsl(var(--neon-purple)), hsl(var(--neon-cyan)))',
          }}
        />
      </div>

      <p className="text-xs text-muted-foreground mt-3 font-mono tabular-nums">{progress}%</p>
    </div>
  );
}
