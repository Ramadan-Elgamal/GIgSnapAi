"use client";

import { useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import PatternBackground from "./pattern-background";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export default function HeroSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Hero Elements Animation
    gsap.from(".hero-elem", {
      y: 40,
      opacity: 0,
      duration: 1.0,
      stagger: 0.1,
      ease: "power3.out",
    });
    
    // Demo Image Reveal
    gsap.from(".hero-demo", {
      y: 80,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.3,
    });
  }, { scope: container });

  return (
    <PatternBackground className="w-full">
      <div ref={container} className="w-full">
        {/* --- Redesigned Hero --- */}
      <section className="flex w-full flex-col items-center pt-40 pb-16 text-center">
        <div className="mx-auto flex w-11/12 max-w-4xl flex-col items-center">
          <h1 className="hero-elem font-display text-5xl font-medium tracking-tight md:text-7xl lg:text-[5.5rem] leading-[1.1] bg-gradient-to-br from-[var(--color-ink)] to-[#888888] bg-clip-text text-transparent pb-2">
            The complete AI thumbnail generator
          </h1>
          <p className="hero-elem mt-6 max-w-2xl text-lg text-[var(--color-ink-2)] md:text-xl">
            Launch a thumbnail, get clicks, and grow your gig faster with AI. High-converting designs in 30 seconds.
                </p>
          
          <div className="hero-elem mt-10 w-full max-w-2xl">
            <div className="relative flex w-full flex-col items-start justify-between rounded-[20px] bg-[var(--color-paper-2)] p-4 shadow-xl border border-[var(--color-rule)] text-left">
                <input 
                  type="text" 
                placeholder="What gig are you building a thumbnail for?" 
                className="w-full bg-transparent px-4 py-4 text-lg outline-none placeholder:text-[var(--color-ink-2)]"
              />
              <div className="mt-4 flex w-full items-center justify-between px-2">
                <div className="text-[var(--color-ink-2)]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
                </div>
                <button className="rounded-pill bg-[var(--color-ink)] px-6 py-2.5 text-sm font-medium text-[var(--color-paper)] transition-transform hover:scale-105 active:scale-95">
                  Start for free &rarr;
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-2 text-sm text-[var(--color-ink-2)] sm:flex-row sm:gap-4">
              <div className="flex items-center gap-1 text-[#00b67a]">
                <Check className="h-4 w-4 stroke-[3]" />
                <Check className="h-4 w-4 stroke-[3]" />
                <Check className="h-4 w-4 stroke-[3]" />
                <Check className="h-4 w-4 stroke-[3]" />
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <p>4.8 Stars on Trustpilot <span className="mx-2 hidden sm:inline">&bull;</span> Trusted by top-rated sellers</p>
            </div>
          </div>
        </div>
      </section>
          
      {/* --- Product Demo Image --- */}
      <section className="w-full pb-24">
        <div className="hero-demo mx-auto w-11/12 max-w-5xl overflow-hidden rounded-[24px] border border-[var(--color-rule)] shadow-2xl">
            <Image 
              src="/hero-demo.png" 
            alt="GigSnap AI Demo Interface" 
            width={1024} 
            height={1024}
            className="w-full aspect-video object-cover"
              priority
            />
          </div>

        </section>
      </div>
    </PatternBackground>
  );
}
