import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/* ── Holographic Monitor ── */
function HoloMonitor() {
  const groupRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const linesRef = useRef<THREE.Group>(null);

  const codeLines = useMemo(() => {
    const lines: { width: number; y: number; delay: number }[] = [];
    for (let i = 0; i < 14; i++) {
      lines.push({
        width: 0.3 + Math.random() * 0.9,
        y: 0.55 - i * 0.08,
        delay: Math.random() * Math.PI * 2,
      });
    }
    return lines;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (linesRef.current) {
      linesRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = 0.5 + Math.sin(t * 2.5 + codeLines[i].delay) * 0.3;
      });
    }
    if (screenRef.current) {
      const mat = screenRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.2 + Math.sin(t * 1.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.3, 0]}>
      {/* Monitor frame */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[2.4, 1.5, 0.04]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} emissive="#0a0a1a" emissiveIntensity={0.5} />
      </mesh>

      {/* Screen glow */}
      <mesh ref={screenRef} position={[0, 0, 0.01]}>
        <planeGeometry args={[2.2, 1.3]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.2} />
      </mesh>

      {/* Scan line */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[2.2, 0.003]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.7} />
      </mesh>

      {/* Code lines */}
      <group ref={linesRef} position={[-0.8, 0, 0.02]}>
        {codeLines.map((line, i) => (
          <mesh key={i} position={[line.width / 2, line.y, 0]}>
            <planeGeometry args={[line.width, 0.028]} />
            <meshBasicMaterial color={i % 3 === 0 ? '#a78bfa' : i % 3 === 1 ? '#60a5fa' : '#22d3ee'} transparent opacity={0.6} />
          </mesh>
        ))}
      </group>

      {/* Monitor stand */}
      <mesh position={[0, -0.85, 0]}>
        <boxGeometry args={[0.08, 0.3, 0.08]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, -1.0, 0.05]}>
        <boxGeometry args={[0.5, 0.02, 0.3]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

/* ── Floating Terminal ── */
function FloatingTerminal({ position, rotation, scale = 1 }: { position: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Group>(null);

  const termLines = useMemo(() => {
    const lines: { w: number; y: number }[] = [];
    for (let i = 0; i < 6; i++) {
      lines.push({ w: 0.15 + Math.random() * 0.4, y: 0.18 - i * 0.07 });
    }
    return lines;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 0.8 + position[0]) * 0.08;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation} scale={scale}>
      {/* Terminal bg */}
      <mesh>
        <planeGeometry args={[0.9, 0.55]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      {/* Terminal border */}
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(0.9, 0.55)]} />
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.6} />
      </lineSegments>
      {/* Terminal header bar */}
      <mesh position={[0, 0.24, 0.001]}>
        <planeGeometry args={[0.9, 0.05]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.3} />
      </mesh>
      {/* Terminal dots */}
      {[-0.37, -0.34, -0.31].map((x, i) => (
        <mesh key={i} position={[x, 0.24, 0.001]}>
          <circleGeometry args={[0.01, 8]} />
          <meshBasicMaterial color={['#ef4444', '#eab308', '#22c55e'][i]} />
        </mesh>
      ))}
      {/* Text lines */}
      {termLines.map((l, i) => (
        <mesh key={i} position={[-0.32 + l.w / 2, l.y, 0.001]}>
          <planeGeometry args={[l.w, 0.02]} />
          <meshBasicMaterial color={i === 0 ? '#22c55e' : '#94a3b8'} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ── Holographic Rings ── */
function HoloRing({ radius, speed, color, tilt }: { radius: number; speed: number; color: string; tilt: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.getElapsedTime() * speed;
      ref.current.rotation.x = tilt + Math.sin(state.clock.getElapsedTime() * speed * 0.3) * 0.15;
    }
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.008, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.35} />
    </mesh>
  );
}

/* ── Ambient Particles ── */
function AmbientParticles() {
  const ref = useRef<THREE.Points>(null);
  const count = 500;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.02;
      ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.015) * 0.08;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#60a5fa" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

/* ── Desk Surface ── */
function DeskSurface() {
  return (
    <mesh position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[4.5, 2.8]} />
      <meshStandardMaterial color="#0f172a" metalness={0.95} roughness={0.05} transparent opacity={0.6} />
    </mesh>
  );
}

/* ── Keyboard ── */
function Keyboard() {
  const keys = useMemo(() => {
    const k: { x: number; z: number; w: number }[] = [];
    for (let row = 0; row < 4; row++) {
      const cols = row === 3 ? 6 : 10;
      for (let col = 0; col < cols; col++) {
        k.push({
          x: -0.45 + col * 0.1 + (row === 3 ? 0.2 : 0),
          z: 0.5 + row * 0.1,
          w: row === 3 && col === 3 ? 0.25 : 0.07,
        });
      }
    }
    return k;
  }, []);

  return (
    <group position={[0, -1.05, 0]}>
      <mesh>
        <boxGeometry args={[1.2, 0.02, 0.5]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
      </mesh>
      {keys.map((k, i) => (
        <mesh key={i} position={[k.x, 0.02, k.z - 0.7]}>
          <boxGeometry args={[k.w, 0.015, 0.06]} />
          <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/* ── Main Scene ── */
function WorkspaceScene() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.2 + Math.sin(t * 0.1) * 0.05, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.1, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.2}>
        <HoloMonitor />
      </Float>

      <DeskSurface />
      <Keyboard />

      <Float speed={1.8} rotationIntensity={0.1} floatIntensity={0.25}>
        <FloatingTerminal position={[-2, 0.7, -0.5]} rotation={[0, 0.3, 0.05]} scale={0.9} />
      </Float>
      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.2}>
        <FloatingTerminal position={[2.1, 0.5, -0.3]} rotation={[0, -0.25, -0.03]} scale={0.8} />
      </Float>
      <Float speed={2} rotationIntensity={0.12} floatIntensity={0.3}>
        <FloatingTerminal position={[1.3, 1.4, -0.8]} rotation={[0.1, -0.15, 0.05]} scale={0.65} />
      </Float>

      <HoloRing radius={2.8} speed={0.15} color="#3b82f6" tilt={Math.PI / 2.5} />
      <HoloRing radius={3.3} speed={-0.1} color="#8b5cf6" tilt={Math.PI / 3} />
      <HoloRing radius={3.8} speed={0.08} color="#06b6d4" tilt={Math.PI / 2} />

      <AmbientParticles />
    </group>
  );
}

export default function HeroWorkspace() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0.5, 4.5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[3, 3, 3]} intensity={1.2} color="#3b82f6" />
        <pointLight position={[-3, 2, 2]} intensity={0.7} color="#8b5cf6" />
        <pointLight position={[0, -2, 3]} intensity={0.5} color="#06b6d4" />
        <spotLight position={[0, 5, 5]} intensity={0.4} angle={0.5} penumbra={1} color="#ffffff" />

        <WorkspaceScene />
      </Canvas>
    </div>
  );
}
