import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] py-12 md:py-16">
      <div className="mx-auto w-11/12 max-w-6xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-lg font-medium tracking-tight">GigSnap AI</span>
            <p className="mt-4 text-sm text-[var(--color-ink-2)]">
              AI-powered thumbnails for gig economy freelancers. Get clicked. Get hired.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--color-ink-2)]">Product</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="#features" className="transition-colors hover:text-[var(--color-accent)]">Features</Link></li>
              <li><Link href="#pricing" className="transition-colors hover:text-[var(--color-accent)]">Pricing</Link></li>
              <li><Link href="#" className="transition-colors hover:text-[var(--color-accent)]">Showcase</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--color-ink-2)]">Company</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="#" className="transition-colors hover:text-[var(--color-accent)]">About</Link></li>
              <li><Link href="#" className="transition-colors hover:text-[var(--color-accent)]">Blog</Link></li>
              <li><Link href="#" className="transition-colors hover:text-[var(--color-accent)]">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--color-ink-2)]">Legal</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="#" className="transition-colors hover:text-[var(--color-accent)]">Privacy Policy</Link></li>
              <li><Link href="#" className="transition-colors hover:text-[var(--color-accent)]">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-[var(--color-rule)] pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[var(--color-ink-2)]">
          <p>© {new Date().getFullYear()} GigSnap AI. All rights reserved.</p>
          <div className="mt-4 flex gap-4 md:mt-0">
            <Link href="#" className="hover:text-[var(--color-ink)]">Twitter</Link>
            <Link href="#" className="hover:text-[var(--color-ink)]">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
