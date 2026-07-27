"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const steps = [
  {
    number: "01",
    title: "Connect Your Data",
    description: "Seamlessly integrate your existing tools like Jira, Slack, and Notion with one click. GigSnap AI automatically ingests and securely encrypts your historical data.",
  },
  {
    number: "02",
    title: "AI Analysis Engine",
    description: "Our proprietary AI models analyze communication patterns, task completion rates, and project milestones to generate predictive insights and smart talking points.",
  },
  {
    number: "03",
    title: "Act & Improve",
    description: "Deploy personalized feedback, generate breathtaking portfolio thumbnails, and automate your 1-on-1 scheduling based on real-time team health metrics.",
  }
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Animate the vertical line drawing down as you scroll
    gsap.to(lineRef.current, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
        end: "bottom 80%",
        scrub: 0.5,
      }
    });

    // Fade and slide in the steps as they enter
    const stepElements = gsap.utils.toArray<HTMLElement>(".step-item");
    stepElements.forEach((step, i) => {
      
      // Animate the glowing dot
      const dot = step.querySelector(".step-dot");
      gsap.fromTo(dot, 
        { scale: 0, opacity: 0 }, 
        {
          scale: 1, 
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: step,
            start: "top 70%",
          }
        }
      );

      // Animate the content
      const content = step.querySelector(".step-content");
      gsap.fromTo(content,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: step,
            start: "top 70%",
          }
        }
      );
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] py-24 md:py-32 relative overflow-hidden">
      
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 1.5px 1.5px, var(--color-paper) 1.5px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      
      <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
        
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full border border-[var(--color-rule)] text-sm mb-6 bg-[var(--color-paper)]/5 font-medium tracking-wide">
            How It Works
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-[4rem] font-medium tracking-tight leading-[1.1] mb-6">
            Intelligent automation in three steps.
          </h2>
          <p className="text-xl text-[var(--color-paper)]/70">
            From raw data to actionable insights without lifting a finger.
          </p>
        </div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto pl-8 md:pl-0">
          
          {/* The Track (Background Line) */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-[var(--color-rule)] opacity-50 md:-translate-x-1/2" />
          
          {/* The Progress Line (Foreground Line) */}
          <div 
            ref={lineRef}
            className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-[var(--color-paper)] md:-translate-x-1/2 origin-top shadow-[0_0_15px_rgba(255,255,255,0.5)]" 
            style={{ transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-24 py-12 relative z-10">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className={`step-item flex flex-col md:flex-row items-start md:items-center w-full ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  
                  {/* Left (or Right) Content Spacer */}
                  <div className="hidden md:block w-1/2" />

                  {/* Center Dot Node */}
                  <div className="absolute left-[39px] md:left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12">
                    <div className="step-dot w-4 h-4 rounded-full bg-[var(--color-paper)] shadow-[0_0_20px_rgba(255,255,255,0.8)] border-[4px] border-[var(--color-ink)]" />
                  </div>

                  {/* Content Box */}
                  <div className={`step-content w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                    <div className="inline-block text-[var(--color-paper)]/40 font-display text-2xl font-bold mb-4 tracking-wider">
                      {step.number}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-medium tracking-tight mb-4 text-[var(--color-paper)]">
                      {step.title}
                    </h3>
                    <p className="text-lg text-[var(--color-paper)]/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
