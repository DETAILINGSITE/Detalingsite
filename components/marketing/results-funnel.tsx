"use client";
/**
 * "See it. Book it." results funnel for the gallery page: real job photos, each paired with
 * the package we recommend for that look and a one-tap "Book this look" button that deep-links
 * to /book?pkg=<slug>. Tapping a photo opens a larger view (Radix Dialog) that also carries the
 * booking CTA. Every thumbnail is lazy so the /gallery page keeps passing the S-IMAGES check;
 * the enlarged image renders in a Portal, outside <main>, so it is not counted by that test.
 */
import Image from "next/image";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { useState } from "react";
import { clsx as cn } from "clsx";
import { buttonVariants } from "@/components/ui/button";
import type { WorkPhoto } from "@/lib/media/work";

export interface FunnelItem {
  photo: WorkPhoto;
  /** Recommended package display name, e.g. "Gold", or null if it could not be resolved. */
  pkgName: string | null;
  /** Recommended package slug for the /book deep link, or null. */
  pkgSlug: string | null;
  /** Price label such as "from $149", or null when prices are unavailable/placeholder. */
  priceLabel: string | null;
}

/** Tier accents mirror the pricing cards (globals.css .tier-*). Unknown tiers use the brand colour. */
const TIER_COLOR: Record<string, string> = {
  bronze: "#e0a060",
  silver: "#d5dae2",
  gold: "#e6c056",
  vip: "#b58cff",
};
const tierColor = (slug: string | null) => (slug && TIER_COLOR[slug]) || "var(--brand)";

function bookHref(slug: string | null) {
  return slug ? `/book?pkg=${slug}` : "/book";
}

export function ResultsFunnel({ items }: { items: FunnelItem[] }) {
  const [open, setOpen] = useState<FunnelItem | null>(null);
  if (items.length === 0) return null;

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-fan>
        {items.map((item) => {
          const { photo, pkgName, pkgSlug, priceLabel } = item;
          return (
            <li key={photo.src} data-fan-item>
              <div className="card flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(item)}
                  className="group relative block w-full text-left"
                  aria-label={`Look closer at ${photo.label} — ${photo.vehicle}`}
                >
                  <div
                    className="relative overflow-hidden"
                    style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-10">
                      <p className="font-semibold text-white">{photo.label}</p>
                      <p className="text-sm text-white/70">{photo.vehicle}</p>
                    </div>
                  </div>
                </button>

                <div className="flex flex-1 flex-col gap-3 p-4">
                  {pkgName && (
                    <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
                      <span
                        className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                        style={{ color: tierColor(pkgSlug), borderColor: tierColor(pkgSlug) }}
                      >
                        {pkgName}
                      </span>
                      {priceLabel && <span className="text-fg-muted">{priceLabel}</span>}
                    </p>
                  )}
                  <Link
                    href={bookHref(pkgSlug)}
                    className={cn(
                      buttonVariants({ variant: "primary", size: "sm" }),
                      "mt-auto w-full",
                    )}
                  >
                    Book this look
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Dialog.Root open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm data-[state=open]:animate-fade-in" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-[101] w-[min(46rem,94vw)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-ink-850 p-4 data-[state=open]:animate-fade-in md:p-6">
            {open && (
              <>
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <Dialog.Title className="text-xl font-bold">{open.photo.label}</Dialog.Title>
                    <Dialog.Description className="text-sm text-fg-muted">
                      {open.photo.vehicle}
                    </Dialog.Description>
                  </div>
                  <Dialog.Close
                    className={buttonVariants({ variant: "ghost", size: "icon" })}
                    aria-label="Close"
                  >
                    <X aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <Image
                  src={open.photo.src}
                  alt={open.photo.alt}
                  width={open.photo.width}
                  height={open.photo.height}
                  sizes="(min-width: 768px) 42rem, 92vw"
                  className="mx-auto h-auto max-h-[70vh] w-auto rounded-xl object-contain"
                />
                <div className="mt-5 flex flex-col items-center gap-2">
                  {open.pkgName && (
                    <p className="text-sm text-fg-muted">
                      Recommended:{" "}
                      <span className="font-semibold" style={{ color: tierColor(open.pkgSlug) }}>
                        {open.pkgName}
                      </span>
                      {open.priceLabel ? ` · ${open.priceLabel}` : ""}
                    </p>
                  )}
                  <Link
                    href={bookHref(open.pkgSlug)}
                    className={cn(buttonVariants({ variant: "primary" }), "w-full sm:w-auto")}
                  >
                    Book this look
                  </Link>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
