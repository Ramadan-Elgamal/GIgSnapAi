/* Hallmark · macrostructure: Marquee Hero · theme: studied-DNA (source: https://composio.dev/)
 * studied: yes · DNA-source: url
 */

# Design — GigSnap AI

Locked design system. Future Hallmark runs read this file first; pages defer
to it. Amend intentionally — the file is the rule.

## Provenance
Extracted from `https://composio.dev/` as a public reference for the user's brand on 2026-07-27. The DNA is structural; specific tokens have been generated to match GigSnap AI's product vision (modern-minimal, targeting freelancers) rather than the source's developer-centric exact values.

## System
- Genre · modern-minimal
- Macrostructure · Marquee Hero
- Theme · custom (vibe: "high-converting modern tool for freelancers")
- Axes · dark < 30 / neutral grotesque / cyan-blue

## Tokens (canonical · `tokens.css` is the source of truth)
```css
:root {
  /* Paper: Dark, sleek background similar to modern SaaS/AI tools */
  --color-paper:      oklch(15% 0 0);
  --color-paper-2:    oklch(20% 0 0);
  
  /* Ink: High contrast white for readability, muted for secondary */
  --color-ink:        oklch(98% 0 0);
  --color-ink-2:      oklch(70% 0 0);
  --color-rule:       oklch(30% 0 0);
  
  /* Accent: Vibrant blue for conversions and AI aesthetic */
  --color-accent:     oklch(60% 0.15 250); 
  --color-accent-ink: oklch(98% 0 0);
  --color-focus:      oklch(60% 0.15 250);

  /* Typography: Neutral Grotesque paired with Monospace for labels */
  --font-display: "Geist", "Inter", sans-serif;
  --font-body:    "Geist", "Inter", sans-serif;
  --font-mono:    "Geist Mono", monospace;

  /* 4-pt spacing scale, named: --space-3xs … --space-4xl. See tokens.css.   */
  /* Type scale, 1.25 (major-third) ratio: --text-xs … --text-display.       */

  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --dur-fast: 180ms;  --dur-base: 240ms;  --dur-slow: 320ms;

  --radius-card: 12px;  --radius-pill: 99px;  --radius-input: 8px;
}
```

## CTA voice
- Primary · var(--color-ink) fill, var(--color-paper) text · pill radius · generous padding
- Secondary · outline / ghost · pill radius

## Motion stance
- 1–2 reveal primitives (fade-up stagger)
- Reduced-motion fallback · ≤150 ms opacity crossfade.

## Exports
`tokens.css` (in this project) is the source of truth. For Tailwind v4
`@theme`, DTCG `tokens.json`, or shadcn/ui CSS variables, ask *"extend
design.md with Tailwind exports"* (or the format you want) — Hallmark will
append them per `export-formats.md`.

## Notes
- Anti-patterns to NOT carry over: hover-scale on cards, transition-all, bouncy hovers. 
- Keep the monospace labels for technical trust, but ensure body copy remains accessible to non-designers.
