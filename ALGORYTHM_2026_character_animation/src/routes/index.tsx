import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import hero from "@/assets/hero-upside.jpg";
import { fest } from "@/config/fest";
import { events } from "@/config/events";
import { IntroGate } from "@/components/site/IntroGate";
import { Countdown } from "@/components/site/Countdown";
import { CharacterCard } from "@/components/site/CharacterCard";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ALGORHYTHM 2026 — Code. Compete. Conquer." },
      { name: "description", content: "Eight technology, creativity and gaming competitions at ALGORHYTHM 2026, Karmveer Bhaurao Patil College." },
      { property: "og:title", content: "ALGORHYTHM 2026 — Code. Compete. Conquer." },
      { property: "og:description", content: "Eight technology, creativity and gaming competitions at ALGORHYTHM 2026, Karmveer Bhaurao Patil College." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <IntroGate />
      <section className="relative -mt-px flex min-h-[88vh] items-center overflow-hidden">
        <img src={hero} alt="" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 size-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/30 to-background" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 text-center">
          <p className="font-type text-xs uppercase tracking-[0.4em] text-muted-foreground sm:text-sm">DEPARTMENTS OF COMPUTER SCIENCE, DATA SCIENCE AND ARTIFICIAL INTELLIGENCE & MACHINE LEARNING PRESENTS</p>
          <h1 className="animate-flicker mt-4 [animation-duration:9s]"><Logo size="xl" /></h1>
          <p className="mt-4 font-type text-lg text-foreground/90">{fest.tagline}</p>
          <p className="mt-1 text-sm text-muted-foreground">{fest.dateLabel} · {fest.college.name}</p>
          <div className="mx-auto mt-10 max-w-2xl"><Countdown to={fest.startDate} /></div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/events" className="rounded-sm bg-primary px-8 py-3 font-type uppercase tracking-widest text-primary-foreground shadow-glow transition hover:bg-primary-glow">Explore events</Link>
            <Link to="/schedule" className="rounded-sm border border-border px-8 py-3 font-type uppercase tracking-widest transition hover:border-primary hover:text-primary-glow">About the fest</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 text-center">
        <h2 className="text-3xl font-bold uppercase text-glow sm:text-4xl">THE NIGHT OF TECHNOLOGY</h2>
        <p className="mt-6 text-lg text-muted-foreground">
          {fest.name} is a one-day technical fest where students compete, create and learn. Eight challenges across gaming, coding, creativity and technology are waiting for you.
        </p>
      </section>

      <section aria-labelledby="depts" className="mx-auto max-w-7xl px-4">
        <h2 id="depts" className="sr-only">Departments</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {fest.departments.map((d, i) => (
            <motion.div key={d.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="rounded-sm border border-border bg-card/70 p-6 transition hover:border-primary hover:shadow-glow">
              <p className="font-type text-4xl text-glow">{d.code}</p>
              <h3 className="mt-2 text-lg font-bold">{d.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d.blurb}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-type text-sm uppercase tracking-[0.3em] text-muted-foreground">Event highlights</p>
            <h2 className="mt-2 text-3xl font-bold uppercase text-glow sm:text-4xl">Choose your challenge</h2>
          </div>
          <Link to="/events" className="font-type uppercase tracking-widest text-primary-glow hover:underline">All events →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {events.map((e, i) => <CharacterCard key={e.id} event={e} index={i} />)}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4">
        <div className="rounded-sm border border-primary bg-accent/40 p-10 text-center shadow-glow">
          <h2 className="text-3xl font-bold uppercase">THE COUNTDOWN HAS BEGUN</h2>
          <p className="mt-3 text-muted-foreground">Explore the event details, check entry fees and prize pools, then continue to registration.</p>
          <Link to="/events" className="mt-6 inline-block rounded-sm bg-primary px-8 py-3 font-type uppercase tracking-widest text-primary-foreground transition hover:bg-primary-glow">Explore events</Link>
        </div>
      </section>
    </>
  );
}
