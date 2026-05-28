import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { themes } from "../lib/data";
import { SectionLabel } from "./About";

export default function Themes() {
  return (
    <section id="themes" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionLabel
            kicker="02 — 17 THEMES"
            title="Build at the frontier. Choose your domain."
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-md text-white/55"
          >
            Each track is a research universe of its own — pick one, or invent a hybrid.
            All themes are mentor-supported and judge-evaluated.
          </motion.p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {themes.map((t, i) => (
            <ThemeCard key={t.name} theme={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ThemeCard({
  theme,
  index,
}: {
  theme: (typeof themes)[number];
  index: number;
}) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[theme.icon] || Icons.Sparkles;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * 100;
    const my = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${mx}%`);
    e.currentTarget.style.setProperty("--my", `${my}%`);
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
    e.currentTarget.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  };
  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "perspective(800px) rotateX(0) rotateY(0)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.04, 0.5), ease: [0.2, 0.8, 0.2, 1] }}
      className="holo-card group relative h-[210px] p-5"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* corner ticks */}
      <span className="absolute left-3 top-3 h-2 w-2 border-l border-t border-violet-300/60" />
      <span className="absolute right-3 top-3 h-2 w-2 border-r border-t border-cyan-300/60" />
      <span className="absolute bottom-3 left-3 h-2 w-2 border-b border-l border-cyan-300/60" />
      <span className="absolute bottom-3 right-3 h-2 w-2 border-b border-r border-violet-300/60" />

      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-cyan-400/10 transition group-hover:from-violet-500/30 group-hover:to-cyan-400/20">
            <Icon size={20} className="text-violet-100" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
            T{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-auto">
          <h3 className="text-[15px] font-semibold leading-tight text-white">
            {theme.name}
          </h3>
          <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-white/55 transition group-hover:text-white/75">
            {theme.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
