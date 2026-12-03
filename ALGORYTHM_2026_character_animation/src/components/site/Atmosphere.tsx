// Fog layers + floating spores. Deterministic positions so SSR and client match.
const spores = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + ((i * 7) % 4),
  delay: (i * 1.7) % 14,
  duration: 12 + ((i * 5) % 14),
}));

export function Atmosphere({ dense = false }: { dense?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_60%)]" />
      <div className={`animate-fog absolute -inset-x-1/4 bottom-0 h-1/2 w-[150%] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--foreground)_10%,transparent),transparent_65%)] blur-2xl ${dense ? "opacity-90" : "opacity-50"}`} />
      <div className="animate-fog absolute -inset-x-1/4 top-1/3 h-1/3 w-[150%] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_70%)] blur-3xl [animation-direction:reverse] [animation-duration:55s]" />
      {spores.map((s, i) => (
        <span
          key={i}
          className="animate-drift absolute bottom-0 rounded-full bg-foreground/60"
          style={{ left: `${s.left}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.duration}s` }}
        />
      ))}
    </div>
  );
}
