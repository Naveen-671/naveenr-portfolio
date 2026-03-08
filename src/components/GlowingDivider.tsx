export default function GlowingDivider() {
  return (
    <div className="relative h-px w-full overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-sm" />
      {/* Animated sweep */}
      <div className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent animate-sweep" />
    </div>
  );
}
