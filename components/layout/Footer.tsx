"use client";

import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { COMPANY, COMPANY_ADDRESS, SOCIAL } from "@/lib/constants";
import { useTranslations } from "next-intl";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-warm-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-4 md:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Logo height={60} background="dark" />
            <div>
              <p className="font-heading text-lg font-semibold">{COMPANY.shortName}</p>
              <p className="text-sm text-warm-white/70">{t("tagline")}</p>
              <p className="text-xs text-warm-white/50">{t("taglineSecondary")}</p>
            </div>
          </div>
          <p className="mt-2 text-sm text-gold/90" dir="rtl">
            {t("arabicName")}
          </p>
          <p className="mt-3 text-xs text-warm-white/50">{t("licensingNote")}</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
            {t("quickLinks")}
          </h3>
          <ul className="space-y-2 text-sm text-warm-white/80">
            <li>
              <Link href="/services" className="hover:text-gold">
                {t("servicesLink")}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gold">
                {t("aboutLink")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold">
                {t("contactLink")}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-gold">
                {t("privacyLink")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
            {t("services")}
          </h3>
          <ul className="space-y-2 text-sm text-warm-white/80">
            <li>{t("serviceList.matching")}</li>
            <li>{t("serviceList.partnerships")}</li>
            <li>{t("serviceList.marketEntry")}</li>
            <li>{t("serviceList.setup")}</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
            {t("contact")}
          </h3>
          <ul className="space-y-2 text-sm text-warm-white/80">
            <li>
              <a href={`tel:${COMPANY.landlineTel}`} className="hover:text-gold">
                {COMPANY.landline}
              </a>
            </li>
            <li>
              <a href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                WhatsApp: {COMPANY.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${COMPANY.email}`} className="hover:text-gold">
                {COMPANY.email}
              </a>
            </li>
            <li>{COMPANY_ADDRESS}</li>
          </ul>
          <div className="mt-6">
            <a
              href={SOCIAL.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-whatsapp/20 p-2 text-whatsapp transition hover:bg-whatsapp hover:text-white"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="space-y-2 border-t border-white/10 py-6 text-center text-sm text-warm-white/60">
        <p>{t("copyright", { year })}</p>
        <p>
          {t("credits")}{" "}
          <a
            href="https://batmedia.ae"
            target="_blank"
            rel="noopener noreferrer"
            className="text-warm-white/80 transition hover:text-gold"
          >
            Batmedia.ae
          </a>
        </p>
      </div>
    </footer>
  );
}
