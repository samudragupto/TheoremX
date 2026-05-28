import { sponsors } from "../lib/data";
import { SectionLabel } from "./About";

export default function Sponsors() {
  return (
    <section id="sponsors" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionLabel
          kicker="08 — ECOSYSTEM"
          title="Backed by the ecosystem that builds modern AI."
        />
        <p className="mt-4 max-w-xl text-white/55">
          A select group of academic partners, technology platforms, and startup
          collaborators powering THEOREMX.
        </p>

        {/* Marquee */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] py-6">
          <div className="marquee-track flex w-max items-center gap-12 px-6">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              sponsors.map((s, i) => (
                <div
                  key={`${k}-${i}`}
                  className="group flex items-center gap-3 whitespace-nowrap"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 font-mono text-xs text-white/80 transition group-hover:from-violet-500/40">
                    {s[0]}
                  </span>
                  <span className="text-lg font-semibold tracking-tight text-white/70 transition group-hover:text-white">
                    {s}
                  </span>
                  <span className="text-violet-400/60">✦</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* CTA strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { t: "Academic Partner", d: "Co-host research tracks and mentorship pods." },
            { t: "Technology Partner", d: "Provide compute, APIs, or SaaS credits to participants." },
            { t: "Startup Partner", d: "Pitch internships, hiring, and incubation pathways." },
          ].map((c) => (
            <div key={c.t} className="holo-card p-5">
              <div className="font-mono text-[10px] tracking-[0.25em] text-white/40">
                BECOME A
              </div>
              <div className="mt-2 text-lg font-semibold text-white">{c.t}</div>
              <div className="mt-1.5 text-sm text-white/55">{c.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
