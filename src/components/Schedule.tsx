import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import * as Icons from "lucide-react";
import { schedule } from "../lib/data";
import { SectionLabel } from "./About";

export default function Schedule() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="schedule" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5">
        <SectionLabel kicker="05 — SCHEDULE" title="One day. Seven defining moments." />

        <div ref={ref} className="relative mt-14 ml-2 sm:ml-6">
          {/* track */}
          <div className="absolute left-[14px] top-0 h-full w-px bg-white/10 sm:left-[18px]" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[14px] top-0 w-px bg-gradient-to-b from-violet-400 via-fuchsia-400 to-cyan-300 sm:left-[18px]"
          />

          <ol className="space-y-10">
            {schedule.map((item, i) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[item.icon] || Icons.Circle;
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
                  className="relative pl-12 sm:pl-16"
                >
                  <span className="absolute left-0 top-1 grid h-[30px] w-[30px] place-items-center rounded-full border border-white/15 bg-[#0a0518] sm:h-[38px] sm:w-[38px]">
                    <span className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/40 to-cyan-400/30 blur-md" />
                    <Icon size={14} className="relative text-white" />
                  </span>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-mono text-sm text-cyan-300">{item.time}</span>
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-xl text-white/55">{item.desc}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
