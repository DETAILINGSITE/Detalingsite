import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../section-heading";

export interface ShowcaseService {
  name: string;
  slug: string;
  tagline: string | null;
  fromCents: number | null;
}

/** Real job photos for each row (object-cover crops them cleanly). */
const IMAGES = [
  "/media/work/bmw-x3m-black.webp",
  "/media/work/amg-gt-fresh-wash.webp",
  "/media/work/bmw-3-series-black.webp",
  "/media/work/bmw-sedan-foam-wash.webp",
  "/media/work/bmw-x3-foam-wash.webp",
  "/media/work/amg-gt-g-wagon.webp",
];

/**
 * Numbered services showcase (Fixonic look): big "01 / Service" rows, each with a wide image,
 * a short description and a "view detail service" link. Images alternate sides on desktop.
 */
export function ServicesShowcase({ services }: { services: ShowcaseService[] }) {
  const rows = services.slice(0, 6);
  if (rows.length === 0) return null;
  return (
    <section aria-labelledby="showcase-title" className="container-site section-pad">
      <SectionHeading
        id="showcase-title"
        eyebrow="Services we offer"
        title="Paint protection &"
        accent="comprehensive detailing"
        intro="From a routine maintenance wash to multi-stage correction and ceramic protection — we define the finish for every vehicle we touch."
      />

      <ol className="mt-16 flex flex-col gap-px border-t border-white/10">
        {rows.map((s, i) => (
          <li key={s.slug} data-reveal>
            <Link
              href={`/services/${s.slug}`}
              className="group grid items-center gap-6 border-b border-white/10 py-8 md:grid-cols-[auto_1.2fr_1fr] md:gap-10 md:py-10"
            >
              <span className="chrome font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-none" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] leading-none text-fg transition-colors duration-300 group-hover:text-gold-300">
                  {s.name}
                </h3>
                {s.tagline && <p className="mt-3 max-w-md leading-relaxed text-fg-muted normal-case">{s.tagline}</p>}
                <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.12em] text-gold-300 uppercase">
                  View detail service
                  <ArrowUpRight strokeWidth={2} className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={IMAGES[i % IMAGES.length] ?? "/media/work/bmw-x3m-black.webp"}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 32vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgb(13_13_13/0.35))]" />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
