import { business } from "@/config/business";
import { isPlaceholder } from "@/config/placeholder";

const FEATURES = ["Professional Equipment", "We Come To You", "Expert Craftsmanship", "Meticulous Inspection"];

/** Big-number stats band (Fixonic look) with a short manifesto and four tabular figures. */
export function StatsBand() {
  const { carsDetailed, yearsInBusiness } = business.proof;
  const stats = [
    { v: isPlaceholder("proof.carsDetailed") ? "1,000+" : `${carsDetailed.toLocaleString()}+`, k: "Cars Detailed" },
    { v: isPlaceholder("proof.years") ? "5+ yrs" : `${yearsInBusiness}+ yrs`, k: "Serving Houston" },
    { v: "7 days", k: "Open Every Week" },
    { v: "100%", k: "Satisfaction Promise" },
  ];
  return (
    <section aria-labelledby="stats-title" className="border-y border-white/10 bg-[#0b0b0b]">
      <div className="container-site section-pad grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-6">
          <p className="eyebrow" data-reveal="fade">Detail obsessed</p>
          <h2 id="stats-title" data-split className="text-[clamp(2.2rem,4.8vw,4rem)] text-fg">
            Built for drivers who notice <span className="electric">the details</span>
          </h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3" data-reveal>
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-fg-muted">
                <span className="size-1.5 shrink-0 bg-[var(--brand)]" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <dl className="grid grid-cols-2 gap-px self-center border border-white/10 bg-white/5">
          {stats.map((s) => (
            <div key={s.k} className="bg-[#0d0d0d] px-6 py-8 md:px-8 md:py-10" data-reveal>
              <dt className="sr-only">{s.k}</dt>
              <dd>
                <span className="chrome font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-none tabular">{s.v}</span>
                <span className="mt-2 block text-[0.72rem] font-semibold tracking-[0.16em] text-fg-subtle uppercase">{s.k}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
