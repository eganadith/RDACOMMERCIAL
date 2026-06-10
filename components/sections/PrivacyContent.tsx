"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { PageHero } from "@/components/ui/PageHero";
import { imagePaths } from "@/lib/images";
import { useTranslations } from "next-intl";

const sections = ["intro", "collect", "use", "contact"] as const;

export function PrivacyContent() {
  const t = useTranslations("privacy");

  return (
    <>
      <PageHero
        image={imagePaths.privacyHero}
        imageAlt="RDA Commercial Broker"
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
      />
      <section className="section-padding bg-warm-white">
        <div className="mx-auto max-w-3xl space-y-10 px-4 md:px-8">
          {sections.map((key, idx) => (
            <RevealOnScroll key={key} delay={idx * 0.05}>
              <article className="rounded-2xl border border-charcoal/5 bg-white p-8 shadow-sm">
                <h2 className="font-heading text-xl font-semibold text-navy">{t(`sections.${key}.title`)}</h2>
                <p className="mt-4 leading-relaxed text-charcoal/80">{t(`sections.${key}.body`)}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}
