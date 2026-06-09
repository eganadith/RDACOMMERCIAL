"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Building2, Globe2, Landmark, Plane, Users } from "lucide-react";
import { useTranslations } from "next-intl";

const cards = [
  { key: "agencies", icon: Plane },
  { key: "visa", icon: Globe2 },
  { key: "operators", icon: Building2 },
  { key: "investors", icon: Landmark },
  { key: "entrants", icon: Users },
] as const;

export function AudienceGrid() {
  const t = useTranslations("home.audience");

  return (
    <section className="section-padding bg-warm-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <RevealOnScroll>
          <SectionHeading title={t("title")} subtitle={t("intro")} />
        </RevealOnScroll>
        <div className="mt-12 flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
          {cards.map((card, idx) => (
            <RevealOnScroll key={card.key} delay={idx * 0.06}>
              <article className="h-full min-w-[240px] rounded-2xl border border-charcoal/5 bg-white p-6 shadow-sm md:min-w-0">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15">
                  <card.icon className="h-5 w-5 text-gold" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold text-navy">
                  {t(`cards.${card.key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {t(`cards.${card.key}.desc`)}
                </p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
