import { useEffect, useState } from "react";

function diff(target: Date) {
  const t = target.getTime() - Date.now();
  const clamp = Math.max(t, 0);
  return {
    d: Math.floor(clamp / 86400000),
    h: Math.floor((clamp / 3600000) % 24),
    m: Math.floor((clamp / 60000) % 60),
    s: Math.floor((clamp / 1000) % 60),
  };
}

export default function Countdown({ target }: { target: Date }) {
  const [t, setT] = useState(() => diff(target));
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    { v: t.d, l: "Days" },
    { v: t.h, l: "Hours" },
    { v: t.m, l: "Minutes" },
    { v: t.s, l: "Seconds" },
  ];

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {items.map((it, i) => (
        <div key={it.l} className="flex items-center gap-2 sm:gap-3">
          <div className="glass relative min-w-[64px] rounded-2xl px-3 py-2 text-center sm:min-w-[78px] sm:px-4 sm:py-3">
            <div className="font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
              {String(it.v).padStart(2, "0")}
            </div>
            <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
              {it.l}
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent" />
          </div>
          {i < items.length - 1 && (
            <span className="text-white/20">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
