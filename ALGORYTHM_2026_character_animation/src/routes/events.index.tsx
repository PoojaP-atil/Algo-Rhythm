import { createFileRoute } from "@tanstack/react-router";
import { events } from "@/config/events";
import { PageHeader } from "@/components/site/PageHeader";
import { CharacterCard } from "@/components/site/CharacterCard";

export const Route = createFileRoute("/events/")({
  head: () => ({
    meta: [
      { title: "Events — ALGORHYTHM 2026" },
      { name: "description", content: "Eight competitions across e-sports, AI prompting, debugging, editing, quiz, chess and creative challenges." },
      { property: "og:title", content: "Events — ALGORHYTHM 2026" },
      { property: "og:description", content: "Eight competitions across e-sports, AI prompting, debugging, editing, quiz, chess and creative challenges." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Events,
});

function Events() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <PageHeader kicker="Competitions" title="Choose your character" intro="Select an event to view its details, entry fee, prize pool and registration information." />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
        {events.map((e, i) => <CharacterCard key={e.id} event={e} index={i} />)}
      </div>
    </div>
  );
}
