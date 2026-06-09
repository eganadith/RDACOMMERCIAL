"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useTranslations } from "next-intl";

export function PositioningSection() {
  const t = useTranslations("home.positioning");

  return (
    <section className="section-padding bg-warm-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading title={t("title")} className="max-w-none" />
            <p className="mt-6 text-lg leading-relaxed text-charcoal/80 md:text-xl">
              {t("body")}
            </p>
            <p className="mt-6 font-lato text-xl font-semibold text-navy md:text-2xl">
              {t("closing")}
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
