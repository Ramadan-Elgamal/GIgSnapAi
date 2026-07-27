"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function FeaturesSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray(".feature-card");
    cards.forEach((card: any) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    });
  }, { scope: container });

  return (
    <section id="features" ref={container} className="w-full border-t border-[var(--color-rule)] py-24">
      <div className="mx-auto w-11/12 max-w-6xl">
        <h2 className="mb-16 text-center font-display text-4xl font-medium tracking-tight md:text-5xl">
          Everything you need for the perfect gig.
        </h2>
        
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-2">
          {/* Feature 1: Prompt to Thumbnail (Wide) */}
          <div className="feature-card col-span-1 flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] md:col-span-2">
            <div className="p-8 pb-0">
              <h3 className="mb-2 font-display text-2xl font-medium">Prompt-to-Thumbnail</h3>
              <p className="text-[var(--color-ink-2)]">Just type what you need. Our AI understands gig-economy specific SEO and layouts to generate the perfect image in seconds.</p>
            </div>
            <div className="p-8">
              <Image src="/feature-prompt.png" alt="Prompt" width={1024} height={1024} className="w-full h-64 object-cover rounded-xl" />
            </div>
          </div>

          {/* Feature 2: Platform Adaptability (Tall) */}
          <div className="feature-card col-span-1 flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] md:row-span-2">
            <div className="p-8 pb-0">
              <h3 className="mb-2 font-display text-2xl font-medium">Platform Adaptability</h3>
              <p className="text-[var(--color-ink-2)]">Fiverr needs 1280x769. Upwork needs 4:3. One click and your thumbnail is perfectly cropped for every platform.</p>
            </div>
            <div className="p-8">
              <Image src="/feature-adapt.png" alt="Adapt" width={1024} height={1024} className="w-full h-80 object-cover rounded-xl" />
            </div>
          </div>

          {/* Feature 3: Style Recreator (Square) */}
          <div className="feature-card col-span-1 flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-paper-2)]">
            <div className="p-6 pb-0">
              <h3 className="mb-2 font-display text-xl font-medium">Style Recreator</h3>
              <p className="text-sm text-[var(--color-ink-2)]">Drop in a competitor's thumbnail and generate a highly differentiated, superior variation.</p>
            </div>
            <div className="p-6">
              <Image src="/feature-style.png" alt="Style Recreator" width={1024} height={1024} className="w-full h-48 object-cover rounded-xl" />
            </div>
          </div>

          {/* Feature 4: Plain Text Editing (Square) */}
          <div className="feature-card col-span-1 flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-paper-2)]">
            <div className="p-6 pb-0">
              <h3 className="mb-2 font-display text-xl font-medium">Plain Text Editing</h3>
              <p className="text-sm text-[var(--color-ink-2)]">No complex layers. Just tell the AI "Make the text larger" or "Change the background to blue".</p>
            </div>
            <div className="p-6">
              <Image src="/feature-edit.png" alt="Edit" width={1024} height={1024} className="w-full h-48 object-cover rounded-xl" />
            </div>
          </div>
        </div>

        {/* Feature 5: Face Swap (Wide) - separate row */}
        <div className="feature-card mt-6 flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] md:flex-row">
           <div className="flex flex-col justify-center p-8 md:w-1/2">
              <h3 className="mb-2 font-display text-2xl font-medium">Face Swap & Consistency</h3>
              <p className="text-[var(--color-ink-2)]">Maintain a professional, consistent personal brand across all your gigs. Apply your face to high-quality corporate or creative bodies instantly.</p>
            </div>
            <div className="md:w-1/2">
              <Image src="/feature-faceswap.png" alt="Face Swap" width={1024} height={1024} className="w-full h-64 object-cover md:h-full" />
            </div>
        </div>
      </div>
    </section>
  );
}
