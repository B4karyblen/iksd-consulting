import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { label: "Expertise", href: "#expertise", id: "expertise" },
  { label: "Services", href: "#services", id: "services" },
  { label: "À propos", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [shrunk, setShrunk] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  useMotionValueEvent(scrollY, "change", (v) => setShrunk(v > 40));

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(94%,1100px)]"
    >
      <motion.nav
        animate={{
          paddingTop: shrunk ? 8 : 18,
          paddingBottom: shrunk ? 8 : 18,
          paddingLeft: shrunk ? 14 : 26,
          paddingRight: shrunk ? 14 : 26,
        }}
        // backdrop-filter is deliberately left to the static `.glass` class:
        // animating the blur radius makes the compositor re-blur everything
        // behind the bar on every frame of the transition.
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="glass flex items-center justify-between rounded-full"
      >
        <a href="#top" data-cursor="hover" className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-teal shadow-[0_0_20px_var(--teal)]" />
          <motion.span
            animate={{ fontSize: shrunk ? "1.05rem" : "1.25rem" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display tracking-tight"
          >
            IKSD&nbsp;/&nbsp;Consulting
          </motion.span>
        </a>
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.href} className="relative">
                <a
                  href={l.href}
                  data-cursor="hover"
                  className={`relative z-10 block rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? "text-background"
                      : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  {l.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-bone"
                  />
                )}
              </li>
            );
          })}
        </ul>
        <a
          href="#contact"
          data-cursor="hover"
          className="rounded-full bg-bone px-4 py-2 text-xs font-medium uppercase tracking-wider text-background hover:bg-saffron transition-colors"
        >
          Démarrer un projet
        </a>
      </motion.nav>
    </motion.header>
  );
}
