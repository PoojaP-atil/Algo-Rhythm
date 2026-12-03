import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { getEvent } from "@/config/events";

export const Route = createFileRoute("/registered")({
  validateSearch: (s: Record<string, unknown>) => ({
    id: typeof s["id"] === "string" ? s["id"] : "",
    event: typeof s["event"] === "string" ? s["event"] : "",
    payment: typeof s["payment"] === "string" ? s["payment"] : "cash",
  }),
  head: () => ({
    meta: [
      { title: "Registration confirmed — ALGORHYTHM 2026" },
      { name: "description", content: "Your ALGORHYTHM registration is confirmed." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Registration confirmed — ALGORHYTHM 2026" },
      { property: "og:description", content: "Your ALGORHYTHM registration is confirmed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Registered,
});

function Registered() {
  const { id, event, payment } = Route.useSearch();
  const ev = getEvent(event);
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="rounded-sm border border-primary bg-card/80 p-10 shadow-glow">
        <CheckCircle2 className="mx-auto size-14 text-success" aria-hidden />
        <h1 className="mt-4 text-3xl font-bold">You're in.</h1>
        <p className="mt-2 text-muted-foreground">Registration confirmed{ev ? ` for ${ev.title}` : ""}.</p>
        <p className="mt-8 font-type text-xs uppercase tracking-[0.3em] text-muted-foreground">Your registration ID</p>
        <p className="mt-2 select-all break-all font-type text-3xl text-glow" data-testid="registration-id">{id || "—"}</p>
        <p className="mt-3 text-sm text-muted-foreground">Payment method: <strong className="text-foreground">{payment === "online" ? "Online / UPI" : "Cash at venue"}</strong></p>
        <p className="mt-2 text-sm text-muted-foreground">{payment === "online" ? "Payment reference is pending organiser verification." : "Pay the entry fee at the registration desk on event day."}</p>
        <p className="mt-3 text-sm text-muted-foreground">Save this ID and show it at the registration desk.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/events" className="rounded-sm border border-border px-5 py-2 font-type text-sm uppercase tracking-widest hover:border-primary">More events</Link>
          <Link to="/" className="rounded-sm bg-primary px-5 py-2 font-type text-sm uppercase tracking-widest text-primary-foreground">Home</Link>
        </div>
      </motion.div>
    </div>
  );
}
