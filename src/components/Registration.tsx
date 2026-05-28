import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { GOOGLE_FORM_LINK } from "../lib/data";
import { SectionLabel } from "./About";

export default function Registration({ onOpen }: { onOpen: () => void }) {
  return (
    <section id="register" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionLabel
          kicker="06 — REGISTER"
          title="Free for every student. Limited to bold ones."
        />

        <div className="relative mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 sm:p-12">
          <div className="aurora -z-10 opacity-60" />
          {/* corner ticks */}
          <span className="absolute left-4 top-4 h-3 w-3 border-l border-t border-violet-300/60" />
          <span className="absolute right-4 top-4 h-3 w-3 border-r border-t border-cyan-300/60" />
          <span className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-cyan-300/60" />
          <span className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-violet-300/60" />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                REGISTRATIONS · OPEN
              </div>

              <h3 className="mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-tight tracking-[-0.03em] text-white">
                Claim your spot at the most ambitious AI expo of 2026.
              </h3>
              <p className="mt-4 max-w-xl text-white/65">
                Registration is powered by a secure Google Form. Submit your team,
                pick your theme, and you're in. We'll reach out with the next steps,
                mentor pairings, and presentation slots.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button onClick={onOpen} className="btn-primary group">
                  <Sparkles size={16} /> Register Free
                  <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
                <a
                  href={GOOGLE_FORM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost group"
                >
                  Open in new tab
                  <ArrowUpRight size={16} className="opacity-60" />
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { i: CheckCircle2, t: "Open to All Students", d: "Any college. Any branch." },
                  { i: Clock, t: "Deadline", d: "07 March 2026 · 23:59 IST" },
                  { i: Sparkles, t: "Free Entry", d: "Zero registration fee." },
                ].map((b) => (
                  <div key={b.t} className="glass rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-white">
                      <b.i size={16} className="text-cyan-300" />
                      <span className="text-sm font-semibold">{b.t}</span>
                    </div>
                    <div className="mt-1 text-xs text-white/55">{b.d}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: stylized form preview */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="glass relative rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[10px] tracking-[0.25em] text-white/40">
                    THEOREMX/REGISTER.FORM
                  </div>
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    { l: "Full Name", v: "" },
                    { l: "Email", v: "" },
                    { l: "College / Institution", v: "" },
                    { l: "Team Size (1–4)", v: "" },
                    { l: "Preferred Theme", v: "" },
                  ].map((f) => (
                    <div key={f.l}>
                      <div className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                        {f.l}
                      </div>
                      <div className="mt-1 h-9 rounded-lg border border-white/10 bg-white/[0.03]" />
                    </div>
                  ))}
                </div>

                <button
                  onClick={onOpen}
                  className="mt-6 w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-[#05010f] shadow-[0_10px_40px_-10px_rgba(168,85,247,0.7)] transition hover:brightness-110"
                >
                  Continue on Google Forms →
                </button>

                <div className="mt-4 text-center font-mono text-[10px] tracking-[0.2em] text-white/30">
                  SECURED · GOOGLE FORMS
                </div>
              </div>

              {/* Floating accent */}
              <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-cyan-400/30 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-violet-500/30 blur-2xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
