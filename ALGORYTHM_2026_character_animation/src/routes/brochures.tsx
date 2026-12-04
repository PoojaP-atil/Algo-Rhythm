import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Eye } from "lucide-react";
import { events } from "@/config/events";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/brochures")({
  head: () => ({
    meta: [
      { title: "Brochures — ALGORHYTHM 2026" },
      { name: "description", content: "Preview and download the brochure for every ALGORHYTHM competition." },
      { property: "og:title", content: "Brochures — ALGORHYTHM 2026" },
      { property: "og:description", content: "Preview and download the brochure for every ALGORHYTHM competition." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Brochures,
});

function Brochures() {
  const [active, setActive] = useState(events[0]?.id ?? "");
  const current = events.find((e) => e.id === active);
  return (
    <div className="mx-auto max-w-7xl px-4">
      <PageHeader kicker="Brochures" title="Read the files" intro="Every competition has its own brochure. Preview it here or download a copy." />
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <ul className="space-y-3">
          {events.map((e) => (
            <li key={e.id} className={`rounded-sm border p-4 transition ${active === e.id ? "border-primary shadow-glow" : "border-border bg-card/60"}`}>
              <p className="font-type text-xs uppercase tracking-widest text-muted-foreground">{e.character}</p>
              <p className="font-semibold">{e.title}</p>
              <div className="mt-3 flex gap-2 text-sm">

{/* Desktop Preview */}
<button
  type="button"
  onClick={() => setActive(e.id)}
  className="hidden md:flex items-center gap-1 rounded-sm border border-border px-3 py-1 hover:border-primary"
>
  <Eye className="size-4" />
  Preview
</button>

{/* Mobile Preview */}
<a
  href={e.brochure}
  target="_blank"
  rel="noopener noreferrer"
  className="flex md:hidden items-center gap-1 rounded-sm border border-border px-3 py-1 hover:border-primary"
>
  <Eye className="size-4" />
  Preview
</a>
                <a href={e.brochure} download className="flex items-center gap-1 rounded-sm border border-border px-3 py-1 hover:border-primary"><Download className="size-4" />Download</a>
                <Link to="/events/$eventId" params={{ eventId: e.id }} className="px-2 py-1 text-primary-glow">Details</Link>
              </div>
            </li>
          ))}
        </ul>
       

{current && (
  <div className="overflow-hidden rounded-sm border border-border bg-card">
    {/* Desktop PDF preview - unchanged */}
    <div className="hidden md:block">
      <object
        data={current.brochure}
        type="application/pdf"
        className="h-[75vh] w-full"
        aria-label={`${current.title} brochure`}
      >
        <p className="p-6 text-muted-foreground">
          Your browser can't preview PDFs.
          <a href={current.brochure} className="text-primary-glow underline">
            Open the brochure
          </a>.
        </p>
      </object>
    </div>

    {/* Mobile PDF preview */}
    <div className="md:hidden">
      <iframe
        src={`https://docs.google.com/gview?embedded=1&url=${encodeURIComponent(
          new URL(current.brochure, window.location.origin).href
        )}`}
        className="h-[75vh] w-full"
        title={`${current.title} brochure preview`}
      />
    </div>
  </div>
)}


      </div>
    </div>
  );
}
