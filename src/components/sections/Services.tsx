import { motion } from "framer-motion";
import { Reveal } from "../Reveal";

const cells = [
  {
    title: "Conseil & Expertise",
    body: "Nos prestations de conseil couvrent toutes les étapes d'une organisation, du niveau opérationnel jusqu'au niveau stratégique, en passant par le niveau décisionnel.",
    span: "md:col-span-2 md:row-span-2",
    accent: "teal",
  },
  {
    title: "Développement & Intégration",
    body: "Développement d'applications, sites web dynamiques et intégration de composants logiciels, menés en méthode agile.",
    span: "md:col-span-1",
    accent: "saffron",
  },
  {
    title: "Infrastructures",
    body: "Étude, conception et réalisation d'infrastructures système et réseau : câblage, serveurs, sécurité.",
    span: "md:col-span-1",
    accent: "amber",
  },
  {
    title: "Gestion d'entreprise",
    body: "Solutions ERP, BPM et GED pour couvrir les fonctions essentielles de votre entreprise et fiabiliser vos processus métiers.",
    span: "md:col-span-2",
    accent: "teal",
  },
  {
    title: "Analytiques & Data",
    body: "Collecte, gouvernance et exploitation de vos données grâce à la Business Intelligence, au cloud et au Machine Learning.",
    span: "md:col-span-1",
    accent: "saffron",
  },
  {
    title: "Assistance & Support",
    body: "Support et maintenance assurés par une équipe d'experts disponible et réactive, sur les architectures que nous déployons ou auditons.",
    span: "md:col-span-1",
    accent: "amber",
  },
];

export function Services() {
  return (
    <section id="services" className="relative px-6 py-32 md:py-48">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 max-w-3xl">
          <span className="text-xs uppercase tracking-[0.3em] text-teal">
            02 — Nos services
          </span>
          <h2 className="font-display mt-4 text-5xl md:text-7xl leading-[0.95] text-balance">
            Vos projets IT,
            <br />
            <em className="italic text-foreground/70">de bout en bout.</em>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 md:auto-rows-[260px] gap-4">
          {cells.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 60, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 1.2,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              data-cursor="hover"
              className={`glass relative overflow-hidden rounded-3xl p-8 ${c.span} group`}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-80"
                style={{
                  background:
                    c.accent === "teal"
                      ? "var(--teal)"
                      : c.accent === "saffron"
                        ? "var(--saffron)"
                        : "var(--amber)",
                }}
              />
              <div className="relative flex h-full flex-col justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-foreground/60">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-3xl md:text-4xl mb-3">
                    {c.title}
                  </h3>
                  <p className="text-sm text-foreground/70 leading-relaxed max-w-sm">
                    {c.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
