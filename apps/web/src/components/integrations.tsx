"use client";

import { Figma, Github, Slack, Trello, Framer, Codepen, Chrome, Gitlab } from "@thesvg/react";

const integrations = [
  { name: "Figma", icon: Figma },
  { name: "GitHub", icon: Github },
  { name: "Slack", icon: Slack },
  { name: "Trello", icon: Trello },
  { name: "Framer", icon: Framer },
  { name: "CodePen", icon: Codepen },
  { name: "Chrome", icon: Chrome },
  { name: "GitLab", icon: Gitlab },
];

export default function Integrations() {
  // Duplicate array to ensure seamless infinite scroll
  const marqueeItems = [...integrations, ...integrations, ...integrations];

  return (
    <section className="w-full bg-[var(--color-paper)] py-12 md:py-20 relative overflow-hidden border-t border-b border-[var(--color-rule)]">
      
      {/* Inline styles for the marquee animation since we aren't modifying tailwind config directly */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333333%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10 text-center mb-10">
        <h3 className="text-lg md:text-xl font-medium text-[var(--color-ink)]/70 tracking-tight">
          Connects natively with the tools you already love.
        </h3>
      </div>

      {/* Marquee Container with fade edges */}
      <div className="relative w-full overflow-hidden group flex">
        
        {/* Left Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--color-paper)] to-transparent z-10 pointer-events-none" />
        
        {/* Scrolling Track */}
        <div className="flex w-[300%] animate-marquee">
          {marqueeItems.map((item, i) => (
            <div 
              key={i} 
              className="flex w-full items-center justify-center py-2 px-8 md:px-12 hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <div className="flex flex-col items-center gap-3 text-[var(--color-ink)]/40 hover:text-[var(--color-ink)] transition-colors duration-300">
                <item.icon className="w-8 h-8 md:w-12 md:h-12" strokeWidth={1.5} />
                <span className="font-medium text-xs md:text-sm tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--color-paper)] to-transparent z-10 pointer-events-none" />
      
      </div>
    </section>
  );
}
