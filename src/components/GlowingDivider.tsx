import { useScrollParallax } from '@/hooks/useScrollParallax';

export default function GlowingDivider() {
  const { parallax } = useScrollParallax();

  return (
    <div className="relative h-px w-full overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-md" />
      {/* Extra glow layer */}
      <div className="absolute inset-y-[-2px] inset-x-0 bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent blur-sm" />
      {/* Animated sweep */}
      <div
        className="absolute inset-y-0 w-40 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent animate-sweep"
        style={{ transform: `translateX(${parallax(0.05)}px)` }}
      />
    </div>
  );
}
