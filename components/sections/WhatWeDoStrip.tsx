"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { useTranslations } from "next-intl";

const chipKeys = ["broker", "sector", "b2b"] as const;

export function WhatWeDoStrip() {
  const t = useTranslations("home.whatWeDo");

  return (
    <section className="border-y border-charcoal/5 bg-warm-white py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <RevealOnScroll>
          <p className="text-lg leading-relaxed text-charcoal/80 md:text-xl md:leading-relaxed">
            {t("body")}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {chipKeys.map((key) => (
              <span
                key={key}
                className="rounded-full border border-gold/30 bg-white px-5 py-2.5 text-sm font-medium text-navy shadow-sm"
              >
                {t(`chips.${key}`)}
              </span>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
