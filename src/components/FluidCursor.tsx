import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function FluidCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "hover">("default");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    setEnabled(true);

    let frame = 0;
    let lastTarget: Element | null = null;

    const move = (e: MouseEvent) => {
      // Motion values write straight to the DOM without a React render, so the
      // position itself is cheap to update on every event.
      x.set(e.clientX);
      y.set(e.clientY);

      // The hover test walks the DOM tree, so only re-run it when the pointer
      // actually crosses onto a different element — and at most once a frame.
      const el = e.target as Element | null;
      if (el === lastTarget) return;
      lastTarget = el;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const interactive = lastTarget?.closest(
          "a, button, [data-cursor='hover'], img, [role='button']",
        );
        const next = interactive ? "hover" : "default";
        setVariant((prev) => (prev === next ? prev : next));
      });
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] h-2 w-2 rounded-full bg-bone mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[199] rounded-full border border-bone/40 mix-blend-difference"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: variant === "hover" ? 64 : 32,
          height: variant === "hover" ? 64 : 32,
          backgroundColor:
            variant === "hover"
              ? "rgba(245, 240, 220, 0.95)"
              : "rgba(245, 240, 220, 0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </>
  );
}
