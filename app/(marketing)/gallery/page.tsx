import { FinalCta } from "@/components/marketing/final-cta";
import { GalleryGrid } from "@/components/marketing/gallery-grid";
import { RecentWork } from "@/components/marketing/recent-work";
import { SectionHeading } from "@/components/marketing/section-heading";
import { PageTransition } from "@/components/motion/page-transition";
import { workPhotos } from "@/lib/media/work";
import { getPublicCatalog, getPublicContent } from "@/lib/server/data/public";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Gallery",
  description: "Photos of our mobile detailing work around Houston — real cars, real finish.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const [content, catalog] = await Promise.all([getPublicContent(), getPublicCatalog()]);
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
          eyebrow="Gallery"
          title="The proof is"
          accent="in the paint."
          intro="Real photos from recent jobs around Houston. Tap any photo to take a closer look."
        />
        <div className="mt-12">
          <RecentWork items={workPhotos} />
        </div>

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
