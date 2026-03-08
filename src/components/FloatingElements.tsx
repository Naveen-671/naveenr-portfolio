export default function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Gradient orbs */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-neon-blue/[0.03] blur-[120px] animate-float" />
      <div className="absolute top-[60%] right-[5%] w-[400px] h-[400px] rounded-full bg-neon-purple/[0.04] blur-[120px] animate-float" style={{ animationDelay: '3s' }} />
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] rounded-full bg-neon-cyan/[0.03] blur-[100px] animate-float" style={{ animationDelay: '5s' }} />

      {/* Floating code snippets */}
      <div className="absolute top-[15%] right-[15%] opacity-[0.04] text-xs font-mono animate-float" style={{ animationDelay: '1s' }}>
        {'{ model: "gpt-4" }'}
      </div>
      <div className="absolute top-[45%] left-[8%] opacity-[0.04] text-xs font-mono animate-float" style={{ animationDelay: '2s' }}>
        {'retriever.invoke(query)'}
      </div>
      <div className="absolute top-[75%] right-[20%] opacity-[0.04] text-xs font-mono animate-float" style={{ animationDelay: '4s' }}>
        {'await embed(chunks)'}
      </div>
    </div>
  );
}
