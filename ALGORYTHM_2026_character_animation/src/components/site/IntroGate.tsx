import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import hero from "@/assets/hero-upside.jpg";
import { fest } from "@/config/fest";
import { Atmosphere } from "./Atmosphere";
import { MusicToggle } from "./music";

const KEY = "algorhythm-entered";

export function IntroGate() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (sessionStorage.getItem(KEY)) setShow(false);
  }, []);
  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [show]);
  const enter = () => { sessionStorage.setItem(KEY, "1"); setShow(false); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div role="dialog" aria-modal="true" aria-label={`Welcome to ${fest.name}`}
          exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }} transition={{ duration: 0.9 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background">
          <img src={hero} alt="" width={1920} height={1088} fetchPriority="high" className="animate-flicker absolute inset-0 size-full object-cover opacity-60 [animation-duration:7s]" />
          <div className="absolute inset-0 bg-linear-to-b from-background/70 via-background/20 to-background" />
          <Atmosphere dense />
          <div className="relative z-10 px-4 text-center">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="font-type text-xs uppercase tracking-[0.4em] text-muted-foreground sm:text-sm">
              Departments of {fest.departments.map((d) => d.code).join(" · ")} present
            </motion.p>
            <motion.h1 initial={{ opacity: 0, letterSpacing: "0.5em" }} animate={{ opacity: 1, letterSpacing: "0.08em" }} transition={{ duration: 2, ease: "easeOut" }}
              className="animate-flicker mt-6 font-display text-5xl font-bold uppercase text-outline-glow sm:text-7xl md:text-8xl">
              {fest.name}
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="mt-4 font-type text-sm text-foreground/80 sm:text-base">
              {fest.dateLabel} · {fest.college.name}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }} className="mt-10 flex flex-col items-center gap-4">
              <button type="button" onClick={enter}
                className="group relative rounded-sm border border-primary bg-primary/10 px-8 py-4 font-type text-sm uppercase tracking-[0.3em] text-glow shadow-glow transition hover:bg-primary hover:text-primary-foreground sm:text-base">
                <span className="absolute inset-0 animate-ping rounded-sm border border-primary/40 [animation-duration:2.5s]" aria-hidden />
                Enter the Unknown
              </button>
              <MusicToggle />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
