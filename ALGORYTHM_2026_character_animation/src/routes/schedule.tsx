import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { events } from "@/config/events";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Schedule — ALGORHYTHM 2026" },
      { name: "description", content: "Date, time, venue and coordinator for every ALGORHYTHM competition." },
      { property: "og:title", content: "Schedule — ALGORHYTHM 2026" },
      { property: "og:description", content: "Date, time, venue and coordinator for every ALGORHYTHM competition." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Schedule,
});

function Schedule() {
  const days = [...new Set(events.map((e) => e.date))].sort();
  return (
    <div className="mx-auto max-w-4xl px-4">
      <PageHeader kicker="Timeline" title="Schedule" />
      {days.map((day, di) => (
        <section key={day} className="mb-14">
          <h2 className="mb-6 font-type text-xl uppercase tracking-widest text-glow">
            Day {di + 1} · {new Date(day).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}
          </h2>
          <ol className="relative space-y-6 border-l border-primary/60 pl-8">
            {events.filter((e) => e.date === day).sort((a, b) => a.time.localeCompare(b.time)).map((e, i) => (
              <motion.li key={e.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="relative">
                <span aria-hidden className="absolute -left-[41px] top-2 size-4 rounded-full border-2 border-primary bg-background shadow-glow" />
                <div className="rounded-sm border border-border bg-card/70 p-5 transition hover:border-primary">
                  <p className="font-type text-sm text-primary-glow">{e.time}</p>
                  <Link to="/events/$eventId" params={{ eventId: e.id }} className="mt-1 block text-xl font-bold hover:text-glow">{e.title}</Link>
                  <p className="mt-2 text-sm text-muted-foreground">Venue: {e.venue}</p>
                  <p className="text-sm text-muted-foreground">Coordinator: {e.coordinators.map((c) => `${c.name} (${c.phone})`).join(", ")}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
