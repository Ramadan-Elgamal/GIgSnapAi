import Fiverr from "@thesvg/react/fiverr";
import Upwork from "@thesvg/react/upwork";
import Freelancer from "@thesvg/react/freelancer";
import Toptal from "@thesvg/react/toptal";

export default function SocialProof() {
  return (
    <section className="w-full border-t border-[var(--color-rule)] py-16 text-center">
      <p className="mb-8 font-mono text-xs uppercase tracking-widest text-[var(--color-ink-2)]">
        Trusted by top-rated sellers on
      </p>
      <div className="mx-auto flex w-11/12 max-w-4xl flex-wrap items-center justify-center gap-12 opacity-60 grayscale transition-opacity hover:opacity-100 md:gap-24">
        <span className="flex items-center gap-2 text-xl font-bold tracking-tight"><Fiverr className="h-6 w-6 fill-current" /> Fiverr</span>
        <span className="flex items-center gap-2 text-xl font-bold tracking-tight"><Upwork className="h-6 w-6 fill-current" /> Upwork</span>
        <span className="flex items-center gap-2 text-xl font-bold tracking-tight"><Freelancer className="h-6 w-6 fill-current" /> Freelancer</span>
        <span className="flex items-center gap-2 text-xl font-bold tracking-tight"><Toptal className="h-6 w-6 fill-current" /> Toptal</span>
      </div>
    </section>
  );
}
