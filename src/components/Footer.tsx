import { Code2, Users, Camera, Mail, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer({ onRegister }: { onRegister: () => void }) {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/10 bg-[#05010f]">
      {/* gradient strip */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
      <div className="aurora pointer-events-none absolute inset-0 -z-0 opacity-30" />

      {/* Slogan */}
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-10">
        <div className="text-center">
          <div className="font-mono text-[11px] tracking-[0.3em] text-white/40">
            THEOREMX · 2026
          </div>
          <h2 className="mx-auto mt-5 max-w-4xl text-[clamp(2rem,5.4vw,4.4rem)] font-semibold leading-[1] tracking-[-0.04em]">
            <span className="gradient-text">Think Beyond.</span>{" "}
            <span className="gradient-text">Build Smart.</span>{" "}
            <span className="gradient-text">Disrupt Fearlessly.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-white/55">
            The flagship AI & Data Science project expo of the Department of Data Science,
            Dr. M.G.R Educational and Research Institute, Chennai.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button onClick={onRegister} className="btn-primary">
              Register Free <ArrowUpRight size={16} />
            </button>
            <a href="#themes" className="btn-ghost">Explore Themes</a>
          </div>
        </div>

        {/* Floating particles */}
        <FloatingDots />

        {/* Bottom grid */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="text-sm font-semibold text-white">THEOREMX 2026</div>
            <p className="mt-3 text-sm text-white/55">
              Discover. Design. Disrupt. A cinematic project expo for the next
              generation of AI builders.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Navigate</div>
            <ul className="mt-3 space-y-2 text-sm text-white/55">
              {["About", "Themes", "Ecosystem", "Schedule", "Register", "FAQ"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="transition hover:text-white">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Organizer</div>
            <ul className="mt-3 space-y-2 text-sm text-white/55">
              <li>Department of Data Science</li>
              <li>Dr. M.G.R Educational and Research Institute</li>
              <li className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-cyan-300" /> Maduravoyal, Chennai
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Mail size={14} className="text-violet-300" /> theoremx@drmgrdu.ac.in
              </li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Connect</div>
            <div className="mt-3 flex gap-2">
              {[
                { i: Code2, l: "GitHub", href: "https://github.com" },
                { i: Users, l: "LinkedIn", href: "#" },
                { i: Camera, l: "Instagram", href: "#" },
                { i: Mail, l: "Email", href: "mailto:theoremx@drmgrdu.ac.in" },
              ].map((s) => (
                <a
                  key={s.l}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.l}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
                >
                  <s.i size={16} />
                </a>
              ))}
            </div>
            <div className="mt-5 text-xs text-white/40">
              Built with care — for students, by students.
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <div className="font-mono tracking-[0.2em]">© 2026 THEOREMX · ALL RIGHTS RESERVED</div>
          <div className="font-mono tracking-[0.2em]">v1.0 · CHENNAI / IN</div>
        </div>
      </div>

      {/* Huge backdrop X word */}
      <div className="pointer-events-none relative -mt-10 select-none overflow-hidden">
        <div
          className="bg-gradient-to-b from-white/[0.06] to-transparent bg-clip-text text-center font-semibold leading-none tracking-[-0.06em] text-transparent"
          style={{ fontSize: "clamp(6rem, 22vw, 18rem)" }}
        >
          THEOREMX
        </div>
      </div>
    </footer>
  );
}

function FloatingDots() {
  const dots = Array.from({ length: 16 }).map((_, i) => ({
    x: (i * 73) % 100,
    y: (i * 41) % 100,
    s: (i % 3) + 1,
    d: (i % 5) * 0.4,
  }));
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      {dots.map((d, i) => (
        <span
          key={i}
          className="float absolute rounded-full bg-white/30"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: `${d.s}px`,
            height: `${d.s}px`,
            animationDelay: `${d.d}s`,
          }}
        />
      ))}
    </div>
  );
}
