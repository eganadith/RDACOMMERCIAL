import { ServiceBackLink } from "@/components/sections/ServiceBackLink";
import { ServiceDetailView } from "@/components/sections/ServiceDetailView";
import { routing } from "@/i18n/routing";
import { commercialServices } from "@/lib/services/commercial";
import { getCommercialService } from "@/lib/services/utils";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    commercialServices.map((service) => ({ locale, slug: service.id }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getCommercialService(slug);
  if (!service) return {};

  const t = await getTranslations({ locale, namespace: "commercial" });
  return {
    title: t(service.titleKey),
    description: t(service.shortCopyKey),
    openGraph: {
      title: t(service.titleKey),
      description: t(service.shortCopyKey),
      locale,
    },
  };
}

export default async function CommercialServicePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const service = getCommercialService(slug);
  if (!service) notFound();

  return (
    <>
      <section className="border-b border-charcoal/5 bg-warm-white pt-24 pb-10 md:pt-28 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <ServiceBackLink />
        </div>
      </section>
      <section className="section-padding bg-warm-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <ServiceDetailView namespace="commercial" service={service} />
        </div>
      </section>
    </>
  );
}
