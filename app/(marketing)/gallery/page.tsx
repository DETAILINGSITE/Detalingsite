import { FinalCta } from "@/components/marketing/final-cta";
import { GalleryGrid } from "@/components/marketing/gallery-grid";
import { ResultsFunnel, type FunnelItem } from "@/components/marketing/results-funnel";
import { SectionHeading } from "@/components/marketing/section-heading";
import { PageTransition } from "@/components/motion/page-transition";
import { CtaLink } from "@/components/ui/cta-link";
import { formatMoney } from "@/lib/domain/money";
import { workPhotos } from "@/lib/media/work";
import { getPublicCatalog, getPublicContent } from "@/lib/server/data/public";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "See our mobile detailing work around Houston, then book the package that gets the same result.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const [content, catalog] = await Promise.all([getPublicContent(), getPublicCatalog()]);

  // Pair each real photo with the package we recommend for that look (lib/media/work.ts `tier`),
  // resolving the real name and "from" price from the live catalog so "Book this look" deep-links
  // to the right package. Unknown or placeholder-priced packages degrade gracefully.
  const pkgBySlug = new Map(catalog.packages.map((p) => [p.slug, p]));
  const funnelItems: FunnelItem[] = workPhotos.map((photo) => {
    const pkg = pkgBySlug.get(photo.tier) ?? null;
    return {
      photo,
      pkgName: pkg?.name ?? null,
      pkgSlug: pkg?.slug ?? null,
      priceLabel: pkg && !pkg.isPlaceholder ? `from ${formatMoney(pkg.fromCents)}` : null,
    };
  });

  const items = content.gallery.map((g) => {
    const svc = catalog.services.find((s) => s.id === g.serviceId);
    return {
      id: g.id,
      title: g.title,
      vehicle: g.vehicle,
      serviceSlug: svc?.slug ?? null,
      serviceName: svc?.name ?? null,
      beforeSrc: g.beforeSrc,
      afterSrc: g.afterSrc,
      altBefore: g.altBefore,
      altAfter: g.altAfter,
      width: g.width,
      height: g.height,
      isPlaceholder: g.isPlaceholder,
    };
  });

  return (
    <PageTransition>
      <div className="container-site py-20 md:py-32">
        <SectionHeading
          as="h1"
          eyebrow="Recent work"
          title="See it."
          accent="Book it."
          intro="Real cars we've detailed around Houston. Tap any photo to look closer, then book the package that gets the same result."
        />
        <div className="mt-12">
          <ResultsFunnel items={funnelItems} />
        </div>
        <p className="mt-12">
          <CtaLink href="/pricing" variant="glass" size="md">
            See all packages &amp; prices
          </CtaLink>
        </p>

        {items.length > 0 && (
          <div className="mt-20 md:mt-28">
            <SectionHeading eyebrow="Before & after" title="Drag to see" accent="the difference." />
            <div className="mt-12">
              <GalleryGrid items={items} />
            </div>
          </div>
        )}
      </div>
      <FinalCta />
    </PageTransition>
  );
}
