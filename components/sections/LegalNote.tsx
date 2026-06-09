"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Scale } from "lucide-react";
import { useTranslations } from "next-intl";

export function LegalNote() {
  const t = useTranslations("home.legal");

  return (
    <section className="section-padding bg-navy">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <RevealOnScroll>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-10">
            <div className="flex items-start gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15">
                <Scale className="h-6 w-6 text-gold" />
              </span>
              <div>
                <h2 className="font-heading text-xl font-semibold text-warm-white md:text-2xl">
                  {t("title")}
                </h2>
                <p className="mt-4 leading-relaxed text-warm-white/75 md:text-lg">{t("body")}</p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
