"use client";

import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BLUR_DATA_URL } from "@/lib/images";
import { TEAM_DIRECTOR, TEAM_MEMBERS, type TeamMember } from "@/lib/team";
import Image from "next/image";
import { useTranslations } from "next-intl";

function TeamCard({ member, featured = false }: { member: TeamMember; featured?: boolean }) {
  const t = useTranslations("about.team");

  return (
    <article
      className={
        featured
          ? "mx-auto w-full max-w-xs overflow-hidden rounded-2xl border border-charcoal/5 bg-white shadow-lg shadow-navy/5"
          : "overflow-hidden rounded-2xl border border-charcoal/5 bg-white shadow-sm"
      }
    >
      <div className={featured ? "relative aspect-[3/4] w-full" : "relative aspect-[3/4] w-full"}>
        <Image
          src={member.image}
          alt={t(member.nameKey)}
          fill
          className="object-cover object-top"
          sizes={featured ? "320px" : "(max-width: 768px) 50vw, 25vw"}
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
        />
      </div>
      <div className={featured ? "px-6 py-5 text-center" : "px-4 py-4 text-center md:px-5 md:py-5"}>
        <h3
          className={
            featured
              ? "font-heading text-xl font-semibold text-navy"
              : "font-heading text-base font-semibold text-navy md:text-lg"
          }
        >
          {t(member.nameKey)}
        </h3>
        <p className="mt-1 text-sm font-medium text-gold md:text-base">{t(member.roleKey)}</p>
      </div>
    </article>
  );
}

export function TeamSection() {
  const t = useTranslations("about.team");

  return (
    <section className="section-padding bg-warm-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <RevealOnScroll>
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="mt-12 flex justify-center">
            <TeamCard member={TEAM_DIRECTOR} featured />
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <RevealOnScroll key={member.id} delay={0.05 * idx}>
              <TeamCard member={member} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
