import { business } from "@/config/business";

/**
 * Slim top strip above the header (Fixonic look): location on the left, a promo line on
 * the right. Non-sticky — it scrolls away and leaves the header pinned.
 */
export function AnnouncementBar() {
  return (
    <div className="border-b border-white/10 bg-[#0b0b0b] text-fg-muted">
      <div className="container-site flex h-9 items-center justify-between gap-4 text-[0.66rem] font-semibold tracking-[0.18em] uppercase">
        <span className="truncate">Houston, Texas · Mobile Detailing</span>
        <span className="hidden truncate text-fg sm:inline">
          First detail? <span className="text-gold-300">10% off</span> — code {business.exitOffer.promoCode}
        </span>
      </div>
    </div>
  );
}
