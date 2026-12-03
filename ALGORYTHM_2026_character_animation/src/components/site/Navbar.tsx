import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { MusicToggle } from "./music";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/events", label: "Events" },
  { to: "/brochures", label: "Brochures" },
  { to: "/schedule", label: "Schedule" },
  { to: "/core-team", label: "Core Team" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" aria-label="ALGORHYTHM 2026 home" className="shrink-0"><Logo /></Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="rounded-sm px-3 py-2 font-type text-sm uppercase tracking-widest text-muted-foreground transition hover:text-primary-glow data-[status=active]:text-glow"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <MusicToggle className="hidden sm:inline-flex" />
          <Link to="/events" className="hidden rounded-sm bg-primary px-4 py-2 font-type text-sm uppercase tracking-widest text-primary-foreground shadow-glow transition hover:bg-primary-glow md:inline-block">
            Explore Events
          </Link>
          <button type="button" className="p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-border bg-background px-4 py-3 lg:hidden">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link to={l.to} onClick={() => setOpen(false)} activeOptions={{ exact: l.to === "/" }} className="block py-3 font-type uppercase tracking-widest text-muted-foreground data-[status=active]:text-glow">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2"><MusicToggle /></li>
        </ul>
      )}
    </header>
  );
}
