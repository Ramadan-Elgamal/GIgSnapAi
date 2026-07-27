import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] pt-32 pb-12 border-t border-[var(--color-rule)]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Statement Hero */}
        <div className="flex flex-col items-center text-center mb-32">
          <h2 className="font-display text-5xl md:text-7xl lg:text-[9rem] font-medium tracking-tight leading-[0.9] mb-8">
            The end of<br/>bad thumbnails.
          </h2>
          <p className="text-xl md:text-3xl text-[var(--color-paper)]/60 max-w-2xl font-light">
            Start converting clicks into paying gigs.
          </p>
        </div>

        {/* Minimal Footer Links */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-[var(--color-paper)]/20 pt-10 gap-6 text-sm text-[var(--color-paper)]/50 font-medium">
          
          <div className="flex items-center gap-6">
            <span className="font-display text-lg text-[var(--color-paper)] tracking-tight">GigSnap AI</span>
            <span>© 2026 All Rights Reserved</span>
          </div>
          
          <div className="flex items-center gap-8">
            <Link 
              href="#" 
              className="group flex items-center gap-1 hover:text-[var(--color-paper)] transition-colors focus-visible:outline-none focus-visible:text-[var(--color-paper)] focus-visible:underline"
            >
              Twitter <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
            </Link>
            <Link 
              href="#" 
              className="hover:text-[var(--color-paper)] transition-colors focus-visible:outline-none focus-visible:text-[var(--color-paper)] focus-visible:underline"
            >
              Terms of Service
            </Link>
            <Link 
              href="#" 
              className="hover:text-[var(--color-paper)] transition-colors focus-visible:outline-none focus-visible:text-[var(--color-paper)] focus-visible:underline"
            >
              Privacy Policy
            </Link>
          </div>
        
        </div>
      </div>
    </footer>
  );
}
