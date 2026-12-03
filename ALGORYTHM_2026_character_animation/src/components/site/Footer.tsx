import { Link } from "@tanstack/react-router";
import { fest } from "@/config/fest";
import { Logo } from "./Logo";
import { navLinks } from "./Navbar";

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-border bg-card/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">{fest.tagline}. A technical fest by the Computer Science Department, Karmveer Bhaurao Patil College.</p>
        </div>
        <div>
          <h2 className="font-type text-sm uppercase tracking-widest text-primary-glow">Explore</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="text-muted-foreground hover:text-foreground">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="font-type text-sm uppercase tracking-widest text-primary-glow">{fest.college.name}</h2>
          <p className="mt-3 text-muted-foreground">{fest.college.address}</p>
          <p className="mt-2"><a href={`mailto:${fest.college.email}`} className="hover:text-primary-glow">{fest.college.email}</a></p>
          <p><a href={`tel:${fest.college.phone.replace(/\s/g, "")}`} className="hover:text-primary-glow">{fest.college.phone}</a></p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {fest.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="rounded-sm border border-border px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground hover:border-primary hover:text-primary-glow">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-border py-4 text-center text-xs text-muted-foreground">© {fest.edition} {fest.name}. Code. Compete. Conquer.</p>
    </footer>
  );
}
