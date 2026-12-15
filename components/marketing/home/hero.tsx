import Image from "next/image";
import Link from "next/link";
import { business } from "@/config/business";
import { CtaLink } from "@/components/ui/cta-link";

/**
 * Hero (Fixonic look): full-bleed photo backdrop under a dark wash, a tall condensed headline,
 * a short sub-line, the services we offer as quick links, and the two primary CTAs.
 * Server component — the headline is the LCP element and paints on the first frame.
 */
export function Hero({ services }: { services: { name: string; slug: string }[] }) {
  const quickLinks = services.slice(0, 6);
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[90svh] flex-col overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/media/transform/poster-end.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(13_13_13/0.72)_0%,rgb(13_13_13/0.55)_45%,rgb(13_13_13/0.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,transparent,rgb(13_13_13/0.6))]" />
      </div>

      <div className="container-site flex flex-1 flex-col pt-14 pb-16 md:pt-20">
        <p className="eyebrow animate-rise">Houston, Texas · Mobile Detailing</p>

        <h1
          id="hero-title"
          className="mt-8 max-w-[18ch] animate-rise text-[clamp(3rem,10vw,8.5rem)] font-normal text-fg [animation-delay:60ms]"
        >
          Showroom Finish, <span className="electric">Wherever You Park</span>
        </h1>

        <p className="mt-6 max-w-[46ch] animate-rise text-lg leading-relaxed text-fg-muted [animation-delay:120ms] md:text-xl">
          {business.tagline} Hand-finished paint, glass and interiors — done in your driveway with our own water and power.
        </p>

        <div className="mt-auto pt-14">
          <p className="text-[0.68rem] font-semibold tracking-[0.22em] text-fg-subtle uppercase">Premium services we offer</p>
          {quickLinks.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {quickLinks.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex min-h-11 items-center border border-white/20 bg-white/[0.04] px-4 text-[0.78rem] font-semibold tracking-[0.08em] text-fg uppercase transition-colors duration-300 hover:border-[var(--brand)] hover:text-fg"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex animate-rise flex-col gap-3 [animation-delay:180ms] sm:flex-row sm:flex-wrap sm:items-center">
            <CtaLink href="/quote" className="w-full sm:w-auto">
              Request a quote
            </CtaLink>
            <CtaLink href="/services" variant="glass" className="w-full sm:w-auto">
              View all services
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
