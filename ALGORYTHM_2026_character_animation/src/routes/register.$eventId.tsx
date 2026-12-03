import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CreditCard, IndianRupee, ShieldAlert, UserRound } from "lucide-react";
import { getEvent } from "@/config/events";

export const Route = createFileRoute("/register/$eventId")({
  loader: ({ params }) => {
    const event = getEvent(params.eventId);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `Register · ${loaderData?.event.title ?? "Event"} — ALGORHYTHM 2026` }],
  }),
  component: RegistrationPage,
});

function RegistrationPage() {
  const { event } = Route.useLoaderData();
  const navigate = useNavigate();
  const [payment, setPayment] = useState<"cash" | "online">("cash");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", college: "", team: "", transaction: "" });
  const [error, setError] = useState("");

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (payment === "online" && !form.transaction.trim()) {
      setError("Add your UPI transaction reference after making the payment. If payment details have not been shared, choose Cash at venue.");
      return;
    }
    const id = `ALGO26-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const record = { id, eventId: event.id, eventTitle: event.title, ...form, payment, paymentStatus: payment === "cash" ? "Pay at venue" : "Reference submitted, verification pending", createdAt: new Date().toISOString() };
    try {
      const existing = JSON.parse(localStorage.getItem("algorhythm_registrations") || "[]");
      localStorage.setItem("algorhythm_registrations", JSON.stringify([...existing, record]));
    } catch {
      setError("Your browser could not save this registration. Please try again.");
      return;
    }
    setSubmitted(true);
    void navigate({ to: "/registered", search: { id, event: event.id, payment } });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/events/$eventId" params={{ eventId: event.id }} className="font-type text-xs uppercase tracking-widest text-muted-foreground hover:text-primary-glow">← Back to event</Link>
      <motion.section initial={{ opacity: 0, y: 35, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.7 }} className="relative mt-6 overflow-hidden rounded-sm border border-primary/60 bg-card/90 p-6 shadow-glow sm:p-9">
        <motion.div aria-hidden className="pointer-events-none absolute -right-8 -top-8 text-8xl opacity-10" animate={{ y: [0, 16, 0], rotate: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity }}>👻</motion.div>
        <p className="font-type text-xs uppercase tracking-[0.35em] text-primary-glow">Enter if you dare · Registration</p>
        <h1 className="mt-3 text-3xl font-bold text-glow sm:text-4xl">{event.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Complete your details to reserve your place. Entry fee: <strong className="text-foreground">{event.fee}</strong></p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">Full name<input required autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-3 outline-none focus:border-primary" placeholder="Your name" /></label>
            <label className="block text-sm">Email<input required type="email" autoComplete="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-3 outline-none focus:border-primary" placeholder="you@example.com" /></label>
            <label className="block text-sm">Mobile number<input required type="tel" autoComplete="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-3 outline-none focus:border-primary" placeholder="10-digit mobile number" /></label>
            <label className="block text-sm">College name<input required value={form.college} onChange={(e) => update("college", e.target.value)} className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-3 outline-none focus:border-primary" placeholder="Your college" /></label>
          </div>
          {event.teamSize.max > 1 && <label className="block text-sm">Team members / team name <span className="text-muted-foreground">(if applicable)</span><input value={form.team} onChange={(e) => update("team", e.target.value)} className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-3 outline-none focus:border-primary" placeholder="Names or team name" /></label>}
          <div>
            <h2 className="mb-3 font-type text-xs uppercase tracking-[0.25em] text-primary-glow">Choose payment method</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => { setPayment("cash"); setError(""); }} className={`flex items-center gap-3 rounded-sm border p-4 text-left transition ${payment === "cash" ? "border-primary bg-primary/10 shadow-glow" : "border-border hover:border-primary/50"}`}><IndianRupee className="size-6 text-primary" /><span><strong className="block">Cash at venue</strong><small className="text-muted-foreground">Pay the organisers on event day</small></span></button>
              <button type="button" onClick={() => { setPayment("online"); setError(""); }} className={`flex items-center gap-3 rounded-sm border p-4 text-left transition ${payment === "online" ? "border-primary bg-primary/10 shadow-glow" : "border-border hover:border-primary/50"}`}><CreditCard className="size-6 text-primary" /><span><strong className="block">Online / UPI</strong><small className="text-muted-foreground">Submit payment reference</small></span></button>
            </div>
          </div>
          {payment === "online" && <div className="rounded-sm border border-primary/40 bg-primary/5 p-4 text-sm"><p className="font-semibold text-primary-glow">Online payment setup pending</p><p className="mt-1 text-muted-foreground">The organisers must share the official UPI ID or payment link. Do not send money to an unverified account. Once paid through the official channel, enter the transaction reference below.</p><label className="mt-3 block">UPI transaction reference<input required value={form.transaction} onChange={(e) => update("transaction", e.target.value)} className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-3 outline-none focus:border-primary" placeholder="Enter UPI reference / UTR" /></label></div>}
          {error && <p role="alert" className="rounded-sm border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
          <div className="flex gap-2 rounded-sm bg-background/70 p-3 text-xs text-muted-foreground"><ShieldAlert className="size-4 shrink-0 text-primary" />This demo saves registrations in this browser only. It does not send details to the organisers or process payments until a backend and payment gateway are connected.</div>
          <button disabled={submitted} type="submit" className="w-full rounded-sm bg-primary py-4 font-type text-sm uppercase tracking-[0.25em] text-primary-foreground shadow-glow transition hover:bg-primary-glow disabled:opacity-50"><UserRound className="mr-2 inline size-4" />Submit registration</button>
        </form>
      </motion.section>
    </div>
  );
}
