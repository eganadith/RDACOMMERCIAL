import { AudienceGrid } from "@/components/sections/AudienceGrid";
import { CommercialHero } from "@/components/sections/CommercialHero";
import { CommercialServicesGrid } from "@/components/sections/CommercialServicesGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { LegalNote } from "@/components/sections/LegalNote";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { WhatWeDoStrip } from "@/components/sections/WhatWeDoStrip";
import { getLocalBusinessSchema } from "@/lib/structured-data";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.home" });
  return {
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale,
      type: "website",
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const schema = getLocalBusinessSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <CommercialHero />
      <WhatWeDoStrip />
      <CommercialServicesGrid />
      <AudienceGrid />
      <ProcessSteps />
      <LegalNote />
      <CTABanner />
    </>
  );
}
