"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const features = [
  {
    id: "prompt",
    title: "Prompt-to-Thumbnail",
    description: "Just type what you need. Our AI understands gig-economy specific SEO and layouts to generate the perfect image in seconds.",
  },
  {
    id: "adapt",
    title: "Platform Adaptability",
    description: "Fiverr needs 1280x769. Upwork needs 4:3. One click and your thumbnail is perfectly cropped for every platform.",
  },
  {
    id: "style",
    title: "Style Recreator",
    description: "Drop in a competitor's thumbnail and generate a highly differentiated, superior variation.",
  },
  {
    id: "edit",
    title: "Plain Text Editing",
    description: "No complex layers. Just tell the AI \"Make the text larger\" or \"Change the background to blue\".",
  },
  {
    id: "faceswap",
    title: "Face Swap & Consistency",
    description: "Maintain a professional, consistent personal brand across all your gigs. Apply your face to high-quality corporate or creative bodies instantly.",
  }
];

export default function FeaturesSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const rightSections = gsap.utils.toArray<HTMLElement>(".feature-right-block");
      const leftTitles = gsap.utils.toArray<HTMLElement>(".feature-left-title");

      // Set initial state
      gsap.set(leftTitles, { opacity: 0, y: 30 });
      gsap.set(leftTitles[0], { opacity: 1, y: 0 });

      rightSections.forEach((section, index) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => {
            gsap.to(leftTitles, { opacity: 0, y: -30, duration: 0.3, overwrite: "auto" });
            gsap.fromTo(leftTitles[index], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.1, overwrite: "auto" });
          },
          onEnterBack: () => {
            gsap.to(leftTitles, { opacity: 0, y: 30, duration: 0.3, overwrite: "auto" });
            gsap.fromTo(leftTitles[index], { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.1, overwrite: "auto" });
          }
        });
        
        // Add subtle parallax fade to the text content
        const contentContainer = section.querySelector(".feature-content-container");
        if (contentContainer) {
          gsap.fromTo(contentContainer, 
            { y: 60, opacity: 0.2 },
            { 
              y: 0, 
              opacity: 1,
              ease: "power1.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "center center",
                scrub: true
              }
            }
          );
        }
      });
    });

    // Mobile specific fade up
    mm.add("(max-width: 767px)", () => {
      const rightSections = gsap.utils.toArray<HTMLElement>(".feature-right-block");
      rightSections.forEach((section) => {
         gsap.from(section, {
           opacity: 0,
           y: 40,
           duration: 0.8,
           ease: "power2.out",
           scrollTrigger: {
             trigger: section,
             start: "top 85%",
           }
         });
      });
    });

    return () => mm.revert(); 
  }, { scope: container });

  return (
    <section id="features" ref={container} className="w-full bg-[var(--color-paper)] pt-24 pb-16">
      {/* Title above the split section */}
      <div className="mx-auto w-11/12 max-w-6xl pb-16 md:pb-24 border-b border-[var(--color-rule)]">
        <h2 className="font-display text-4xl font-medium tracking-tight md:text-6xl md:text-center">
          Everything you need for the perfect gig.
        </h2>
      </div>

      <div className="mx-auto flex w-11/12 max-w-7xl flex-col md:flex-row relative items-start pt-8">
        
        {/* Left Column (Sticky - Desktop Only) */}
        <div className="hidden md:flex w-5/12 sticky top-0 h-screen flex-col justify-center pr-16 z-10 pointer-events-none">
          <div className="relative h-24 w-full pointer-events-auto">
            {features.map((feature) => (
              <div 
                key={`left-${feature.id}`} 
                className="feature-left-title absolute inset-0 flex flex-col justify-center"
              >
                <h3 className="font-display text-4xl font-medium tracking-tight lg:text-5xl text-[var(--color-ink-2)]">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column (Scrolling blocks - All devices) */}
        <div className="w-full md:w-7/12 flex flex-col pb-32">
          {features.map((feature) => (
            <div 
              key={`right-${feature.id}`} 
              className="feature-right-block w-full min-h-[50vh] md:min-h-[100vh] flex flex-col justify-center py-16 md:py-32"
            >
              {/* Mobile Title (Hidden on Desktop) */}
              <div className="md:hidden mb-6">
                <h3 className="font-display text-3xl font-medium tracking-tight text-[var(--color-ink-2)]">
                  {feature.title}
                </h3>
              </div>

              {/* Text Content (Both) */}
              <div className="feature-content-container max-w-2xl">
                <p className="font-display text-3xl leading-tight tracking-tight md:text-5xl lg:leading-[1.1]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
