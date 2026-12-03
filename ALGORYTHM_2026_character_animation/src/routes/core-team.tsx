import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/core-team")({
  head: () => ({
    meta: [
      { title: "Core Team — Algo-Rhythm 2026" },
      { name: "description", content: "Meet the student teams organising Algo-Rhythm 2026." },
    ],
  }),
  component: CoreTeam,
});

const teams = [
  { name: "Finance Team", people: [{ name: "Shruti Khandare", role: "Head" }, { name: "Prantik Davkhar", role: "Co-Head" }] },
  { name: "Marketing Team", people: [{ name: "Dron Bhagat", role: "Head" }, { name: "Karan Ingle", role: "Co-Head" }] },
  { name: "Decoration Team", people: [{ name: "Siddhi Yadav", role: "Head" }, { name: "Krutika Kasurde", role: "Co-Head" }] },
  { name: "E-Sports Team", people: [{ name: "Sameer Bhosale", role: "Head" }, { name: "Satej Patil", role: "Co-Head" }] },
  { name: "Games Team", people: [{ name: "Vaishnav Madhavi", role: "Head" }, { name: "Soham Pawar", role: "Co-Head" }] },
  { name: "Discipline Team", people: [{ name: "Vrugved Parab", role: "Head" }, { name: "Harsh Palkar", role: "Team Member" }] },
  { name: "Backend Team", people: [{ name: "Aditi Raut", role: "Head" }] },
  { name: "Social Media Team", people: [{ name: "Devanshu Bhagat", role: "Head" }, { name: "Sankruti Waychal", role: "Co-Head" }] },
];

function CoreTeam() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <PageHeader kicker="The people behind the fest" title="Core Team" intro="Meet the teams working together to bring Algo-Rhythm 2026 to life." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {teams.map((team, index) => (
          <section key={team.name} className="rounded-sm border border-border bg-card/70 p-6 transition hover:border-primary hover:shadow-glow">
            <p className="font-type text-xs uppercase tracking-[0.3em] text-primary-glow">Team {String(index + 1).padStart(2, "0")}</p>
            <h2 className="mt-2 text-2xl font-bold">{team.name}</h2>
            <ul className="mt-5 space-y-4">
              {team.people.map((person) => (
                <li key={person.name} className="border-l-2 border-primary/70 pl-3">
                  <p className="font-semibold text-foreground">{person.name}</p>
                  <p className="text-sm text-muted-foreground">{person.role}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
