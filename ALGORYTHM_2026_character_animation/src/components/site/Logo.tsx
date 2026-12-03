import { fest } from "@/config/fest";

export function Logo({ size = "md" }: { size?: "md" | "lg" | "xl" }) {
  const cls = size === "xl" ? "text-5xl sm:text-7xl md:text-8xl" : size === "lg" ? "text-4xl sm:text-5xl" : "text-xl";
  return (
    <span className={`font-display font-bold uppercase tracking-[0.08em] text-outline-glow ${cls}`}>
      {fest.name}
    </span>
  );
}
