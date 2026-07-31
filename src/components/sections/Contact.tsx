import { Reveal } from "../Reveal";
import { MagneticButton } from "../MagneticButton";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative px-6 py-32 md:py-48 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60"
        style={{ background: "var(--gradient-aurora)" }}
      />
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-teal">
            04 — Let's begin
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-6 text-[clamp(3rem,9vw,8rem)] leading-[0.92] text-balance">
            Have an idea
            <br />
            <em className="italic text-saffron">worth obsessing over?</em>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 mx-auto max-w-xl text-base md:text-lg text-foreground/75 leading-relaxed">
            We're booking projects for the next quarter. Tell us about the work
            — we usually reply within a day.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              variant="primary"
              as="a"
              href="mailto:hello@aurora.studio"
            >
              hello@aurora.studio
            </MagneticButton>
            <MagneticButton variant="ghost" as="a" href="#top">
              Back to top
            </MagneticButton>
          </div>
        </Reveal>
      </div>

      <footer className="mt-32 border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.25em] text-foreground/55">
        <span>© 2026 Aurora Studio</span>
        <span>Designed & engineered in motion</span>
      </footer>
    </section>
  );
}
