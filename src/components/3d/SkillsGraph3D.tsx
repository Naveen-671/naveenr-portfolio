import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface SkillNode {
  name: string;
  category: string;
  position: THREE.Vector3;
  color: string;
}

const CATEGORIES: Record<string, { color: string; center: [number, number, number] }> = {
  Languages: { color: '#3b82f6', center: [-2, 1.2, 0] },
  Frontend: { color: '#06b6d4', center: [2, 1.2, 0] },
  Backend: { color: '#8b5cf6', center: [-2, -1, 0] },
  'AI / ML': { color: '#f59e0b', center: [0, 0, -1] },
  Infrastructure: { color: '#10b981', center: [2, -1, 0] },
  Databases: { color: '#ef4444', center: [0, -1.5, 1] },
};

const SKILLS_DATA: { name: string; category: string }[] = [
  { name: 'TypeScript', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'Java', category: 'Languages' },
  { name: 'C', category: 'Languages' },
  { name: 'C#', category: 'Languages' },
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TailwindCSS', category: 'Frontend' },
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'RAG', category: 'AI / ML' },
  { name: 'LangChain', category: 'AI / ML' },
  { name: 'LLMs', category: 'AI / ML' },
  { name: 'AI Agents', category: 'AI / ML' },
  { name: 'NLP', category: 'AI / ML' },
  { name: 'Transformers', category: 'AI / ML' },
  { name: 'Git', category: 'Infrastructure' },
  { name: 'Vercel', category: 'Infrastructure' },
  { name: 'Docker', category: 'Infrastructure' },
  { name: 'n8n', category: 'Infrastructure' },
  { name: 'PostgreSQL', category: 'Databases' },
  { name: 'MongoDB', category: 'Databases' },
  { name: 'Pinecone', category: 'Databases' },
  { name: 'ChromaDB', category: 'Databases' },
];

function buildNodes(): SkillNode[] {
  const categorySkills: Record<string, number> = {};
  return SKILLS_DATA.map((s) => {
    const cat = CATEGORIES[s.category];
    const idx = categorySkills[s.category] || 0;
    categorySkills[s.category] = idx + 1;

    const angle = (idx / 6) * Math.PI * 2 + Math.random() * 0.3;
    const radius = 0.6 + Math.random() * 0.4;
    const pos = new THREE.Vector3(
      cat.center[0] + Math.cos(angle) * radius,
      cat.center[1] + Math.sin(angle) * radius,
      cat.center[2] + (Math.random() - 0.5) * 0.8
    );
    return { name: s.name, category: s.category, position: pos, color: cat.color };
  });
}

/* ── Single Node ── */
function SkillSphere({ node, onHover }: { node: SkillNode; onHover: (name: string | null) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.position.y = node.position.y + Math.sin(t * 1.5 + node.position.x) * 0.05;
      const scale = hovered ? 2.2 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
    }
    if (glowRef.current) {
      const t = state.clock.getElapsedTime();
      glowRef.current.position.y = node.position.y + Math.sin(t * 1.5 + node.position.x) * 0.05;
      const mat = glowRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = hovered ? 0.3 : 0.1 + Math.sin(t * 2 + node.position.x) * 0.05;
      const s = hovered ? 3 : 1.8;
      glowRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
    }
  });

  return (
    <group>
      {/* Glow sphere */}
      <mesh ref={glowRef} position={node.position}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshBasicMaterial color={node.color} transparent opacity={0.1} />
      </mesh>
      <mesh
        ref={meshRef}
        position={node.position}
        onPointerEnter={() => { setHovered(true); onHover(node.name); }}
        onPointerLeave={() => { setHovered(false); onHover(null); }}
      >
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshBasicMaterial color={node.color} transparent opacity={hovered ? 1 : 0.85} />
        {hovered && (
          <Html center distanceFactor={6} style={{ pointerEvents: 'none' }}>
            <div className="glass rounded-lg px-3 py-1.5 text-xs font-medium text-foreground whitespace-nowrap border border-primary/30 shadow-lg shadow-primary/20">
              {node.name}
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
}

/* ── Connection Lines ── */
function ConnectionLines({ nodes }: { nodes: SkillNode[] }) {
  const linesRef = useRef<THREE.LineSegments>(null);

  const geometry = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (nodes[i].category === nodes[j].category || dist < 1.5) {
          positions.push(nodes[i].position.x, nodes[i].position.y, nodes[i].position.z);
          positions.push(nodes[j].position.x, nodes[j].position.y, nodes[j].position.z);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [nodes]);

  useFrame((state) => {
    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.2 + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.08;
    }
  });

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial color="#3b82f6" transparent opacity={0.25} />
    </lineSegments>
  );
}

/* ── Graph Scene ── */
function GraphScene() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const [, setHoveredSkill] = useState<string | null>(null);

  const nodes = useMemo(() => buildNodes(), []);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = t * 0.06 + pointer.x * 0.2;
      groupRef.current.rotation.x = Math.sin(t * 0.03) * 0.08 + pointer.y * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <ConnectionLines nodes={nodes} />
      {nodes.map((node) => (
        <SkillSphere key={node.name} node={node} onHover={setHoveredSkill} />
      ))}
    </group>
  );
}

export default function SkillsGraph3D() {
  return (
    <div className="absolute inset-0 z-0 hidden md:block">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 4]} intensity={0.8} color="#3b82f6" />
        <pointLight position={[-4, -2, 3]} intensity={0.6} color="#8b5cf6" />
        <pointLight position={[0, 3, -2]} intensity={0.4} color="#06b6d4" />
        <GraphScene />
      </Canvas>
    </div>
  );
}
