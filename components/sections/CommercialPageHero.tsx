"use client";

import { PageHero } from "@/components/ui/PageHero";
import { imagePaths } from "@/lib/images";
import { useTranslations } from "next-intl";

export function CommercialPageHero() {
  const t = useTranslations("commercial.hero");

  return (
    <PageHero
      image={imagePaths.commercialHub}
      imageAlt="Dubai business district"
      title={t("title")}
      subtitle={t("subtitle")}
      minHeight="tall"
    />
  );
}
