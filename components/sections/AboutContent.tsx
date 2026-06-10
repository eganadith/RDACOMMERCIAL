"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { TeamSection } from "@/components/sections/TeamSection";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { imagePaths } from "@/lib/images";
import { useTranslations } from "next-intl";

export function AboutContent() {
  const t = useTranslations("about");

  return (
    <>
      <PageHero
        image={imagePaths.aboutHero}
        imageAlt="Dubai business skyline"
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        minHeight="tall"
      />

      <section className="section-padding bg-warm-white">
        <div className="mx-auto max-w-7xl space-y-20 px-4 md:px-8">
          <RevealOnScroll>
            <div className="rounded-2xl border border-charcoal/5 bg-white p-8 shadow-sm md:p-12">
              <SectionHeading align="left" title={t("story.title")} className="max-w-none" />
              <div className="mt-8 space-y-4 text-charcoal/80">
                <p className="leading-relaxed md:text-lg">{t("story.p1")}</p>
                <p className="leading-relaxed md:text-lg">{t("story.p2")}</p>
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <RevealOnScroll>
              <SectionHeading
                align="left"
                title={t("mission.title")}
                subtitle={t("mission.text")}
                className="max-w-none"
              />
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <SectionHeading
                align="left"
                title={t("vision.title")}
                subtitle={t("vision.text")}
                className="max-w-none"
              />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <RevealOnScroll>
            <div className="rounded-2xl border border-charcoal/5 bg-white p-8 shadow-sm md:p-12">
              <SectionHeading align="left" title={t("model.title")} className="max-w-none" />
              <p className="mt-6 text-lg leading-relaxed text-charcoal/80">{t("model.body")}</p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <TeamSection />
    </>
  );
}
