import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Original synth arpeggio generated in the browser (no copyrighted audio). Off by default.
type Ctx = { on: boolean; toggle: () => void };
const MusicCtx = createContext<Ctx>({ on: false, toggle: () => {} });

export function MusicProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timer = useRef<number | null>(null);

  const start = useCallback(() => {
    const ac = ctxRef.current ?? new AudioContext();
    ctxRef.current = ac;
    void ac.resume();
    const master = ac.createGain();
    master.gain.value = 0.06;
    const filter = ac.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1400;
    master.connect(filter).connect(ac.destination);
    const notes = [130.81, 164.81, 196.0, 246.94, 261.63, 246.94, 196.0, 164.81];
    let i = 0;
    const step = () => {
      const t = ac.currentTime;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = notes[i % notes.length] ?? 130.81;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(1, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + 0.3);
      i++;
    };
    timer.current = window.setInterval(step, 250);
  }, []);

  const stop = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    void ctxRef.current?.suspend();
  }, []);

  const toggle = useCallback(() => {
    setOn((v) => {
      if (v) stop(); else start();
      return !v;
    });
  }, [start, stop]);

  return <MusicCtx.Provider value={{ on, toggle }}>{children}</MusicCtx.Provider>;
}

export function MusicToggle({ className = "" }: { className?: string }) {
  const { on, toggle } = useContext(MusicCtx);
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn background music off" : "Turn background music on"}
      className={`inline-flex items-center gap-2 rounded-sm border border-border px-3 py-2 font-type text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary hover:text-primary-glow ${className}`}
    >
      {on ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
      <span>Music {on ? "on" : "off"}</span>
    </button>
  );
}
