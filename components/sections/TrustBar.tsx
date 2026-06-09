"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { useTranslations } from "next-intl";

export function TrustBar() {
  const t = useTranslations("home.trustBar");

  const stats = [
    { value: t("sectors"), label: t("sectorsLabel") },
    { value: t("models"), label: t("modelsLabel") },
    { value: t("market"), label: t("marketLabel") },
    { value: t("response"), label: t("responseLabel") },
  ];

  return (
    <section className="border-y border-charcoal/5 bg-[#f5f5f7] py-12 md:py-14">
      <RevealOnScroll>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6 md:px-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-charcoal/5 bg-white px-4 py-6 text-center shadow-sm md:px-6 md:py-8"
            >
              <p className="font-lato text-lg font-bold leading-snug text-navy md:text-xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-charcoal/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
