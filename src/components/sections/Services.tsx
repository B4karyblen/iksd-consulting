import { motion } from "framer-motion";
import { Reveal } from "../Reveal";

const cells = [
  {
    title: "Brand Systems",
    body: "Identity, voice, and design systems that scale across every surface.",
    span: "md:col-span-2 md:row-span-2",
    accent: "teal",
  },
  {
    title: "Motion",
    body: "Choreographed transitions that turn interfaces into stories.",
    span: "md:col-span-1",
    accent: "saffron",
  },
  {
    title: "3D & WebGL",
    body: "Real-time experiences with shaders, particles and physical materials.",
    span: "md:col-span-1",
    accent: "amber",
  },
  {
    title: "Web Engineering",
    body: "Performant, type-safe React, edge runtimes, sub-second LCP.",
    span: "md:col-span-2",
    accent: "teal",
  },
  {
    title: "Art Direction",
    body: "Photography, typography and editorial structure.",
    span: "md:col-span-1",
    accent: "saffron",
  },
];

export function Services() {
  return (
    <section id="services" className="relative px-6 py-32 md:py-48">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 max-w-3xl">
          <span className="text-xs uppercase tracking-[0.3em] text-teal">
            02 — Capabilities
          </span>
          <h2 className="font-display mt-4 text-5xl md:text-7xl leading-[0.95] text-balance">
            A full studio,
            <br />
            <em className="italic text-foreground/70">end to end.</em>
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
