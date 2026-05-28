import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MapPin, Calendar } from "lucide-react";
import HeroX from "./HeroX";
import Countdown from "./Countdown";
import { EVENT_DATE } from "../lib/data";

export default function Hero({ onRegister }: { onRegister: () => void }) {
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden pt-32 sm:pt-36">
      {/* Theorem grid backdrop */}
      <div className="theorem-grid absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-20 lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT: copy */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-white/70 backdrop-blur"
          >
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute inset-0 rounded-full bg-violet-400 pulse-ring" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-violet-300" />
            </span>
            FLAGSHIP AI · DATA SCIENCE EXPO · 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-6 text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.04em]"
          >
            <span className="gradient-text text-glow">THEOREM</span>
            <span className="relative inline-block">
              <span
                className="ml-2 bg-gradient-to-br from-violet-300 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent"
                style={{ WebkitTextStroke: "0" }}
              >
                X
              </span>
              <span className="absolute -right-3 -top-2 font-mono text-xs text-white/40 sm:-right-6 sm:text-sm">
                ²⁰²⁶
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl"
          >
            <span className="font-serif italic text-white">Discover. Design. Disrupt.</span>{" "}
            A cinematic project expo where the next generation of AI builders
            unveil ideas that bend the boundary between research and reality.
          </motion.p>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/55"
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} className="text-violet-300" /> 14 March 2026
            </span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-cyan-300" /> Dr. M.G.R Institute · Chennai
            </span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={14} className="text-fuchsia-300" /> Open to all students
            </span>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button onClick={onRegister} className="btn-primary group">
              Register Free
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href="#themes" className="btn-ghost group">
              Explore Themes
              <ArrowRight size={16} className="opacity-60 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-10"
          >
            <div className="mb-3 font-mono text-[11px] tracking-[0.25em] text-white/40">
              EVENT BEGINS IN
            </div>
            <Countdown target={EVENT_DATE} />
          </motion.div>
        </div>

        {/* RIGHT: 3D X */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative grid place-items-center"
        >
          <HeroX />
        </motion.div>
      </div>

      {/* Bottom marquee */}
      <div className="relative border-y border-white/5 bg-[#05010f]/40 py-3 backdrop-blur">
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max gap-12 font-mono text-[11px] tracking-[0.25em] text-white/40">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              [
                "DEPT OF DATA SCIENCE",
                "DR. M.G.R EDUCATIONAL & RESEARCH INSTITUTE",
                "AI · ML · LLM · CV · RL · XAI · IoT",
                "DISCOVER · DESIGN · DISRUPT",
                "PROJECT EXPO 2026",
                "INNOVATION SUMMIT",
              ].map((s, i) => (
                <span key={`${k}-${i}`} className="inline-flex items-center gap-12">
                  {s}
                  <span className="text-violet-400">✦</span>
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
