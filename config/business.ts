/**
 * Business config — the single source of truth for brand, contact, links and flags,
 * plus the DEFAULT operational values that `db/seed.ts` copies into the database.
 *
 * After seeding, hours / blackouts / capacity / zones / deposit / policies are owned by
 * the admin dashboard (docs/PLAN.md §0). Editing the defaults below only affects a
 * fresh seed.
 *
 * Every value wrapped in `ph()` is a placeholder. `pnpm launch-check` fails until all
 * of them are replaced with real values. Placeholders that could be mistaken for real
 * claims (ratings, stats, certifications) are also rendered with a visible "Sample" tag.
 */
import type { BusinessHoursRow, OperationalSettings } from "@/lib/domain/settings";
import { ph } from "./placeholder";

export const business = {
  name: "MJ Elite Detailing",
  legalName: "MJ Elite Detailing",
  tagline: "More than just a clean. It's an elite detail.",
  description:
    "Premium mobile car detailing in Houston, TX: maintenance washes, deep interior refreshes, full details and showroom finishes. Book online in minutes.",
  /** Short code used in booking numbers, e.g. MJ-7K3QX. */
  bookingPrefix: "MJ",
  logo: {
    // Still needed: a real SVG logo in /public/brand. The header currently shows a
    // stand-in mark + wordmark, so this only affects OG/JSON-LD logo output.
    src: ph("/brand/logo.svg", "brand.logo", "SVG logo in /public/brand (light + dark friendly)"),
    width: 168,
    height: 32,
  },
  /** Brand colours become CSS variables (--brand, --brand-contrast). Must keep 4.5:1 on text. */
  colors: {
    brand: "#E00606",
    brandContrast: "#f3f3f3",
  },

  locale: "en-US",
  country: "US" as const,
  currency: "USD",
  timezone: "America/Chicago",

  contact: {
    /** E.164 — used for tel: links and Twilio. NXX-555-01xx numbers are reserved as fictional. */
    // Calls and texts both go to the owner's cell.
    phone: "+18322507430",
    phoneDisplay: "(832) 250-7430",
    sms: "+18322507430",
    email: "hello@mjelitedetailing.com",
  },

  /** Physical shop. Set `enabled: false` for mobile-only businesses (address is then hidden in JSON-LD). */
  shop: {
    // MJ Elite Detailing is 100% mobile. The shop stays disabled, so this address is never
    // shown to customers. It is kept as an inert fixture the e2e suite uses when it sets
    // SHOP_ENABLED=1. If a shop opens later, fill in the real address and set Service mode
    // in Admin → Settings.
    enabled: process.env.SHOP_ENABLED === "1",
    address: {
      line1: "123 Example Street",
      line2: "Unit 4",
      city: "Houston",
      region: "TX",
      postalCode: "77002",
      country: "US",
    },
    geo: { lat: 29.7604, lng: -95.3698 },
    mapsUrl: "https://maps.google.com/?q=123+Example+Street",
  },

  links: {
    // No Google Business Profile yet. Strongly recommended for a local mobile detailer —
    // paste the profile URL and the direct review link here to light up the review CTAs
    // and review-request messages. Hidden everywhere until then.
    googleBusinessProfile: ph(
      "https://g.page/r/example",
      "links.gbp",
      "Google Business Profile URL",
    ),
    googleReviews: ph(
      "https://g.page/r/example/review",
      "links.reviews",
      "Direct 'leave a review' link (used in review-request messages)",
    ),
    instagram: null as string | null,
    facebook: null as string | null,
    tiktok: null as string | null,
    youtube: null as string | null,
  },

  /** Trust signals. Real numbers only — `isReal` gates AggregateRating JSON-LD. */
  proof: {
    // Still needed: the real Google rating + review count. Kept as a placeholder (shown with a
    // "Sample" tag, excluded from review JSON-LD) until the exact figures are in. Once provided,
    // replace with e.g. { value: 5.0, count: 37, isReal: true }.
    rating: ph({ value: 4.9, count: 128, isReal: false }, "proof.rating", "Google rating + count"),
    carsDetailed: 1500,
    yearsInBusiness: 6,
    insured: true,
    certifications: [] as string[],
    productsUsed: [
      "Professional-grade ceramic coatings",
      "Paint sealants",
      "Clay bar treatment",
      "pH-neutral shampoos",
      "Steam cleaning",
      "Iron decontamination",
    ] as string[],
    guarantee:
      "Satisfaction guaranteed — if something isn't right, tell us and we'll make it right.",
  },

  /** VIP maintenance membership (shown when flags.memberships is on). From the owner's price flyer. */
  membership: {
    name: "VIP Maintenance Membership",
    priceLabel: "$1,200–$1,500",
    period: "per year",
    perks: [
      "Up to 4 maintenance details per month (1 per week)",
      "Priority scheduling",
      "Discounted add-on services",
      "Keeps your vehicles looking their best all year long",
    ],
  },

  flags: {
    memberships: true,
    giftCards: false,
    exitIntentOffer: false,
    /** Confirmed bookings go to the owner's Google Calendar. Stays off until GCAL_ENABLED=1 and the
     *  Google keys are set in the host's environment (see docs/GOOGLE_CALENDAR.md). */
    googleCalendarSync: true,
  },

  giftCards: {
    /** Stripe Payment Link created in the Stripe dashboard (only used when flags.giftCards). */
    paymentLink: null as string | null,
  },

  exitOffer: {
    promoCode: "FIRSTDETAIL",
    headline: "First detail with us? Take 10% off.",
  },

  /** TCPA-style SMS consent wording. Bump `version` whenever the text changes. */
  smsConsent: {
    version: "2026-10-22",
    text: ph(
      "Text me appointment confirmations and reminders. By checking this box, I agree to receive automated text messages from {business} at the number provided. Consent is not a condition of purchase. Message frequency varies (about 2–4 per booking). Message and data rates may apply. Reply STOP to opt out or HELP for help.",
      "legal.smsConsent",
      "Have your SMS consent wording reviewed (TCPA)",
    ),
  },

  legal: {
    reviewedByCounsel: ph(
      false,
      "legal.reviewed",
      "Privacy, terms & cancellation pages reviewed by a lawyer",
    ),
  },

  /** Defaults copied into the database by `pnpm db:seed`. */
  defaults: {
    hours: [
      { weekday: 1, opens: "08:00", closes: "18:00" },
      { weekday: 2, opens: "08:00", closes: "18:00" },
      { weekday: 3, opens: "08:00", closes: "18:00" },
      { weekday: 4, opens: "08:00", closes: "18:00" },
      { weekday: 5, opens: "08:00", closes: "18:00" },
      { weekday: 6, opens: "08:00", closes: "16:00" },
      { weekday: 7, opens: "08:00", closes: "18:00" },
    ] as BusinessHoursRow[],
    blackoutDates: [
      { date: "2026-11-26", reason: "Thanksgiving" },
      { date: "2026-12-25", reason: "Christmas Day" },
      { date: "2027-01-01", reason: "New Year's Day" },
    ],
    resources: [
      { name: "Mobile crew 1", type: "mobile_crew" as const, color: "#c8a24a" },
      // Shop bay stays defined for the e2e suite's in-shop path; it is unused while the
      // business is mobile-only. Add more mobile crews here (or in Admin) if you run several
      // at once.
      { name: "Shop bay 1", type: "shop_bay" as const, color: "#3fb68b" },
    ],
    /** ZIP lists and/or radius rings (km from settings.base). Travel fees and ZIP lists are starting guesses. */
    zones: [
      {
        name: "Houston",
        // Houston proper: 77001–77099.
        zipCodes: Array.from({ length: 99 }, (_, i) => String(77001 + i)),
        ringMaxKm: 25,
        travelFeeCents: 0,
        travelMinutes: 20,
        cities: ["Houston"],
      },
      {
        name: "Surrounding areas",
        zipCodes: [
          "77449",
          "77450",
          "77493",
          "77494", // Katy
          "77478",
          "77479",
          "77498", // Sugar Land
          "77459",
          "77489", // Missouri City
          "77581",
          "77584", // Pearland
          "77373",
          "77379",
          "77388",
          "77389", // Spring
          "77429",
          "77433", // Cypress
          "77338",
          "77346", // Humble
          "77502",
          "77503",
          "77504",
          "77505", // Pasadena
        ],
        ringMaxKm: 45,
        travelFeeCents: 0,
        travelMinutes: 35,
        cities: [
          "Katy",
          "Sugar Land",
          "Missouri City",
          "Pearland",
          "Spring",
          "Cypress",
          "Humble",
          "Pasadena",
        ],
      },
      {
        name: "Outer areas",
        zipCodes: [
          "77380",
          "77381",
          "77382",
          "77384",
          "77385",
          "77386",
          "77301",
          "77302",
          "77303",
          "77304",
          "77573",
          "77375",
          "77377",
          "77520",
          "77521",
          "77546",
        ],
        ringMaxKm: 70,
        travelFeeCents: 0,
        travelMinutes: 50,
        cities: ["The Woodlands", "Conroe", "League City", "Tomball", "Baytown", "Friendswood"],
      },
    ],
    settings: {
      timezone: "America/Chicago",
      serviceMode: "mobile",
      slotIntervalMin: 30,
      bufferMin: 30,
      minLeadHours: 18,
      maxDaysAhead: 60,
      holdMinutes: 10,
      holdExtensionMinutes: 5,
      holdMaxTotalMinutes: 25,
      paymentHoldMinutes: 15,
      travelCountsAgainstHours: false,
      base: { label: "Houston base", lat: 29.7604, lng: -95.3698 },
      // $50 non-refundable deposit, applied to the total (owner's request). Only charged once Stripe is set up.
      deposit: { mode: "fixed", valueCents: 5000 },
      cancellation: {
        windowHours: 24,
        lateFee: { type: "forfeit_deposit" },
        depositRefundable: false,
      },
      reschedule: { minHoursBefore: 24, maxCount: 2 },
      taxRateBps: 0,
      taxTravel: false,
      priceRoundingCents: 100,
      reminders: {
        hoursBefore: [24, 2],
        reviewDelayHours: 2,
        smsQuietStart: "21:00",
        smsQuietEnd: "08:00",
      },
      quoteValidityDays: 14,
      leadRetentionMonths: 12,
      catalogReviewed: false,
    } as OperationalSettings,
  },
} as const;

export type Business = typeof business;
