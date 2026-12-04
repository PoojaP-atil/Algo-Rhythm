import { createFileRoute } from "@tanstack/react-router";
import { fest } from "@/config/fest";
import { events } from "@/config/events";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ALGORHYTHM — CS, DS & AIML Tech Fest" },
      { name: "description", content: "Learn about ALGORHYTHM and the Computer Science, Data Science and AIML departments behind it." },
      { property: "og:title", content: "About ALGORHYTHM — CS, DS & AIML Tech Fest" },
      { property: "og:description", content: "Learn about ALGORHYTHM and the Computer Science, Data Science and AIML departments behind it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const stats = [
    { n: events.length, l: "Competitions" },
    { n: 1, l: "Days" },
    { n: 3, l: "Departments" },
    { n: "Exciting Price Poll", l: "Prize pool" },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4">
      <PageHeader kicker="About the fest" title={fest.name} intro={`${fest.name} ${fest.edition} is the flagship technical fest of ${fest.college.name}, organised jointly by three departments. Expect code, data, machines and a little bit of darkness.`} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="rounded-sm border border-border bg-card/70 p-6 text-center">
            <p className="font-type text-4xl text-glow">{s.n}</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </div>
      <div className="mt-16 space-y-6">
        {fest.departments.map((d) => (
          <article key={d.code} className="grid gap-4 rounded-sm border border-border bg-card/60 p-6 md:grid-cols-[160px_1fr]">
            <p className="font-type text-5xl text-glow">{d.code}</p>
            <div>
              <h2 className="text-2xl font-bold">Department of {d.name}</h2>
              <p className="mt-2 text-muted-foreground">{d.blurb}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
