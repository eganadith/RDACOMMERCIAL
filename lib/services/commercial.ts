import type { ImageKey } from "@/lib/images";

export type CommercialService = {
  id: string;
  titleKey: string;
  cardHeadlineKey: string;
  cardCopyKey: string;
  cardTagKey: string;
  shortCopyKey: string;
  descriptionKey: string;
  includesKey: string;
  idealForKey: string;
  priceKey: string;
  ctaKey: string;
  whatsappMessageKey: string;
  imageKey: ImageKey;
};

const s = (key: string) => ({
  titleKey: `services.${key}.title`,
  cardHeadlineKey: `services.${key}.cardHeadline`,
  cardCopyKey: `services.${key}.cardCopy`,
  cardTagKey: `services.${key}.cardTag`,
  shortCopyKey: `services.${key}.shortCopy`,
  descriptionKey: `services.${key}.description`,
  includesKey: `services.${key}.includes`,
  idealForKey: `services.${key}.idealFor`,
  priceKey: `services.${key}.price`,
  ctaKey: `services.${key}.cta`,
  whatsappMessageKey: `services.${key}.whatsappMessage`,
});

export const commercialServices: CommercialService[] = [
  { id: "business-matching", imageKey: "businessMatching", ...s("businessMatching") },
  { id: "partnership-setup", imageKey: "partnershipSetup", ...s("partnershipSetup") },
  { id: "market-entry-strategy", imageKey: "marketEntryStrategy", ...s("marketEntryStrategy") },
  { id: "business-setup", imageKey: "commercialBusinessSetup", ...s("businessSetup") },
  { id: "banking-introductions", imageKey: "bankingIntroductions", ...s("bankingIntroductions") },
  { id: "deal-structuring", imageKey: "dealStructuring", ...s("dealStructuring") },
  { id: "visa-collaboration", imageKey: "visaCollaboration", ...s("visaCollaboration") },
  { id: "corporate-pro", imageKey: "corporatePro", ...s("corporatePro") },
];
