import { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function MorphingMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);
  const ringRefs = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.4;
      meshRef.current.rotation.y = t * 0.6;
      // Subtle breathing scale
      meshRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.08);
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.4;
      wireRef.current.rotation.y = t * 0.6;
      wireRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.08);
    }
    // Orbiting rings
    ringRefs.current.forEach((ring, i) => {
      if (ring) {
        const speed = [0.3, -0.2, 0.15][i];
        ring.rotation.z = t * speed;
        ring.rotation.x = Math.PI / (2 + i) + Math.sin(t * speed * 0.5) * 0.2;
      }
    });
  });

  return (
    <group>
      {/* Main icosahedron */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial wireframe transparent opacity={0.08} color="#3b82f6" />
      </mesh>

      {/* Edge wireframe */}
      <lineSegments ref={wireRef}>
        <edgesGeometry args={[new THREE.IcosahedronGeometry(1.5, 2)]} />
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.25} />
      </lineSegments>

      {/* Orbiting rings */}
      {[2.0, 2.4, 2.8].map((radius, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) ringRefs.current[i] = el; }}
        >
          <torusGeometry args={[radius, 0.005, 16, 80]} />
          <meshBasicMaterial
            color={['#3b82f6', '#8b5cf6', '#06b6d4'][i]}
            transparent
            opacity={0.2}
          />
        </mesh>
      ))}

      {/* Orbiting particles on rings */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 2.0 + (i % 3) * 0.4;
        return (
          <mesh key={`particle-${i}`} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.6} />
          </mesh>
        );
      })}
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
        const increment = prev < 60 ? 3 : prev < 90 ? 2 : 1;
        return Math.min(prev + increment, 100);
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center transition-opacity duration-700 ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      {/* 3D Scene */}
      <div className="w-64 h-64 mb-8">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.2} />
          <pointLight position={[3, 3, 3]} intensity={0.5} color="#3b82f6" />
          <pointLight position={[-3, -3, 3]} intensity={0.3} color="#8b5cf6" />
          <pointLight position={[0, 3, -3]} intensity={0.2} color="#06b6d4" />
          <MorphingMesh />
        </Canvas>
      </div>

      {/* Text */}
      <h2 className="text-2xl font-bold gradient-text mb-2">Naveen R</h2>
      <p className="text-xs text-muted-foreground mb-6 tracking-widest uppercase">AI Engineer · Full Stack Developer</p>

      {/* Progress bar */}
      <div className="w-56 h-[2px] bg-muted rounded-full overflow-hidden">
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
