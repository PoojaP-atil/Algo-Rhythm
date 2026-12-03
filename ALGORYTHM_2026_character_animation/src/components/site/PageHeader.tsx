import { motion } from "framer-motion";

export function PageHeader({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl px-4 pb-10 pt-16 text-center">
      <p className="font-type text-sm uppercase tracking-[0.3em] text-muted-foreground">{kicker}</p>
      <h1 className="mt-3 text-4xl font-bold uppercase tracking-wide text-glow sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 text-muted-foreground">{intro}</p>}
    </motion.div>
  );
}
