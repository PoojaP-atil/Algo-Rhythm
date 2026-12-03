import { useEffect, useState } from "react";

function diff(target: number, now: number) {
  const ms = Math.max(0, target - now);
  return { Days: Math.floor(ms / 864e5), Hours: Math.floor(ms / 36e5) % 24, Minutes: Math.floor(ms / 6e4) % 60, Seconds: Math.floor(ms / 1e3) % 60 };
}

export function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const parts = now === null ? null : diff(target, now);
  return (
    <div role="timer" aria-label="Time until the fest begins" className="grid grid-cols-4 gap-2 sm:gap-4">
      {(["Days", "Hours", "Minutes", "Seconds"] as const).map((k) => (
        <div key={k} className="rounded-sm border border-border bg-card/70 px-2 py-4 text-center shadow-glow sm:px-6">
          <div className="font-type text-3xl tabular-nums text-glow sm:text-5xl">{parts ? String(parts[k]).padStart(2, "0") : "--"}</div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">{k}</div>
        </div>
      ))}
    </div>
  );
}
