"use client";
/**
 * "Recent work" — a strip of real job photos with an accessible lightbox (Radix Dialog).
 * Single photos (not before/after), so it is lighter than GalleryGrid. Every thumbnail is
 * lazy so the /gallery page keeps passing the S-IMAGES "below the fold is lazy" check; the
 * enlarged image renders in a Portal (outside <main>) and so is not counted by that test.
 */
import Image from "next/image";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import type { WorkPhoto } from "@/lib/media/work";

export function RecentWork({ items }: { items: WorkPhoto[] }) {
  const [open, setOpen] = useState<WorkPhoto | null>(null);
  if (items.length === 0) return null;

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-fan>
        {items.map((item) => (
          <li key={item.src} data-fan-item>
            <button
              type="button"
              onClick={() => setOpen(item)}
              className="group card relative block w-full overflow-hidden text-left"
              aria-label={`Open photo: ${item.label} — ${item.vehicle}`}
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
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm data-[state=open]:animate-fade-in" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-[101] w-[min(46rem,94vw)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-ink-850 p-4 data-[state=open]:animate-fade-in md:p-6">
            {open && (
              <>
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <Dialog.Title className="text-xl font-bold">{open.label}</Dialog.Title>
                    <Dialog.Description className="text-sm text-fg-muted">
                      {open.vehicle}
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
                  src={open.src}
                  alt={open.alt}
                  width={open.width}
                  height={open.height}
                  sizes="(min-width: 768px) 42rem, 92vw"
                  className="mx-auto h-auto max-h-[78vh] w-auto rounded-xl object-contain"
                />
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
