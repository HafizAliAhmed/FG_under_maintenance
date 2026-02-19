

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px] animate-pulse-slow" />

      <main className="relative z-10 flex flex-col items-center px-6 text-center animate-fade-in">


        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
          Functions Global
        </h1>

        <p className="max-w-md text-zinc-400 text-lg md:text-xl font-light mb-12">
          Innovating Excellence. Our new digital experience is currently evolving.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-zinc-300 text-sm font-medium tracking-wide">
            Under Maintenance
          </div>
          <a
            href="mailto:contact@functionsglobal.com"
            className="group relative px-8 py-3 rounded-full bg-white text-black text-sm font-semibold transition-all hover:scale-105 active:scale-95"
          >
            Get In Touch
            <div className="absolute inset-0 rounded-full bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        <div className="mt-24 flex items-center gap-6 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="h-px w-12 bg-zinc-500" />
          <p className="text-xs uppercase tracking-[0.2em] font-medium">Coming Soon</p>
          <div className="h-px w-12 bg-zinc-500" />
        </div>
      </main>

      {/* Glassmorphism Grain Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
    </div>
  );
}
