import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#themes", label: "Themes" },
  { href: "#sphere", label: "Ecosystem" },
  { href: "#highlights", label: "Highlights" },
  { href: "#schedule", label: "Schedule" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav({ onRegister }: { onRegister: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5">
        <div
          className={`flex items-center justify-between rounded-full border px-4 py-2 transition-all ${
            scrolled
              ? "border-white/10 bg-[#05010f]/75 backdrop-blur-xl"
              : "border-white/5 bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5">
            <LogoMark />
            <div className="flex flex-col leading-none">
              <span className="font-mono text-[11px] tracking-[0.25em] text-white/50">
                THEOREM
              </span>
              <span className="text-sm font-semibold tracking-tight text-white">
                X · 2026
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm text-white/70 transition hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-violet-400 to-cyan-300 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onRegister}
              className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#05010f] transition hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] md:inline-flex"
            >
              Register Free
            </button>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="rounded-full border border-white/10 p-2 md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 rounded-2xl border border-white/10 bg-[#05010f]/90 p-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-white/80 hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setOpen(false);
                  onRegister();
                }}
                className="mt-1 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#05010f]"
              >
                Register Free
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}

function LogoMark() {
  return (
    <div className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-400/10">
      <svg viewBox="0 0 24 24" className="h-5 w-5">
        <defs>
          <linearGradient id="lg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#a855f7" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path
          d="M4 4 L20 20 M20 4 L4 20"
          stroke="url(#lg)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="pointer-events-none absolute inset-0 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)]" />
    </div>
  );
}
