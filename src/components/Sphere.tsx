import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { themes } from "../lib/data";
import { SectionLabel } from "./About";

/**
 * Interactive Innovation Sphere — Canvas 2D pseudo-3D projection.
 * Nodes are positioned on a rotating sphere using spherical coordinates,
 * then projected to 2D. Click selects a node.
 */
type Node = {
  theta: number; // polar
  phi: number;   // azimuth
  label: string;
  cluster: number;
};

export default function Sphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const stateRef = useRef({ rotY: 0, rotX: -0.25, dragging: false, lastX: 0, lastY: 0, vY: 0.0025, vX: 0 });

  const nodes: Node[] = themes.map((t, i) => {
    // Fibonacci sphere distribution
    const N = themes.length;
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * Math.PI * (3 - Math.sqrt(5));
    const x = Math.cos(phi) * r;
    const z = Math.sin(phi) * r;
    const theta = Math.atan2(Math.sqrt(x * x + z * z), y);
    const phi2 = Math.atan2(z, x);
    return { theta, phi: phi2, label: t.name, cluster: i % 4 };
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const dpr = Math.min(devicePixelRatio, 2);
    let size = 0;
    let cx = 0, cy = 0, R = 0;
    const mouse = { x: -9999, y: -9999, inside: false };
    const projected: { x: number; y: number; z: number; i: number }[] = [];

    const resize = () => {
      const parent = canvas.parentElement!;
      size = Math.min(parent.clientWidth, 640);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = size + "px";
      canvas.style.height = size + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = size / 2;
      cy = size / 2;
      R = size * 0.38;
    };
    resize();
    window.addEventListener("resize", resize);

    const onDown = (e: PointerEvent) => {
      stateRef.current.dragging = true;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
    };
    const onUp = () => { stateRef.current.dragging = false; };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.inside = true;
      if (stateRef.current.dragging) {
        const dx = e.clientX - stateRef.current.lastX;
        const dy = e.clientY - stateRef.current.lastY;
        stateRef.current.vY = dx * 0.005;
        stateRef.current.vX = dy * 0.003;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
      }
    };
    const onLeave = () => { mouse.inside = false; mouse.x = -9999; mouse.y = -9999; };
    const onClick = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      let best = -1;
      let bestD = 22;
      for (const p of projected) {
        const d = Math.hypot(p.x - mx, p.y - my);
        if (d < bestD) { bestD = d; best = p.i; }
      }
      if (best >= 0) setSelected(best);
    };
    const onHover = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      let best = -1;
      let bestD = 20;
      for (const p of projected) {
        const d = Math.hypot(p.x - mx, p.y - my);
        if (d < bestD) { bestD = d; best = p.i; }
      }
      setHovered(best >= 0 ? best : null);
      canvas.style.cursor = best >= 0 ? "pointer" : stateRef.current.dragging ? "grabbing" : "grab";
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);
    canvas.addEventListener("mousemove", onHover);

    const colors = ["#a855f7", "#22d3ee", "#8b5cf6", "#e879f9"];

    const tick = () => {
      const st = stateRef.current;
      if (!st.dragging) {
        st.vY += (0.0025 - st.vY) * 0.02; // auto-rotate gently back
        st.vX *= 0.94;
      }
      st.rotY += st.vY;
      st.rotX = Math.max(-1.2, Math.min(1.2, st.rotX + st.vX));

      ctx.clearRect(0, 0, size, size);

      projected.length = 0;
      const cosY = Math.cos(st.rotY), sinY = Math.sin(st.rotY);
      const cosX = Math.cos(st.rotX), sinX = Math.sin(st.rotX);

      // background glow
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6);
      bg.addColorStop(0, "rgba(139,92,246,0.22)");
      bg.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // sphere wireframe (latitude lines)
      ctx.strokeStyle = "rgba(168,85,247,0.08)";
      ctx.lineWidth = 1;
      for (let lat = -2; lat <= 2; lat++) {
        const phi = (lat / 5) * Math.PI;
        ctx.beginPath();
        for (let a = 0; a <= 64; a++) {
          const ang = (a / 64) * Math.PI * 2;
          let x = Math.cos(ang) * Math.cos(phi);
          let z = Math.sin(ang) * Math.cos(phi);
          let y = Math.sin(phi);
          // rotate Y
          const x1 = x * cosY - z * sinY;
          const z1 = x * sinY + z * cosY;
          // rotate X
          const y1 = y * cosX - z1 * sinX;
          const z2 = y * sinX + z1 * cosX;
          const scale = 1 + z2 * 0.15;
          const px = cx + x1 * R * scale;
          const py = cy + y1 * R * scale;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // compute projected nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const sinT = Math.sin(n.theta), cosT = Math.cos(n.theta);
        let x = sinT * Math.cos(n.phi);
        let y = cosT;
        let z = sinT * Math.sin(n.phi);
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const scale = 1 + z2 * 0.15;
        projected.push({ x: cx + x1 * R * scale, y: cy + y1 * R * scale, z: z2, i });
      }
      projected.sort((a, b) => a.z - b.z);

      // links
      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < R * 0.55) {
            const al = (1 - d / (R * 0.55)) * 0.18 * ((a.z + b.z) / 2 * 0.5 + 0.6);
            if (al <= 0) continue;
            ctx.strokeStyle = `rgba(168, 200, 255, ${al})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const p of projected) {
        const n = nodes[p.i];
        const isSel = selected === p.i || hovered === p.i;
        const baseR = 3 + (p.z + 1) * 2.5;
        const r = isSel ? baseR + 3 : baseR;
        const c = colors[n.cluster];
        // halo
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
        grad.addColorStop(0, c + "cc");
        grad.addColorStop(1, c + "00");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 5, 0, Math.PI * 2);
        ctx.fill();
        // core
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        // ring on hover
        if (isSel) {
          ctx.strokeStyle = "rgba(255,255,255,0.85)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
      canvas.removeEventListener("mousemove", onHover);
    };
  }, [selected, hovered, nodes]);

  const sel = selected !== null ? themes[selected] : null;

  return (
    <section id="sphere" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionLabel
          kicker="03 — INNOVATION SPHERE"
          title="The interconnected future of AI research."
        />
        <p className="mt-4 max-w-2xl text-white/55">
          Every theme is a node. Every connection is a possible collaboration.
          Drag to rotate. Click any node to explore.
        </p>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative grid place-items-center">
            <canvas
              ref={canvasRef}
              className="touch-none select-none rounded-full"
              aria-label="Interactive AI ecosystem sphere"
            />
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="font-mono text-[10px] tracking-[0.3em] text-white/30">
                DRAG · CLICK
              </div>
            </div>
          </div>

          <motion.div
            key={selected ?? "default"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-3xl p-6 sm:p-8"
          >
            <div className="font-mono text-[11px] tracking-[0.25em] text-white/40">
              {sel ? `NODE · T${String((selected ?? 0) + 1).padStart(2, "0")}` : "SELECT A NODE"}
            </div>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
              {sel ? sel.name : "Explore the ecosystem"}
            </h3>
            <p className="mt-3 leading-relaxed text-white/65">
              {sel
                ? sel.desc
                : "Each cluster represents a research vector. The visualization reveals how disciplines intersect — where computer vision meets biology, where privacy meets federated systems, where LLMs touch every theme."}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Mentor-led", "Industry judged", "Open access", "Demo-first"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
