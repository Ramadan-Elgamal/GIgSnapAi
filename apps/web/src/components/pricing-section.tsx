"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="w-full bg-[var(--color-paper)] text-[var(--color-ink)] py-32 border-t border-[var(--color-rule)]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left: Editorial ROI Statement */}
          <div className="flex flex-col items-start pr-0 lg:pr-16">
            <h2 className="font-display text-5xl md:text-6xl font-medium tracking-tight leading-[1.1] mb-8">
              One flat fee. <br/>
              Infinite scale.
            </h2>
            <p className="text-xl md:text-2xl text-[var(--color-ink-2)] leading-relaxed mb-12 font-light">
              We ditched the complex tier limits. You get full access to the rendering engine, unlimited API calls, and dedicated pipeline tracking for a single, predictable price.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full border-t border-[var(--color-rule)] pt-8">
              <div className="flex flex-col">
                <span className="text-4xl font-medium tracking-tighter mb-2">2.4x</span>
                <span className="text-sm text-[var(--color-ink-2)] font-medium">Average increase in CTR</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-medium tracking-tighter mb-2">15hrs</span>
                <span className="text-sm text-[var(--color-ink-2)] font-medium">Saved per week</span>
              </div>
            </div>
          </div>

          {/* Right: Dual-pane interactive pricing block */}
          <div className="w-full max-w-xl mx-auto lg:ml-auto">
            <div className="flex flex-col rounded-[2rem] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-8 md:p-12 shadow-2xl relative">
              
              {/* Toggle */}
              <div className="flex items-center gap-4 bg-[var(--color-paper)] p-1.5 rounded-full w-fit mb-12 border border-[var(--color-rule)]">
                <button 
                  onClick={() => setIsAnnual(false)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${!isAnnual ? 'bg-[var(--color-ink)] text-[var(--color-paper)] shadow-md' : 'text-[var(--color-ink-2)] hover:text-[var(--color-ink)]'}`}
                >
                  Monthly
                </button>
                <button 
                  onClick={() => setIsAnnual(true)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${isAnnual ? 'bg-[var(--color-ink)] text-[var(--color-paper)] shadow-md' : 'text-[var(--color-ink-2)] hover:text-[var(--color-ink)]'}`}
                >
                  Annually <span className="ml-1 text-[var(--color-paper)]/50">-20%</span>
                </button>
              </div>

              {/* Price Display */}
              <div className="flex items-end gap-2 mb-8 border-b border-[var(--color-rule)] pb-8">
                <span className="text-7xl font-medium tracking-tighter leading-none">${isAnnual ? '29' : '39'}</span>
                <span className="text-lg text-[var(--color-ink-2)] mb-2 font-medium">/ month</span>
              </div>

              {/* Feature List */}
              <ul className="flex flex-col gap-5 mb-12">
                {["Unlimited AI thumbnail generations", "Access to the Style Recreator API", "Client pipeline tracking dashboard", "Dedicated support channel"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-4 text-lg font-medium text-[var(--color-ink)]/90">
                    <Check className="w-5 h-5 text-[var(--color-ink)] shrink-0" strokeWidth={3} />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Massive Buy Button */}
              <button className="w-full rounded-2xl bg-[var(--color-ink)] py-5 text-lg font-medium text-[var(--color-paper)] transition-all hover:bg-[var(--color-ink)]/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-ink)] shadow-xl">
                Get GigSnap Pro &rarr;
              </button>
              
              <p className="text-center text-sm text-[var(--color-ink-2)] mt-6">
                Cancel anytime. No credit card required for trial.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
