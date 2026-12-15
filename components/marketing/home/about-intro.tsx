import Image from "next/image";
import { business } from "@/config/business";
import { CtaLink } from "@/components/ui/cta-link";

/**
 * About / philosophy band (Fixonic look): an eyebrow, a large statement headline, a short
 * paragraph about the studio, a CTA, and a tall image on the side.
 */
export function AboutIntro() {
  return (
    <section aria-labelledby="about-intro-title" className="container-site section-pad grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div className="flex flex-col gap-6">
        <p className="eyebrow" data-reveal="fade">Our philosophy</p>
        <h2
          id="about-intro-title"
          data-split
          className="text-[clamp(2.4rem,5.4vw,4.6rem)] text-fg"
        >
          Safeguarding your biggest <span className="electric">everyday investment</span>
        </h2>
        <p data-reveal className="max-w-xl text-lg leading-relaxed text-fg-muted">
          {business.name} delivers professional-grade detailing with commercial equipment and
          meticulous attention to detail — every vehicle treated like our own, panel by panel,
          seat by seat. {business.proof.guarantee}
        </p>
        <div data-reveal>
          <CtaLink href="/about" variant="glass">More about us</CtaLink>
        </div>
      </div>
      <div className="shell" data-depth>
        <div className="core aspect-[4/5] w-full">
          <Image
            src="/media/work/amg-gt-g-wagon.webp"
            alt="Freshly detailed vehicles with a deep mirror gloss after a mobile detail."
            width={960}
            height={1200}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
