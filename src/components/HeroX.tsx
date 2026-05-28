import { useEffect, useRef } from "react";

/**
 * 3D-style glowing X centerpiece using SVG with mouse parallax.
 * Lightweight alternative to Three.js while still feeling cinematic.
 */
export default function HeroX() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let rx = 0, ry = 0, trx = 0, try_ = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      trx = ((e.clientY - cy) / cy) * -8;
      try_ = ((e.clientX - cx) / cx) * 14;
    };
    const tick = () => {
      rx += (trx - rx) * 0.08;
      ry += (try_ - ry) * 0.08;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    tick();
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none relative mx-auto h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] lg:h-[560px] lg:w-[560px]">
      {/* Aurora glow behind */}
      <div className="aurora rounded-full" />

      {/* rotating rings */}
      <div className="absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 400 400" className="spin-slow absolute h-full w-full opacity-60">
          <defs>
            <linearGradient id="ring1" x1="0" x2="1">
              <stop offset="0" stopColor="#a855f7" stopOpacity="0.9" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ring1)" strokeWidth="1" strokeDasharray="2 6" />
        </svg>
        <svg viewBox="0 0 400 400" className="spin-reverse absolute h-[86%] w-[86%] opacity-50">
          <circle cx="200" cy="200" r="190" fill="none" stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="0.6" strokeDasharray="1 10" />
        </svg>
        <svg viewBox="0 0 400 400" className="spin-slow absolute h-[68%] w-[68%] opacity-40">
          <circle cx="200" cy="200" r="190" fill="none" stroke="#a855f7" strokeOpacity="0.5" strokeWidth="0.6" />
        </svg>
      </div>

      {/* The X centerpiece */}
      <div ref={wrap} className="absolute inset-0 grid place-items-center" style={{ transformStyle: "preserve-3d" }}>
        <svg viewBox="0 0 400 400" className="h-[78%] w-[78%]">
          <defs>
            <linearGradient id="xg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e9e6ff" />
              <stop offset="0.45" stopColor="#a855f7" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
            <filter id="xglow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#a855f7" stopOpacity="0.4" />
              <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="200" cy="200" r="160" fill="url(#halo)" />

          {/* Triple X for depth */}
          <g filter="url(#xglow)" opacity="0.25">
            <path d="M70 70 L330 330 M330 70 L70 330" stroke="url(#xg)" strokeWidth="42" strokeLinecap="round" />
          </g>
          <g filter="url(#xglow)" opacity="0.6">
            <path d="M82 82 L318 318 M318 82 L82 318" stroke="url(#xg)" strokeWidth="22" strokeLinecap="round" />
          </g>
          <g>
            <path d="M92 92 L308 308 M308 92 L92 308" stroke="url(#xg)" strokeWidth="10" strokeLinecap="round" />
          </g>

          {/* Theorem ticks */}
          <g stroke="#e9e6ff" strokeOpacity="0.6">
            <circle cx="200" cy="200" r="4" fill="#e9e6ff" />
            <line x1="92" y1="92" x2="86" y2="86" strokeWidth="1.5" />
            <line x1="308" y1="92" x2="314" y2="86" strokeWidth="1.5" />
            <line x1="92" y1="308" x2="86" y2="314" strokeWidth="1.5" />
            <line x1="308" y1="308" x2="314" y2="314" strokeWidth="1.5" />
          </g>

          {/* Tiny orbiting nodes */}
          <g>
            <circle cx="200" cy="40" r="3" fill="#22d3ee">
              <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="14s" repeatCount="indefinite" />
            </circle>
            <circle cx="200" cy="360" r="2.5" fill="#a855f7">
              <animateTransform attributeName="transform" type="rotate" from="180 200 200" to="540 200 200" dur="18s" repeatCount="indefinite" />
            </circle>
            <circle cx="40" cy="200" r="2" fill="#e9e6ff">
              <animateTransform attributeName="transform" type="rotate" from="90 200 200" to="450 200 200" dur="22s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      </div>

      {/* Floating equations */}
      <FloatingTokens />
    </div>
  );
}

function FloatingTokens() {
  const tokens = [
    { t: "∇f(x)", x: "-12%", y: "8%", d: 0 },
    { t: "argmax", x: "92%", y: "12%", d: 1.2 },
    { t: "∑ wᵢxᵢ", x: "-6%", y: "78%", d: 0.6 },
    { t: "Pr(y|x)", x: "94%", y: "82%", d: 1.8 },
    { t: "softmax", x: "50%", y: "-6%", d: 0.3 },
    { t: "𝔼[L(θ)]", x: "48%", y: "104%", d: 1.5 },
  ];
  return (
    <>
      {tokens.map((tk) => (
        <div
          key={tk.t}
          className="float absolute font-mono text-[11px] text-white/45"
          style={{
            left: tk.x,
            top: tk.y,
            animationDelay: `${tk.d}s`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 backdrop-blur">
            {tk.t}
          </span>
        </div>
      ))}
    </>
  );
}
