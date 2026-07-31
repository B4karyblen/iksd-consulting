import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../Reveal";

const projects = [
  {
    n: "01",
    client: "Helios Labs",
    title: "Light, encoded.",
    tag: "Brand · Motion · Web",
    bg: "linear-gradient(135deg, #0c7d84 0%, #035257 100%)",
    accent: "#fff3ca",
  },
  {
    n: "02",
    client: "Northwind",
    title: "A new altitude for cargo.",
    tag: "Identity · 3D",
    bg: "linear-gradient(135deg, #253135 0%, #0a0f12 100%)",
    accent: "#f5a83f",
  },
  {
    n: "03",
    client: "Atelier Sora",
    title: "Couture, in code.",
    tag: "Editorial · Engineering",
    bg: "linear-gradient(135deg, #fbf8f3 0%, #ece5d6 100%)",
    accent: "#0c7d84",
    light: true,
  },
  {
    n: "04",
    client: "Pulse Health",
    title: "Care, made tangible.",
    tag: "Product · Brand",
    bg: "linear-gradient(135deg, #035257 0%, #0c7d84 100%)",
    accent: "#fff3ca",
  },
];

export function CaseStudies() {
  return (
    <section id="work" className="relative px-6 pt-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 max-w-3xl">
          <span className="text-xs uppercase tracking-[0.3em] text-teal">
            01 — Selected Work
          </span>
          <h2 className="font-display mt-4 text-5xl md:text-7xl leading-[0.95] text-balance">
            Studies in
            <br />
            <em className="italic text-foreground/70">deliberate craft.</em>
          </h2>
        </Reveal>
      </div>

      <div className="relative">
        {projects.map((p, i) => (
          <StickyCard key={p.n} project={p} index={i} total={projects.length} />
        ))}
      </div>
    </section>
  );
}

function StickyCard({
  project,
  index,
  total,
}: {
  project: (typeof projects)[number];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const opacity = useTransform(scrollYProgress, [0.6, 1], [1, 0.4]);

  const top = `calc(8vh + ${index * 24}px)`;

  return (
    <div ref={ref} className="sticky px-4 md:px-8 mb-8" style={{ top }}>
      <motion.div
        style={{ scale, opacity, background: project.bg }}
        className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-[2rem] md:rounded-[3rem] border border-border/40 shadow-2xl"
      >
        <div className="grid md:grid-cols-2 gap-8 p-8 md:p-16 min-h-[70vh] md:min-h-[80vh]">
          <div
            className={`flex flex-col justify-between ${project.light ? "text-[#1a1a1a]" : "text-bone"}`}
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] opacity-70">
              <span>{project.n}</span>
              <span className="h-px w-8 bg-current" />
              <span>{project.client}</span>
            </div>

            <div>
              <h3 className="font-display text-4xl md:text-7xl leading-[0.95] text-balance">
                {project.title}
              </h3>
              <p className="mt-6 text-sm uppercase tracking-[0.25em] opacity-70">
                {project.tag}
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <ProjectGlyph color={project.accent} light={project.light} />
            <div
              className={`absolute bottom-0 right-0 text-[10rem] md:text-[16rem] font-display leading-none opacity-10 ${project.light ? "text-[#1a1a1a]" : "text-bone"}`}
            >
              {project.n}
            </div>
            <span className="sr-only">{`Case ${index + 1} of ${total}`}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProjectGlyph({ color, light }: { color: string; light?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-3/4 h-auto"
      aria-hidden
    >
      <defs>
        <linearGradient id={`g-${color}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <motion.circle
        cx="200"
        cy="200"
        r="160"
        fill="none"
        stroke={light ? "#0c7d84" : "rgba(255,255,255,0.15)"}
        strokeWidth="1"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "200px 200px" }}
      />
      <motion.path
        d="M120 200 Q200 80 280 200 T440 200"
        fill="none"
        stroke={`url(#g-${color})`}
        strokeWidth="3"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="200"
        cy="200"
        r="80"
        fill={`url(#g-${color})`}
        animate={{ scale: [0.9, 1.05, 0.9] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "200px 200px" }}
      />
    </svg>
  );
}
