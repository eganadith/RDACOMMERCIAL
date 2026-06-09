import { CommercialPageHero } from "@/components/sections/CommercialPageHero";
import { ServiceCarousel } from "@/components/sections/ServiceCarousel";
import { commercialServices } from "@/lib/services/commercial";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.services" });
  return {
    title: t("title"),
    description: t("description"),
    openGraph: { title: t("title"), description: t("description"), locale },
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <CommercialPageHero />
      <ServiceCarousel namespace="commercial" services={commercialServices} />
    </>
  );
}
