"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function TestimonialsSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".testimonial-card", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out",
    });
  }, { scope: container });

  return (
    <section id="testimonials" ref={container} className="w-full border-t border-[var(--color-rule)] py-24">
      <div className="mx-auto w-11/12 max-w-6xl">
        <h2 className="mb-16 text-center font-display text-4xl font-medium tracking-tight">
          Freelancers are crushing it.
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { name: "Sarah K.", role: "SEO Specialist, Fiverr", quote: "My CTR doubled in a week. I used to spend hours on Canva, now GigSnap AI does it in 30 seconds." },
            { name: "Ahmed M.", role: "Web Developer, Upwork", quote: "The platform adaptability feature is a lifesaver. I generated my portfolio thumbnails once and exported them for 3 different sites perfectly." },
            { name: "Elena R.", role: "Copywriter, PeoplePerHour", quote: "I'm not a designer. My previous thumbnails looked like cheap stock photos. Now they look like I paid a professional agency." }
          ].map((t, i) => (
            <div key={i} className="testimonial-card flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-rule)] p-8">
              <p className="mb-8 text-lg font-medium">"{t.quote}"</p>
              <div>
                <p className="font-display font-medium">{t.name}</p>
                <p className="font-mono text-xs text-[var(--color-ink-2)]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
