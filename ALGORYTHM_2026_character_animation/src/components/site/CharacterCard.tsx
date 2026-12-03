import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { FestEvent } from "@/config/events";

export function CharacterCard({ event, index = 0 }: { event: FestEvent; index?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} whileTap={{ scale: 0.96, filter: "brightness(1.7) saturate(1.5)" }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: index * 0.08 }}>
      <Link
        to="/events/$eventId"
        params={{ eventId: event.id }}
        className="group relative block aspect-[3/4] overflow-hidden rounded-sm border border-border bg-card transition duration-500 hover:-translate-y-1 hover:border-primary hover:shadow-glow focus-visible:shadow-glow"
        aria-label={`${event.character}: ${event.title}. View details`}
      >
        <motion.img
          src={event.image}
          alt={`Original artwork representing ${event.character}`}
          width={768}
          height={1024}
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0.7, x: -34, scale: 1.04 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          whileHover={{ x: 12, y: -7, scale: 1.075, filter: "grayscale(0%) brightness(1.12)" }}
          whileTap={{ scale: 1.11, y: -12 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="size-full object-cover grayscale-[28%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" />
        <div className="absolute inset-0 bg-primary/0 mix-blend-color transition duration-500 group-hover:bg-primary/25" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="font-type text-xs uppercase tracking-[0.3em] text-muted-foreground">{event.character} · {event.department}</p>
          <h3 className="mt-1 text-xl font-bold leading-tight transition group-hover:text-glow">{event.title}</h3>
          <p className="mt-2 max-h-0 overflow-hidden text-sm text-muted-foreground opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100">
            {event.tagline}
          </p>
          <span className="mt-3 inline-block font-type text-xs uppercase tracking-widest text-primary-glow">View event →</span>
        </div>
      </Link>
    </motion.div>
  );
}
