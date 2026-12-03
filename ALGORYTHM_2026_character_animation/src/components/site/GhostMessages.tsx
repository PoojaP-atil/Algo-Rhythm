import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const messages = [
  "A mystery challenge is waiting for you...",
  "The bats have spotted a new competitor.",
  "Something is moving behind the event cards.",
  "Don't let the bugs escape. Debug them.",
  "The countdown is getting closer.",
  "You heard that? The corridor is not empty.",
  "Your next move could wake the whole arena.",
];

export function GhostMessages() {
  const [message, setMessage] = useState("");
  const [creature, setCreature] = useState<"ghost" | "bat" | "eye">("ghost");
  useEffect(() => {
    const show = () => {
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
      setCreature((["ghost", "bat", "eye"] as const)[Math.floor(Math.random() * 3)]);
    };
    const first = window.setTimeout(show, 4200);
    const interval = window.setInterval(show, 19000);
    return () => { window.clearTimeout(first); window.clearInterval(interval); };
  }, []);
  return <>
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      <motion.div className="absolute -left-32 top-[22%] flex items-center gap-5 whitespace-nowrap drop-shadow-[0_0_18px_rgba(255,0,0,0.9)]" animate={{ x: [0, "125vw"], y: [0, -18, 14, 0] }} transition={{ duration: 16, repeat: Infinity, repeatDelay: 5, ease: "linear" }}>
        <span className="text-6xl md:text-8xl">🧟</span><span className="text-5xl md:text-7xl">🦇</span><span className="text-6xl md:text-8xl">👻</span>
      </motion.div>
      <motion.div className="absolute -left-28 top-[68%] flex items-center gap-4 whitespace-nowrap opacity-80 drop-shadow-[0_0_16px_rgba(255,0,0,0.9)]" animate={{ x: [0, "125vw"], y: [0, 12, -12, 0] }} transition={{ duration: 22, repeat: Infinity, repeatDelay: 8, ease: "linear", delay: 7 }}>
        <span className="text-5xl md:text-7xl">🧛</span><span className="text-4xl md:text-6xl">🦇</span><span className="text-5xl md:text-7xl">💀</span>
      </motion.div>
      <motion.span className="absolute right-[7%] top-[32%] text-5xl opacity-25 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" animate={{ y: [0, -28, 0], x: [0, -12, 0], rotate: [-6, 6, -6] }} transition={{ duration: 7, repeat: Infinity }}>👻</motion.span>
      <motion.span className="absolute left-[12%] bottom-[16%] text-3xl opacity-30" animate={{ x: [0, 100, 0], y: [0, -15, 0] }} transition={{ duration: 12, repeat: Infinity }}>🦇</motion.span>
      <motion.span className="absolute right-[22%] bottom-[22%] text-2xl opacity-20" animate={{ opacity: [0.1, 0.65, 0.1], scale: [0.8, 1.15, 0.8] }} transition={{ duration: 4, repeat: Infinity }}>👁️</motion.span>
    </div>
    <AnimatePresence mode="wait">{message && <motion.div key={message} initial={{ opacity: 0, x: -45, rotate: -3, filter: "blur(8px)" }} animate={{ opacity: 1, x: 0, rotate: 0, filter: "blur(0px)" }} exit={{ opacity: 0, x: -35, scale: 0.92 }} transition={{ duration: 0.45 }} className="fixed bottom-5 left-5 z-40 max-w-[290px] border border-primary/70 bg-card/95 p-4 shadow-glow backdrop-blur">
      <p className="font-type text-xs uppercase tracking-widest text-primary-glow">{creature === "bat" ? "🦇 A warning from the dark" : creature === "eye" ? "👁️ You are being watched" : "👻 A message from the dark"}</p>
      <p className="mt-1 text-sm text-foreground">{message}</p>
      <button onClick={() => setMessage("")} className="mt-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary-glow">Dismiss ×</button>
    </motion.div>}</AnimatePresence>
  </>;
}
