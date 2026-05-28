import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#05010f]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <svg viewBox="0 0 100 100" className="h-24 w-24">
              <defs>
                <linearGradient id="lx" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#a855f7" />
                  <stop offset="1" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
              <motion.path
                d="M20 20 L80 80 M80 20 L20 80"
                fill="none"
                stroke="url(#lx)"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-4 text-center font-mono text-[10px] tracking-[0.4em] text-white/50"
            >
              THEOREMX
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
