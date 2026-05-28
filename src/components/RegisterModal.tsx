import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { GOOGLE_FORM_LINK } from "../lib/data";

export default function RegisterModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!open) setLoaded(false);
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            onClick={onClose}
            className="absolute inset-0 bg-[#05010f]/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ y: 20, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 10, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0518]"
          >
            {/* aurora */}
            <div className="aurora pointer-events-none absolute inset-0 -z-0 opacity-40" />

            {/* header */}
            <div className="relative flex items-center justify-between border-b border-white/10 bg-[#05010f]/60 px-5 py-3 backdrop-blur">
              <div>
                <div className="font-mono text-[10px] tracking-[0.25em] text-white/40">
                  THEOREMX · REGISTRATION
                </div>
                <div className="text-sm font-semibold text-white">
                  Secure form · powered by Google
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={GOOGLE_FORM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/70 transition hover:bg-white/5"
                >
                  Open in new tab <ExternalLink size={12} />
                </a>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-white/70 transition hover:bg-white/5"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* body */}
            <div className="relative flex-1 overflow-hidden bg-white">
              {!loaded && (
                <div className="absolute inset-0 z-10 grid place-items-center bg-[#0a0518]">
                  <SkeletonForm />
                </div>
              )}
              <iframe
                title="THEOREMX Registration"
                src={GOOGLE_FORM_LINK}
                className="h-full w-full"
                onLoad={() => setLoaded(true)}
              />
            </div>

            <div className="relative border-t border-white/10 bg-[#05010f]/60 px-5 py-3 text-center font-mono text-[10px] tracking-[0.25em] text-white/40 backdrop-blur">
              YOUR INFORMATION IS HANDLED BY GOOGLE FORMS · FREE REGISTRATION
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SkeletonForm() {
  return (
    <div className="w-full max-w-md space-y-4 p-8">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 animate-pulse rounded-xl bg-white/10" />
        <div className="h-4 w-40 animate-pulse rounded bg-white/10" />
      </div>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="h-3 w-28 animate-pulse rounded bg-white/10" />
          <div className="h-10 w-full animate-pulse rounded-lg bg-white/5" />
        </div>
      ))}
      <div className="pt-3 text-center font-mono text-[10px] tracking-[0.25em] text-white/30">
        LOADING FORM…
      </div>
    </div>
  );
}
