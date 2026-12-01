import { CalendarCheck, FileText, MessageSquare, Phone } from "lucide-react";
import Link from "next/link";
import { business } from "@/config/business";
import { PageTransition } from "@/components/motion/page-transition";
import { AutoDial } from "@/components/site/auto-dial";
import { pageMetadata } from "@/lib/seo/metadata";

/**
 * Landing page for printed QR codes (cards, flyers, the van). On phones it opens the "Call …?" prompt
 * straight away (AutoDial); behind it is one big Call button, then text / book / quote.
 * The QR points at /call rather than a tel: link, so a future number change only needs config/business.ts.
 */
export const metadata = pageMetadata({
  title: "Call Us",
  description: `Tap to call ${business.name} at ${business.contact.phoneDisplay}, or text, book online or get a free quote.`,
  path: "/call",
  noindex: true,
});

const secondary =
  "inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-7 font-semibold text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition-colors duration-500 hover:bg-white/[0.08]";

export default function CallPage() {
  return (
    <PageTransition>
      <AutoDial phone={business.contact.phone} />
      <section className="container-site flex flex-col items-center py-14 text-center md:py-24">
        <p className="eyebrow mx-auto">{business.name}</p>
        <h1 className="mt-6 text-[clamp(2.4rem,9vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">
          Talk to us <span className="serif electric font-normal">now.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg text-fg-muted">
          Questions, prices or a time that works for you — tap below and we&apos;ll pick up.
        </p>

        <div className="mt-10 flex w-full max-w-sm flex-col gap-3">
          <a
            href={`tel:${business.contact.phone}`}
            className="inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-7 text-lg font-bold text-ink-950 shadow-[0_18px_50px_-18px_var(--brand),inset_0_1px_0_rgb(255_255_255/0.35)] transition-colors duration-500 hover:bg-gold-300"
          >
            <Phone strokeWidth={2} className="size-5" aria-hidden="true" />
            <span>
              Call now · <span className="tabular">{business.contact.phoneDisplay}</span>
            </span>
          </a>
          <a href={`sms:${business.contact.sms}`} className={secondary}>
            <MessageSquare strokeWidth={1.75} className="size-4" aria-hidden="true" />
            Text us instead
          </a>
          <Link href="/book" className={secondary}>
            <CalendarCheck strokeWidth={1.75} className="size-4" aria-hidden="true" />
            Book online
          </Link>
          <Link href="/quote" className={secondary}>
            <FileText strokeWidth={1.75} className="size-4" aria-hidden="true" />
            Get a free quote
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
