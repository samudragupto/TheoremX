import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { highlights } from "../lib/data";
import { SectionLabel } from "./About";

export default function Highlights() {
  return (
    <section id="highlights" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionLabel
          kicker="04 — WHY PARTICIPATE"
          title="Built like a launchpad. Hosted like a summit."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h, i) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[h.icon] || Icons.Sparkles;
            return (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
                className="holo-card group relative overflow-hidden p-6"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl transition-all duration-500 group-hover:bg-violet-500/25" />
                <div className="relative grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-400/10">
                  <Icon size={22} className="text-violet-100" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{h.desc}</p>
                <div className="mt-5 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/30">
                  <span className="h-px w-6 bg-gradient-to-r from-violet-400 to-transparent" />
                  THEOREMX
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
