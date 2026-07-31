import { motion, useScroll, useTransform } from "framer-motion";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { MagneticButton } from "../MagneticButton";

// three + drei is ~1.1MB of JS for a decorative shape. Splitting it out keeps
// it off the critical path so the hero copy paints without waiting on WebGL.
const HeroCanvas = lazy(() =>
  import("../HeroCanvas").then((m) => ({ default: m.HeroCanvas })),
);

/**
 * Loads the WebGL hero only where it won't hurt: skips reduced-motion users,
 * small screens and low-core devices, and waits for an idle moment so the
 * canvas never competes with first paint.
 */
function useHeroCanvasEnabled() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const smallScreen = window.matchMedia("(max-width: 768px)").matches;
    const cores = navigator.hardwareConcurrency ?? 8;
    if (reducedMotion || smallScreen || cores <= 4) return;

    const start = () => setEnabled(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(start, 300);
    return () => window.clearTimeout(id);
  }, []);

  return enabled;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  const canvasEnabled = useHeroCanvasEnabled();
  const [inView, setInView] = useState(true);

  // Stop driving the render loop once the hero leaves the screen — otherwise it
  // keeps drawing at 60fps behind five other sections.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden grain"
    >
      {/* Aurora gradient backdrop */}
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-aurora)" }}
      />
      {/* 3D canvas */}
      <div className="absolute inset-0 -z-10">
        {canvasEnabled && (
          <Suspense fallback={null}>
            <HeroCanvas active={inView} />
          </Suspense>
        )}
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="glass-light mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] text-foreground/80"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
          Entreprise de Services du Numérique · Mali · Est. 2014
        </motion.span>

        <h1 className="font-display text-balance text-[clamp(3rem,11vw,11rem)] leading-[0.92] text-bone">
          <Word delay={0.5}>Conseil &</Word>{" "}
          <Word delay={0.7}>
            <em className="italic text-teal">stratégie IT</em>
          </Word>
          <br />
          <Word delay={0.9}>en management</Word>{" "}
          <Word delay={1.1}>
            <em className="italic text-saffron">d'organisation.</em>
          </Word>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-balance text-base md:text-lg text-foreground/75 leading-relaxed"
        >
          IKSD Consulting accompagne les entreprises dans leur transformation
          digitale — solutions IT, open source, et expertise au service de vos
          ambitions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton variant="primary" as="a" href="#services">
            Nos solutions
          </MagneticButton>
          <MagneticButton variant="ghost" as="a" href="#contact">
            Démarrer un projet
          </MagneticButton>
        </motion.div>

      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-foreground/60"
      >
        <span>Défiler</span>
        <span className="block h-10 w-px bg-gradient-to-b from-foreground/60 to-transparent" />
      </motion.div>
    </section>
  );
}

function Word({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: "0.6em", filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
}
