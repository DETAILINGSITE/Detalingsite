import { cn } from "@/lib/utils";

/**
 * Lightweight generated art per service (inline SVG, zero requests) until real photos
 * are added in Admin → Content. Deterministic per slug so it's stable across renders.
 */
const PALETTES: Record<string, [string, string, string]> = {
  exterior: ["#160f0f", "#5a1414", "#ff6b6b"],
  interior: ["#140f0f", "#4a1212", "#ff7a7a"],
  "paint-protection": ["#190c0c", "#6b1414", "#ff5a5a"],
  specialty: ["#130f0f", "#7a2020", "#ff8a8a"],
};

/** The four detail packages use the same red tier ramp as the price cards. */
const SLUG_PALETTES: Record<string, [string, string, string]> = {
  "bronze-maintenance-wash": ["#1e1211", "#6b2a2a", "#ff8a8a"],
  "silver-deep-interior-refresh": ["#161616", "#5a5a5a", "#d5dae2"],
  "gold-full-detail": ["#1e0c0c", "#8a1414", "#e00606"],
  "vip-showroom-finish": ["#180a0a", "#6b1010", "#ff3b3b"],
};

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

export function ServiceArt({ slug, category, className }: { slug: string; category: string | null; className?: string }) {
  const [a, b, c] = SLUG_PALETTES[slug] ?? PALETTES[category ?? ""] ?? ["#141010", "#3a1a1a", "#ff6b6b"];
  const h = hash(slug);
  const angle = h % 360;
  const x = 20 + (h % 60);
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className={cn("block", className)} aria-hidden="true">
      <defs>
        <linearGradient id={`g-${slug}`} gradientTransform={`rotate(${angle} .5 .5)`}>
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <radialGradient id={`r-${slug}`} cx={`${x}%`} cy="30%" r="60%">
          <stop offset="0" stopColor={c} stopOpacity="0.55" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#g-${slug})`} />
      <rect width="400" height="250" fill={`url(#r-${slug})`} />
      <path d="M60 190c8-30 34-48 80-55l70-10c26-26 66-46 118-50 52-3 92 15 118 45" fill="none" stroke={c} strokeOpacity="0.35" strokeWidth="3" />
      <path d="M40 210h330" stroke="#fff" strokeOpacity="0.08" strokeWidth="2" />
    </svg>
  );
}
