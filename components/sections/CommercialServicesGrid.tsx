"use client";

import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { commercialServices } from "@/lib/services/commercial";
import { commercialServicePath } from "@/lib/services/utils";
import { useTranslations } from "next-intl";

export function CommercialServicesGrid() {
  const t = useTranslations("commercial");
  const tOverview = useTranslations("home.servicesOverview");
  const tCommon = useTranslations("common");

  return (
    <section className="section-padding bg-navy bg-grid-texture">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <RevealOnScroll>
          <SectionHeading
            title={tOverview("title")}
            subtitle={tOverview("subtitle")}
            className="[&_h2]:text-warm-white [&_p]:text-warm-white/70"
          />
        </RevealOnScroll>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {commercialServices.map((service, idx) => (
            <RevealOnScroll key={service.id} delay={idx * 0.05}>
              <Link
                href={commercialServicePath(service.id)}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:border-gold/40 hover:bg-white/10"
              >
                <h3 className="font-heading text-xl font-semibold text-gold md:text-2xl">
                  {t(service.cardHeadlineKey)}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-warm-white/80 md:text-base">
                  {t(service.cardCopyKey)}
                </p>
                <p className="mt-5 text-xs font-medium uppercase tracking-wide text-warm-white/50">
                  {t(service.cardTagKey)}
                </p>
                <span className="mt-6 text-sm font-medium text-gold transition group-hover:underline">
                  {tCommon("learnMore")} →
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
