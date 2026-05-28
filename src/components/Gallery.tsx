import { motion } from "framer-motion";
import { SectionLabel } from "./About";

// SVG-based decorative gallery tiles — zero external dependencies, fully cinematic
const tiles = [
  { title: "Computer Vision Lab", tag: "CV", h: "h-72", grad: "from-violet-500/30 via-fuchsia-400/15 to-transparent" },
  { title: "Foundation Models", tag: "LLM", h: "h-56", grad: "from-cyan-400/30 via-blue-500/15 to-transparent" },
  { title: "Edge Inference", tag: "IoT", h: "h-64", grad: "from-fuchsia-500/30 via-pink-400/15 to-transparent" },
  { title: "Neural Networks", tag: "DL", h: "h-80", grad: "from-violet-600/30 via-indigo-400/15 to-transparent" },
  { title: "Reinforcement", tag: "RL", h: "h-60", grad: "from-emerald-400/25 via-cyan-400/15 to-transparent" },
  { title: "Generative Art", tag: "GenAI", h: "h-72", grad: "from-pink-500/30 via-violet-500/15 to-transparent" },
  { title: "Scientific ML", tag: "SciML", h: "h-56", grad: "from-amber-400/25 via-pink-400/10 to-transparent" },
  { title: "Privacy Systems", tag: "DP", h: "h-64", grad: "from-cyan-300/25 via-violet-400/10 to-transparent" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionLabel
          kicker="07 — GALLERY"
          title="Glimpses from the world we're building."
        />

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {tiles.map((t, i) => (
            <motion.figure
              key={t.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
              className={`mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 ${t.h} group relative`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${t.grad}`} />
              <div className="absolute inset-0 bg-[#05010f]/30" />
              <DecorPattern seed={i} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05010f]/90 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 transition-transform duration-500 group-hover:-translate-y-1">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.25em] text-white/60">
                    {t.tag}
                  </div>
                  <div className="text-sm font-semibold text-white">{t.title}</div>
                </div>
                <div className="grid h-7 w-7 place-items-center rounded-full border border-white/20 text-white/70 transition group-hover:bg-white group-hover:text-[#05010f]">
                  →
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function DecorPattern({ seed }: { seed: number }) {
  // deterministic pseudo-random
  const rnd = (n: number) => {
    const x = Math.sin(seed * 9.7 + n) * 1e4;
    return x - Math.floor(x);
  };
  const variants = seed % 4;
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`g${seed}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#a855f7" stopOpacity="0.7" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {variants === 0 && (
        <g stroke={`url(#g${seed})`} strokeWidth="0.8" fill="none">
          {Array.from({ length: 28 }).map((_, i) => (
            <circle key={i} cx={200} cy={200} r={6 + i * 7} opacity={0.5 - i * 0.015} />
          ))}
        </g>
      )}
      {variants === 1 && (
        <g stroke={`url(#g${seed})`} strokeWidth="0.6" fill="none" opacity="0.6">
          {Array.from({ length: 30 }).map((_, i) => (
            <line key={i} x1={i * 14} y1={0} x2={i * 14 + 60} y2={400} />
          ))}
        </g>
      )}
      {variants === 2 && (
        <g fill={`url(#g${seed})`} opacity="0.55">
          {Array.from({ length: 60 }).map((_, i) => (
            <circle key={i} cx={rnd(i) * 400} cy={rnd(i + 100) * 400} r={1 + rnd(i + 50) * 2.4} />
          ))}
          <g stroke={`url(#g${seed})`} strokeWidth="0.5" fill="none">
            {Array.from({ length: 30 }).map((_, i) => (
              <line key={i} x1={rnd(i) * 400} y1={rnd(i + 1) * 400} x2={rnd(i + 2) * 400} y2={rnd(i + 3) * 400} />
            ))}
          </g>
        </g>
      )}
      {variants === 3 && (
        <g stroke={`url(#g${seed})`} strokeWidth="0.6" fill="none" opacity="0.55">
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d={`M 0 ${20 + i * 30} Q 200 ${rnd(i) * 400} 400 ${20 + i * 30}`}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
