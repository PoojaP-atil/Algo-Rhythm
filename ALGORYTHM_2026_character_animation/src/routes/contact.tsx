import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MapPin } from "lucide-react";
import { fest } from "@/config/fest";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ALGORHYTHM 2026" },
      { name: "description", content: "Reach the ALGORHYTHM event heads and coordinators." },
      { property: "og:title", content: "Contact — ALGORHYTHM 2026" },
      { property: "og:description", content: "Reach the ALGORHYTHM event heads and coordinators." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

type Person = { name: string; role: string; phone?: string; email?: string };
function People({ title, people }: { title: string; people: readonly Person[] }) {
  return (
    <section>
      <h2 className="font-type text-sm uppercase tracking-[0.3em] text-primary-glow">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {people.map((p, i) => (
          <li key={`${p.name}-${i}`} className="rounded-sm border border-border bg-card/70 p-4 text-sm">
            <p className="font-semibold text-foreground">{p.name}</p>
            <p className="text-muted-foreground">{p.role}</p>
            {p.phone ? <a href={`tel:${p.phone.replace(/[^+0-9]/g, "")}`} className="mt-2 block hover:text-primary-glow">{p.phone}</a> : <p className="mt-2 text-muted-foreground/80">Contact number: To be announced</p>}
            {p.email ? <a href={`mailto:${p.email}`} className="block break-all hover:text-primary-glow">{p.email}</a> : <p className="text-muted-foreground/80">Email: To be announced</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  const c = fest.college;
  return (
    <div className="mx-auto max-w-7xl px-4">
      <PageHeader kicker="Contact" title="Reach the organisers" />
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-10">
          <section className="rounded-sm border border-primary bg-card/70 p-6 shadow-glow">
            <h2 className="text-2xl font-bold">{c.name}</h2>
            <p className="mt-3 flex gap-2 text-muted-foreground"><MapPin className="size-5 shrink-0 text-primary" />{c.address}</p>
            <a href={fest.socials[0].href} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-primary-glow hover:underline"><Instagram className="size-5" />Follow ALGORHYTHM on Instagram</a>
          </section>
          <People title="Faculty Co-ordinator" people={fest.facultyCoordinators} />
          <People title="Student Co-ordinator" people={fest.studentCoordinators} />
        </div>
        <iframe title={`Map showing ${c.name}`} src={c.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="min-h-[420px] w-full rounded-sm border border-border grayscale invert-[90%] hue-rotate-180" />
      </div>
    </div>
  );
}
