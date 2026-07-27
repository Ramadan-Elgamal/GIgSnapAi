"use client";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const links = [
    { to: "#features", label: "Features" },
    { to: "#testimonials", label: "Testimonials" },
    { to: "#pricing", label: "Pricing" },
  ] as const;

  return (
    <header className="fixed top-4 left-1/2 z-50 flex w-11/12 max-w-4xl -translate-x-1/2 items-center justify-between rounded-full border border-[var(--color-rule)] bg-[var(--color-paper)]/70 px-4 py-2 backdrop-blur-md">
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo.png" alt="GigSnap AI" width={32} height={32} className="h-8 w-auto rounded-md object-contain" />
        <span className="font-display font-medium tracking-tight">GigSnap AI</span>
      </Link>

      <nav className="hidden gap-6 font-mono text-sm uppercase tracking-wide md:flex">
        {links.map(({ to, label }) => (
          <Link key={to} href={to} className="text-[var(--color-ink-2)] transition-colors hover:text-[var(--color-ink)]">
            {label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <Link 
          href="#pricing" 
          className="rounded-pill bg-[var(--color-ink)] px-5 py-2 text-sm font-medium text-[var(--color-paper)] transition-transform hover:scale-105 active:scale-95"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
}
