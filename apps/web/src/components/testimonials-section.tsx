"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { Caveat } from "next/font/google";

// Initialize handwriting font
const caveat = Caveat({ subsets: ["latin"], weight: "500" });

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const testimonials = [
  {
    quote: "We had a 100% completion rate on our performance review cycle in January. I think that's a testament to how easy GigSnap AI is to use.",
    name: "Caroline O'Dowd",
    role: "Chief People Officer at Openmind"
  },
  {
    quote: "GigSnap AI is now our one-stop platform for one-to-one meetings, goal setting and career development.",
    name: "Niamh O'Connor",
    role: "Head of Culture and Engagement at CPL"
  },
  {
    quote: "GigSnap AI has definitely changed the culture in terms of our engagement, our performance and how we communicate.",
    name: "Keith Moran",
    role: "Chief Executive Officer at SL Controls"
  },
  {
    quote: "The platform adaptability feature is a lifesaver. I generated my portfolio thumbnails once and exported them for 3 different sites perfectly.",
    name: "Ahmed M.",
    role: "Web Developer, Upwork"
  }
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // Removed entrance animation that was causing opacity=0 stuck state

  return (
    <section ref={sectionRef} className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] relative py-16 md:py-24 flex flex-col justify-center">
      {/* Dark background pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle at 1.5px 1.5px, var(--color-paper) 1.5px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      
      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 md:px-8">
        {/* Header content */}
        <div className="mb-12 md:mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full border border-[var(--color-rule)] text-sm mb-6 bg-[var(--color-paper)]/5 font-medium tracking-wide">
            Customers
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight max-w-3xl leading-[1.1]">
              Meet the teams using GigSnap to boost retention, engagement and productivity.
            </h2>
            <button className="flex shrink-0 items-center gap-2 rounded-full border border-[var(--color-paper)] px-6 py-3 text-sm font-medium hover:bg-[var(--color-paper)] hover:text-[var(--color-ink)] transition-colors">
              See all stories <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Accordion Container */}
        <div className="flex flex-col md:flex-row w-full h-[550px] md:h-[450px] gap-3 md:gap-4">
          {testimonials.map((t, i) => {
            const isActive = activeIndex === i;
            return (
              <div 
                key={i}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
                className={[
                  "accordion-panel group relative flex flex-col justify-between overflow-hidden rounded-2xl md:rounded-3xl border border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)] cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
                  isActive ? "flex-[5] shadow-2xl bg-[var(--color-paper)]" : "flex-[1] opacity-60 hover:opacity-100 bg-[var(--color-paper-2)]"
                ].join(" ")}
              >
                {/* Active Content */}
                <div 
                  className={[
                    "absolute inset-0 flex flex-col justify-between p-6 md:p-10 transition-opacity duration-700 delay-150",
                    isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                  ].join(" ")}
                >
                  <p className="text-lg md:text-xl lg:text-2xl font-medium leading-relaxed max-w-2xl text-[var(--color-ink)]/90 md:mt-2">
                    "{t.quote}"
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto pt-6">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-ink)]/5 border border-[var(--color-rule)] flex items-center justify-center font-bold text-[var(--color-ink)] text-lg shrink-0">
                      {t.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-3xl text-[var(--color-ink)] whitespace-nowrap ${caveat.className}`}>{t.name}</p>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-2)] truncate mt-1">{t.role}</p>
                    </div>
                  </div>
                </div>

                {/* Inactive Vertical Title (Desktop Only) */}
                <div 
                  className={[
                    "absolute inset-0 hidden md:flex flex-col items-center justify-end pb-12 transition-opacity duration-300",
                    isActive ? "opacity-0 pointer-events-none" : "opacity-100"
                  ].join(" ")}
                >
                   <div className="w-14 h-14 rounded-full bg-[var(--color-paper)] border border-[var(--color-rule)] flex items-center justify-center font-bold text-[var(--color-ink)] mb-8 shrink-0">
                      {t.name.charAt(0)}
                   </div>
                   <div className="-rotate-180" style={{ writingMode: 'vertical-rl' }}>
                      <p className="text-lg font-medium tracking-widest text-[var(--color-ink)] whitespace-nowrap uppercase">
                        {t.name}
                      </p>
                   </div>
                </div>

                 {/* Inactive Horizontal Title (Mobile Only) */}
                <div 
                  className={[
                    "absolute inset-0 flex md:hidden items-center justify-between px-6 transition-opacity duration-300",
                    isActive ? "opacity-0 pointer-events-none" : "opacity-100"
                  ].join(" ")}
                >
                   <p className="text-lg font-medium text-[var(--color-ink)]">
                      {t.name}
                   </p>
                   <div className="w-10 h-10 rounded-full bg-[var(--color-paper)] border border-[var(--color-rule)] flex items-center justify-center font-bold text-[var(--color-ink)] text-sm shrink-0">
                      {t.name.charAt(0)}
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
