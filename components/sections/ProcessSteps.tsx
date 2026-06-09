"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useTranslations } from "next-intl";

const steps = ["understand", "identify", "introduce", "support"] as const;

export function ProcessSteps() {
  const t = useTranslations("home.process");

  return (
    <section className="section-padding border-y border-charcoal/5 bg-warm-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <RevealOnScroll>
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        </RevealOnScroll>
        <div className="relative mt-14">
          <div className="absolute start-0 end-0 top-8 hidden h-px bg-gold/30 md:block" aria-hidden />
          <div className="grid gap-8 md:grid-cols-4 md:gap-6">
            {steps.map((step, idx) => (
              <RevealOnScroll key={step} delay={idx * 0.08}>
                <article className="relative text-center md:text-start">
                  <span className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-warm-white font-heading text-lg font-semibold text-navy md:mx-0">
                    {idx + 1}
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-navy">
                    {t(`steps.${step}.title`)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                    {t(`steps.${step}.desc`)}
                  </p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
