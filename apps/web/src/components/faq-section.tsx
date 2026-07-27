"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How long does setup take?",
    answer: "You can be fully integrated with Slack, Jira, and Notion in under 5 minutes. Our onboarding wizard handles the data mapping automatically, so you don't need any engineering support."
  },
  {
    question: "Is my team's data secure?",
    answer: "Absolutely. We use enterprise-grade end-to-end encryption. Your historical communication and project data is anonymized and never used to train public or global AI models."
  },
  {
    question: "Can I use GigSnap if I'm a freelancer?",
    answer: "Yes! GigSnap has a dedicated freelancer mode tailored for generating stunning portfolio thumbnails in seconds, parsing job proposals, and tracking your entire client pipeline."
  },
  {
    question: "Do you offer a free trial?",
    answer: "We offer a fully-featured 14-day free trial on our Premium plan, no credit card required. After that, you can choose to upgrade or seamlessly downgrade to our basic tier."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="w-full bg-[var(--color-paper)] text-[var(--color-ink)] py-24 md:py-32 relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--color-ink)]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-block px-4 py-1.5 rounded-full border border-[var(--color-rule)] text-sm mb-6 bg-[var(--color-ink)]/5 font-medium tracking-wide">
            FAQ
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]">
            Common questions.
          </h2>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col border-t border-[var(--color-rule)]">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={i} className="border-b border-[var(--color-rule)]">
                <button
                  onClick={() => toggle(i)}
                  className="w-full py-8 flex items-center justify-between text-left group focus:outline-none focus-visible:bg-[var(--color-ink)]/5 transition-colors"
                >
                  <h3 className={[
                    "text-xl md:text-2xl font-medium tracking-tight transition-colors duration-300",
                    isOpen ? "text-[var(--color-ink)]" : "text-[var(--color-ink)]/80 group-hover:text-[var(--color-ink)]"
                  ].join(" ")}>
                    {faq.question}
                  </h3>
                  <div className={[
                    "w-10 h-10 rounded-full border border-[var(--color-rule)] flex items-center justify-center shrink-0 transition-all duration-300",
                    isOpen ? "bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)] rotate-180" : "bg-[var(--color-paper)] text-[var(--color-ink)] group-hover:bg-[var(--color-ink)]/5"
                  ].join(" ")}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                
                {/* CSS Grid Accordion Trick */}
                <div 
                  className={[
                    "grid transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
                    isOpen ? "grid-rows-[1fr] opacity-100 mb-8" : "grid-rows-[0fr] opacity-0 mb-0"
                  ].join(" ")}
                >
                  <div className="overflow-hidden">
                    <p className="text-lg md:text-xl text-[var(--color-ink-2)] leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
