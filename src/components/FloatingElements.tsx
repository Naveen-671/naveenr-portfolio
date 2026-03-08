import { useScrollParallax } from '@/hooks/useScrollParallax';

export default function FloatingElements() {
  const { parallax } = useScrollParallax();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Gradient orbs with parallax depth */}
      <div
        className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-neon-blue/[0.03] blur-[120px]"
        style={{ transform: `translateY(${parallax(-0.08)}px) translateX(${parallax(0.02)}px)` }}
      />
      <div
        className="absolute top-[60%] right-[5%] w-[400px] h-[400px] rounded-full bg-neon-purple/[0.04] blur-[120px]"
        style={{ transform: `translateY(${parallax(-0.12)}px) translateX(${parallax(-0.03)}px)` }}
      />
      <div
        className="absolute top-[40%] left-[60%] w-[300px] h-[300px] rounded-full bg-neon-cyan/[0.03] blur-[100px]"
        style={{ transform: `translateY(${parallax(-0.05)}px)` }}
      />

      {/* Morphing blob */}
      <div
        className="absolute top-[80%] left-[30%] w-[350px] h-[350px] rounded-full bg-neon-purple/[0.02] blur-[100px] animate-morph"
        style={{ transform: `translateY(${parallax(-0.15)}px)` }}
      />

      {/* Floating code snippets with depth-based parallax */}
      <div
        className="absolute top-[15%] right-[15%] opacity-[0.04] text-xs font-mono"
        style={{ transform: `translateY(${parallax(-0.2)}px)` }}
      >
        {'{ model: "gpt-4" }'}
      </div>
      <div
        className="absolute top-[45%] left-[8%] opacity-[0.04] text-xs font-mono"
        style={{ transform: `translateY(${parallax(-0.1)}px)` }}
      >
        {'retriever.invoke(query)'}
      </div>
      <div
        className="absolute top-[75%] right-[20%] opacity-[0.04] text-xs font-mono"
        style={{ transform: `translateY(${parallax(-0.25)}px)` }}
      >
        {'await embed(chunks)'}
      </div>
      <div
        className="absolute top-[30%] left-[45%] opacity-[0.03] text-xs font-mono"
        style={{ transform: `translateY(${parallax(-0.18)}px) rotate(${parallax(0.01)}deg)` }}
      >
        {'const agent = new Agent()'}
      </div>
      <div
        className="absolute top-[55%] right-[35%] opacity-[0.03] text-xs font-mono"
        style={{ transform: `translateY(${parallax(-0.14)}px)` }}
      >
        {'chain.invoke({ input })'}
      </div>

      {/* Geometric shapes with deeper parallax */}
      <div
        className="absolute top-[25%] right-[8%] w-16 h-16 border border-primary/[0.04] rotate-45"
        style={{ transform: `translateY(${parallax(-0.22)}px) rotate(${45 + parallax(0.02)}deg)` }}
      />
      <div
        className="absolute top-[70%] left-[15%] w-12 h-12 border border-neon-purple/[0.05] rounded-full"
        style={{ transform: `translateY(${parallax(-0.18)}px) scale(${1 + parallax(0.0001)})` }}
      />
      <div
        className="absolute top-[50%] right-[45%] w-8 h-8 border border-neon-cyan/[0.04]"
        style={{ transform: `translateY(${parallax(-0.3)}px) rotate(${parallax(0.03)}deg)` }}
      />
    </div>
  );
}
