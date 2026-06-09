"use client";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { BLUR_DATA_URL, imagePaths } from "@/lib/images";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function CTABanner() {
  const t = useTranslations("home.cta");

  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden">
      <Image
        src={imagePaths.commercialCta}
        alt="Dubai skyline"
        fill
        className="object-cover"
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy/80" />
      <div className="bg-grid-texture absolute inset-0 opacity-30" aria-hidden />
      <RevealOnScroll className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 text-center md:px-8">
        <h2 className="mx-auto max-w-4xl font-heading text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          {t("subtitle")}
        </p>
        <Link href="/contact" className="mt-10 inline-block">
          <Button variant="gold" className="!px-10 !py-3.5 text-base">
            {t("button")}
          </Button>
        </Link>
      </RevealOnScroll>
    </section>
  );
}
