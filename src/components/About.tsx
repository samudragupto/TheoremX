import { motion } from "framer-motion";
import { Atom, FlaskConical, Users, Telescope } from "lucide-react";

const pillars = [
  { icon: Atom, t: "Innovation Culture", d: "A campus-wide ethos of building, breaking, and reimagining." },
  { icon: FlaskConical, t: "AI Research Ecosystem", d: "From classrooms to publishable, production-grade prototypes." },
  { icon: Telescope, t: "Future Technologies", d: "LLMs, agents, edge AI, scientific ML — pioneered by students." },
  { icon: Users, t: "Interdisciplinary Collaboration", d: "Engineers, scientists, designers and ethicists, in one room." },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionLabel kicker="01 — ABOUT" title="A summit for the next decade of AI." />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <p className="text-[clamp(1.4rem,2.4vw,2rem)] font-light leading-snug tracking-tight text-white/90">
              <span className="font-serif italic text-white">THEOREMX</span> is the
              flagship AI & Data Science project expo of the{" "}
              <span className="text-white">Department of Data Science</span> at{" "}
              <span className="text-white">Dr. M.G.R Educational and Research Institute</span> —
              a single, electric day where curiosity becomes blueprint, and blueprint becomes demo.
            </p>
            <p className="mt-6 max-w-xl text-white/60">
              We exist to give student innovators a real stage — judged by industry,
              witnessed by peers, and remembered by everyone who walks through the door.
              Not a hackathon. Not a workshop. A genuine research-meets-product showcase.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: "17", v: "Themes" },
                { k: "200+", v: "Projects" },
                { k: "40+", v: "Judges" },
                { k: "1", v: "Day" },
              ].map((s) => (
                <div key={s.v} className="glass rounded-2xl px-4 py-4">
                  <div className="font-mono text-3xl font-semibold text-white">{s.k}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/45">{s.v}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <motion.div
                key={p.t}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                className="holo-card glow-border p-5"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-cyan-400/10">
                  <p.icon size={18} className="text-violet-200" />
                </div>
                <div className="mt-4 font-medium text-white">{p.t}</div>
                <div className="mt-1.5 text-sm leading-relaxed text-white/55">{p.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({
  kicker,
  title,
  align = "left",
}: {
  kicker: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-mono text-[11px] tracking-[0.28em] text-white/40"
      >
        {kicker}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="mt-3 max-w-3xl text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
      >
        {title}
      </motion.h2>
    </div>
  );
}
