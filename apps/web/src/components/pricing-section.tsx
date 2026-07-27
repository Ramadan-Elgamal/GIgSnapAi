import { Check } from "lucide-react";

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full border-t border-[var(--color-rule)] py-24">
      <div className="mx-auto w-11/12 max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-display text-4xl font-medium tracking-tight">Simple, transparent pricing.</h2>
          <p className="text-[var(--color-ink-2)]">Invest in your gig's conversion rate.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Essential */}
          <div className="flex flex-col rounded-[var(--radius-card)] border border-[var(--color-rule)] p-8">
            <h3 className="font-display text-xl font-medium">Essential</h3>
            <div className="my-6">
              <span className="text-4xl font-bold">$10</span><span className="text-[var(--color-ink-2)]">/mo</span>
            </div>
            <ul className="mb-8 flex flex-col gap-4 text-sm text-[var(--color-ink-2)] flex-1">
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> 400 credits/mo</li>
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> Standard generations</li>
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> Email support</li>
            </ul>
            <button className="w-full rounded-[var(--radius-pill)] border border-[var(--color-rule)] py-3 font-medium transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]">
              Choose Essential
            </button>
          </div>

          {/* Premium */}
          <div className="relative flex flex-col rounded-[var(--radius-card)] border-2 border-[var(--color-accent)] bg-[var(--color-paper-2)] p-8 shadow-[0_0_40px_-10px_var(--color-accent)]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-accent)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-paper)]">
              Most Popular
            </div>
            <h3 className="font-display text-xl font-medium">Premium</h3>
            <div className="my-6">
              <span className="text-4xl font-bold">$20</span><span className="text-[var(--color-ink-2)]">/mo</span>
            </div>
            <ul className="mb-8 flex flex-col gap-4 text-sm text-[var(--color-ink-2)] flex-1">
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> 1000 credits/mo</li>
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> Platform Adaptability</li>
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> Style Recreator</li>
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> Priority support</li>
            </ul>
            <button className="w-full rounded-[var(--radius-pill)] bg-[var(--color-ink)] py-3 font-medium text-[var(--color-paper)] transition-transform hover:scale-[1.02]">
              Choose Premium
            </button>
          </div>

          {/* Ultimate */}
          <div className="flex flex-col rounded-[var(--radius-card)] border border-[var(--color-rule)] p-8">
            <h3 className="font-display text-xl font-medium">Ultimate</h3>
            <div className="my-6">
              <span className="text-4xl font-bold">$40</span><span className="text-[var(--color-ink-2)]">/mo</span>
            </div>
            <ul className="mb-8 flex flex-col gap-4 text-sm text-[var(--color-ink-2)] flex-1">
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> 3000 credits/mo</li>
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> Face Swap & Consistency</li>
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> API Access</li>
              <li className="flex items-center gap-3"><Check className="h-4 w-4 text-[var(--color-accent)]" /> Dedicated manager</li>
            </ul>
            <button className="w-full rounded-[var(--radius-pill)] border border-[var(--color-rule)] py-3 font-medium transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]">
              Choose Ultimate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
