import { Reveal } from "../Reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stats = [
  { k: "2014", l: "Année de fondation" },
  { k: "3", l: "Pôles d'expertise" },
  { k: "7", l: "Partenaires" },
  { k: "4", l: "Domaines de services" },
];

export function Studio() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="about" ref={ref} className="relative px-6 py-32 md:py-48">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12 md:gap-12 items-start">
        <Reveal className="md:col-span-5 md:sticky md:top-32">
          <span className="text-xs uppercase tracking-[0.3em] text-teal">
            03 — Qui sommes-nous
          </span>
          <h2 className="font-display mt-4 text-5xl md:text-6xl leading-[0.95] text-balance">
            Des consultants experts,
            <em className="italic text-foreground/70"> à l'écoute de vos enjeux.</em>
          </h2>
        </Reveal>

        <motion.div style={{ y }} className="md:col-span-7 space-y-6">
          <p className="text-lg md:text-xl leading-relaxed text-foreground/80 max-w-xl">
            Fondée en 2014, IKSD Consulting est une entreprise de services du
            numérique (ESN) de premier plan au Mali. Notre expertise se situe
            au cœur des solutions IT et Open Source, au service de la
            transformation digitale de nos clients.
          </p>
          <p className="text-base text-foreground/65 leading-relaxed max-w-xl">
            Nos consultants possèdent un riche bagage professionnel dans
            divers secteurs d'activité. Cette expertise diversifiée nous
            permet de comprendre vos exigences spécifiques et de rester à
            l'avant-garde des solutions numériques.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.k}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.2,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass rounded-2xl p-5"
              >
                <div className="font-display text-4xl md:text-5xl text-bone">
                  {s.k}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-foreground/60">
                  {s.l}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
