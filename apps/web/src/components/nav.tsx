"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Nav() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-[var(--color-rule)] bg-[var(--color-paper)]/80 backdrop-blur-xl px-6 py-3 flex items-center justify-between w-[90%] max-w-4xl shadow-2xl transition-all duration-300">
      
      <Link 
        href="/" 
        className="font-display font-bold tracking-tight text-2xl text-[var(--color-ink)] hover:opacity-70 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink)] rounded-md px-2"
      >
        GigSnap
      </Link>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--color-ink-2)]">
        <Link 
          href="#features" 
          className="hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:text-[var(--color-ink)] focus-visible:underline underline-offset-4"
        >
          Features
        </Link>
        <Link 
          href="#testimonials" 
          className="hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:text-[var(--color-ink)] focus-visible:underline underline-offset-4"
        >
          Testimonials
        </Link>
        <Link 
          href="#pricing" 
          className="hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:text-[var(--color-ink)] focus-visible:underline underline-offset-4"
        >
          Pricing
        </Link>
      </div>

      <button className="flex items-center gap-2 rounded-full bg-[var(--color-ink)] text-[var(--color-paper)] px-6 py-2.5 text-sm font-medium transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-ink)]">
        Get Started <ArrowRight className="w-4 h-4 hidden sm:block" />
      </button>

    </nav>
  );
}
