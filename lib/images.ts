/** Tiny blur placeholder for next/image */
export const BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=";

const aboutImage = (file: string) => `/images/about/${encodeURI(file)}`;

export const imagePaths = {
  aboutHero: aboutImage(
    "metro-railway-among-among-glass-skyscrapers-in-dub-2026-01-08-06-05-14-utc.webp"
  ),
  contactHero: aboutImage("Make_this_image_like_she's_202606110005.webp"),
  privacyHero: "/images/about/gallery-02.webp",
  businessMatching: "/images/tour-packages.webp",
  partnershipSetup: "/images/admin-visa.webp",
  marketEntryStrategy: "/images/business-setup-dubai.webp",
  commercialBusinessSetup: "/images/business-setup.webp",
  bankingIntroductions: "/images/admin-office.webp",
  dealStructuring: "/images/pro.webp",
  visaCollaboration: "/images/tourist-visa.webp",
  corporatePro: "/images/document-typing.webp",
  commercialHero: "/images/hero-dubai.webp",
  commercialCta: "/images/cta-dubai.webp",
  commercialHub: "/images/business-setup-dubai.webp",
} as const;

export type ImageKey = keyof typeof imagePaths;
