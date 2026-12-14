/**
 * Real photos from recent jobs, shown in the "Recent work" strip on the home and
 * gallery pages. These are genuine customer vehicles — not placeholders — so they
 * carry no "Sample" badge. Add a new entry here and drop the file in
 * public/media/work to extend the strip; keep width/height in sync with the file
 * so Next/Image reserves the right space and never shifts the layout.
 */
export interface WorkPhoto {
  /** Path under /public. */
  src: string;
  /** Descriptive alt text for screen readers and SEO. */
  alt: string;
  /** Short caption shown under the photo. */
  label: string;
  /** Vehicle, shown muted beneath the label. */
  vehicle: string;
  width: number;
  height: number;
}

export const workPhotos: WorkPhoto[] = [
  {
    src: "/media/work/bmw-x3m-black.webp",
    alt: "Freshly detailed black BMW X3 M with a deep, mirror-like gloss, parked on a Houston driveway after a mobile wash.",
    label: "Mirror-black gloss",
    vehicle: "BMW X3 M Competition",
    width: 960,
    height: 1280,
  },
  {
    src: "/media/work/bmw-3-series-black.webp",
    alt: "Freshly detailed black BMW 3 Series with a deep, mirror-like gloss, parked in a Houston driveway.",
    label: "Deep-gloss finish",
    vehicle: "BMW 3 Series M Sport",
    width: 960,
    height: 1280,
  },
  {
    src: "/media/work/amg-gt-fresh-wash.webp",
    alt: "Black Mercedes-AMG GT with water beading across fresh, clean paint right after a mobile wash.",
    label: "Water-tight after wash",
    vehicle: "Mercedes-AMG GT",
    width: 960,
    height: 1280,
  },
  {
    src: "/media/work/bmw-sedan-foam-wash.webp",
    alt: "Black BMW sedan blanketed in thick snow foam during a gentle mobile hand wash.",
    label: "Thick foam bath",
    vehicle: "BMW Sedan",
    width: 960,
    height: 1280,
  },
  {
    src: "/media/work/bmw-x3-foam-wash.webp",
    alt: "Black BMW X3 SUV under a full coat of snow foam before a two-bucket hand wash.",
    label: "Foam-first wash",
    vehicle: "BMW X3",
    width: 960,
    height: 1280,
  },
  {
    src: "/media/work/amg-gt-g-wagon.webp",
    alt: "Detailed black Mercedes-AMG GT coupe gleaming beside a blacked-out Mercedes G-Wagon.",
    label: "Showroom-ready pair",
    vehicle: "Mercedes-AMG GT & G-Wagon",
    width: 960,
    height: 1280,
  },
];
