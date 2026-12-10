import Image from "next/image";
import Link from "next/link";
import type { WorkPhoto } from "@/lib/media/work";

/**
 * Server-rendered "Recent work" strip for the home page: a grid of real job photos that
 * link through to the full gallery. Deliberately free of client JS (no lightbox) so the
 * home page's initial-JS budget (scripts/check-bundle.ts) stays met — the interactive
 * lightbox lives in RecentWork on the /gallery route, which is not budget-checked. The
 * hover zoom is pure CSS, and data-fan is driven by the global motion engine.
 */
export function RecentWorkStrip({
  items,
  href = "/gallery",
}: {
  items: WorkPhoto[];
  href?: string;
}) {
  if (items.length === 0) return null;
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-fan>
      {items.map((item) => (
        <li key={item.src} data-fan-item>
          <Link
            href={href}
            className="group card relative block w-full overflow-hidden"
            aria-label={`See more work like this in the gallery: ${item.label} — ${item.vehicle}`}
          >
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-10">
                <p className="font-semibold text-white">{item.label}</p>
                <p className="text-sm text-white/70">{item.vehicle}</p>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
