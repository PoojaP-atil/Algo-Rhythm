import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Download, Eye, IndianRupee, MapPin, Users } from "lucide-react";
import { getEvent } from "@/config/events";

export const Route = createFileRoute("/events/$eventId")({
  loader: ({ params }) => {
    const event = getEvent(params.eventId);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.event.title} — ALGORHYTHM 2026` : "Event — ALGORHYTHM 2026";
    const d = loaderData?.event.description ?? "Event details";
    return {
      meta: [
        { title: t }, { name: "description", content: d },
        { property: "og:title", content: t }, { property: "og:description", content: d },
        { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="text-3xl font-bold text-glow">This event has disappeared into the dark</h1>
      <Link to="/events" className="mt-6 inline-block text-primary-glow underline">Back to events</Link>
    </div>
  ),
  errorComponent: () => <div className="py-32 text-center">Could not load this event.</div>,
  component: EventPage,
});

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="font-type text-sm uppercase tracking-[0.3em] text-primary-glow">{title}</h2>
      <ul className="mt-3 space-y-2">
      {(items ?? []).map((i) => <li key={i} className="flex gap-2 text-muted-foreground"><span className="text-primary">▸</span>{i}</li>)}      </ul>
    </section>
  );
}

function EventPage() {
  const { event: e } = Route.useLoaderData();
  const team = e.teamSize.min === e.teamSize.max ? (e.teamSize.max === 1 ? "Individual" : `${e.teamSize.max} members`) : `${e.teamSize.min}–${e.teamSize.max} members`;
  const facts = [
    { icon: CalendarDays, label: "Date", value: new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) },
    { icon: Clock, label: "Time", value: e.time },
    { icon: MapPin, label: "Venue", value: e.venue },
    { icon: Users, label: "Team size", value: team },
    { icon: IndianRupee, label: "Fee", value: e.fee },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Link to="/events" className="font-type text-sm uppercase tracking-widest text-muted-foreground hover:text-primary-glow">← All events</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[380px_1fr]">
        <div className="relative z-20 lg:sticky lg:top-24 lg:self-start">
          <motion.div
            initial={{ opacity: 0, x: -190, y: 18, scale: 0.76, filter: "blur(14px)" }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <motion.div
              animate={{
                x: [0, 7, 0, -4, 0],
                y: [0, -12, 0, -5, 0],
                rotate: [0, -0.8, 0.8, 0],
                scale: [1, 1.025, 1],
              }}
              transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-sm border border-primary shadow-[0_0_28px_rgba(255,0,0,0.35)]"
            >
              <motion.img
                src={e.image}
                alt={`${e.character}, the featured character for ${e.title}`}
                width={768}
                height={1024}
                className="block w-full"
                initial={{ scale: 1.16, filter: "brightness(0.55) contrast(1.15)" }}
                animate={{ scale: [1.16, 1, 1.035, 1], filter: ["brightness(0.55) contrast(1.15)", "brightness(1.08) contrast(1.05)", "brightness(0.94) contrast(1.12)", "brightness(1) contrast(1.05)"] }}
                transition={{ duration: 2.1, times: [0, 0.45, 0.72, 1] }}
              />
              <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-primary/15 mix-blend-screen"
                animate={{ opacity: [0.08, 0.28, 0.08] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} />
              <motion.span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-primary/20 to-transparent"
                animate={{ y: ["-20%", "220%"] }} transition={{ duration: 4.8, repeat: Infinity, ease: "linear" }} />
            </motion.div>
            <div className="pointer-events-none absolute -inset-3 -z-10 rounded-sm bg-primary/10 blur-2xl" />
            <p className="mt-3 text-center font-type text-xs uppercase tracking-[0.32em] text-primary-glow">{e.character} · featured character</p>
          </motion.div>
          <Link to="/register/$eventId" params={{ eventId: e.id }} className="mt-4 block rounded-sm bg-primary py-4 text-center font-type uppercase tracking-[0.3em] text-primary-foreground shadow-glow transition hover:bg-primary-glow">
            Proceed to registration
          </Link>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a href={e.brochure} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-sm border border-border py-3 text-sm hover:border-primary"><Eye className="size-4" />View brochure</a>
            <a href={e.brochure} download className="flex items-center justify-center gap-2 rounded-sm border border-border py-3 text-sm hover:border-primary"><Download className="size-4" />Download</a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-10">
          <header>
            <p className="font-type text-sm uppercase tracking-[0.3em] text-muted-foreground">{e.character} · {e.department}</p>
            <h1 className="mt-2 text-4xl font-bold text-glow sm:text-5xl">{e.title}</h1>
            <p className="mt-3 font-type text-lg">{e.tagline}</p>
            <p className="mt-4 text-muted-foreground">{e.description}</p>
          </header>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="rounded-sm border border-border bg-card/70 p-4">
                <dt className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"><f.icon className="size-4 text-primary" />{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
          <List title="Objectives" items={e.objectives} />
          <List title="Rules" items={e.rules} />
          <section><h2 className="font-type text-sm uppercase tracking-[0.3em] text-primary-glow">Eligibility</h2><p className="mt-3 text-muted-foreground">{e.eligibility}</p></section>
          <List title="Prizes" items={e.prizes} />
          <section>
            <h2 className="font-type text-sm uppercase tracking-[0.3em] text-primary-glow">Coordinators</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {e.coordinators.map((c) => (
                <li key={c.email + c.name} className="rounded-sm border border-border bg-card/70 p-4 text-sm">
                  <p className="font-semibold">{c.name}</p>
                  {c.phone ? <a href={`tel:${c.phone.replace(/[^+0-9]/g, "")}`} className="block text-muted-foreground hover:text-primary-glow">{c.phone}</a> : <p className="text-muted-foreground/80">Contact number: To be announced</p>}
                  {c.email ? <a href={`mailto:${c.email}`} className="block text-muted-foreground hover:text-primary-glow">{c.email}</a> : null}
                </li>
              ))}
            </ul>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
