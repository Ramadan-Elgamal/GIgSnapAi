import PatternBackground from "./pattern-background";

export default function CTASection() {
  return (
    <PatternBackground className="border-t border-[var(--color-rule)] bg-[var(--color-paper-2)]">
      <section className="w-full py-32 text-center">
        <h2 className="mb-8 font-display text-5xl font-medium tracking-tight">Start generating clicks today.</h2>
        <button className="rounded-[var(--radius-pill)] bg-[var(--color-ink)] px-8 py-4 text-lg font-medium text-[var(--color-paper)] transition-transform hover:scale-105 active:scale-95">
          Get Started for Free
        </button>
      </section>
    </PatternBackground>
  );
}
