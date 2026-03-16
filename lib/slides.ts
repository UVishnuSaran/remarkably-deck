export const SLIDE_IDS = [
  "cover",
  "painpoint-1",
  "painpoint-2",
  "impact",
  "about",
  "awards",
  "success-case",
  "product-home",
  "product-feedback",
  "product-history",
  "product-dashboards",
  "results",
  "customize",
  "how-we-work",
] as const;

export type SlideId = typeof SLIDE_IDS[number];
export const TOTAL_SLIDES = SLIDE_IDS.length;
