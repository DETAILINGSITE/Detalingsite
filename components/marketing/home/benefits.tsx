import { Droplets, ShieldCheck, Sparkles } from "lucide-react";

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Long-Term Protection",
    body: "Professional-grade coatings and sealants stand up to UV fade, road grime and the Houston heat, season after season.",
  },
  {
    icon: Droplets,
    title: "Hydrophobic Finish",
    body: "Water beads up and rolls off, dragging dirt with it. Washes take half the time and your paint stays cleaner between them.",
  },
  {
    icon: Sparkles,
    title: "Deeper Gloss & Clarity",
    body: "A fully corrected, hand-finished surface adds candy-like depth — turning a daily driver into a garage-kept showpiece.",
  },
];

/** Three-up protection benefits band (Fixonic look): square bordered cells, red icons. */
export function Benefits() {
  return (
    <section aria-label="Why ceramic protection" className="border-y border-white/10 bg-[#0b0b0b]">
      <div className="container-site grid gap-px md:grid-cols-3">
        {BENEFITS.map((b) => (
          <div key={b.title} className="flex flex-col gap-5 py-12 md:px-8 md:py-16" data-reveal>
            <span className="flex size-12 items-center justify-center border border-[var(--brand)]/40 bg-[var(--brand)]/10 text-gold-300">
              <b.icon strokeWidth={1.5} className="size-6" aria-hidden="true" />
            </span>
            <h3 className="text-xl font-semibold tracking-tight text-fg normal-case">{b.title}</h3>
            <p className="leading-relaxed text-fg-muted">{b.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
