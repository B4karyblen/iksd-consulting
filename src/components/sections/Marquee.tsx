import { motion } from "framer-motion";

const partners = [
  "CANAM",
  "USJPB",
  "OXFAM",
  "SEMA SA",
  "Bara Musso",
  "FMOS",
  "STEL SA",
];

export function Marquee() {
  return (
    <section
      id="partners"
      aria-label="Ils nous font confiance"
      className="relative border-y border-border/50 bg-background/40 py-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 mb-6 flex items-center gap-4">
        <span className="text-xs uppercase tracking-[0.3em] text-teal">
          Ils nous font confiance
        </span>
        <span className="h-px flex-1 bg-border/50" />
      </div>

      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        {[...partners, ...partners, ...partners].map((it, i) => (
          <span
            key={i}
            className="font-display text-4xl md:text-6xl text-foreground/60 flex items-center gap-16"
          >
            {it}
            <span className="h-2 w-2 rounded-full bg-teal" />
          </span>
        ))}
      </motion.div>
    </section>
  );
}
