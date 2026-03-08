import { useScrollParallax } from '@/hooks/useScrollParallax';

export default function GlowingDivider() {
  const { parallax } = useScrollParallax();

  return (
    <div className="relative h-px w-full overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-sm" />
      {/* Animated sweep with parallax offset */}
      <div
        className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent animate-sweep"
        style={{ transform: `translateX(${parallax(0.05)}px)` }}
      />
    </div>
  );
}
