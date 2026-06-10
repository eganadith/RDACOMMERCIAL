export const COMPANY = {
  name: "RDA Commercial Brokers LLC",
  shortName: "RDA Commercial Brokers LLC",
  tagline: "We Move Opportunities.",
  taglineSecondary: "UAE Travel & Tourism Market Entry",
  landline: "(04) 565 5882",
  landlineTel: "+97145655882",
  whatsapp: "+971 56 776 5095",
  whatsappTel: "971567765095",
  email: "info@rdacommercial.com",
  address: "682 Al Bahar Building, Al Khabeesi, Deira, Dubai, United Arab Emirates",
  poBox: "11372",
  addressAr: "682 مبنى البحر، الخبيسي، ديرة، دبي، الإمارات العربية المتحدة",
  arabicLegalName: "آر دي ايه للوساطة التجارية ش.ذ.م.م",
  website: "https://rdacommercial.com",
} as const;

export const COMPANY_ADDRESS = `${COMPANY.address} · P.O. Box ${COMPANY.poBox}`;

export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.5!2d55.332!3d25.271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d8b8b8b8b8b%3A0x0!2sAl%20Khabeesi%2C%20Deira%20-%20Dubai!5e0!3m2!1sen!2sae!4v1";

export const HERO_VIDEO = {
  webm: "/videos/RDA.webm",
  mp4: "/videos/RDA.mp4",
} as const;

export const LOGO = {
  onDark: {
    src: "/images/Logo/logo.webp",
    width: 1285,
    height: 1281,
  },
  onLight: {
    src: "/images/Logo/logo2.webp",
    width: 1285,
    height: 1281,
  },
} as const;

export const SOCIAL = {
  whatsapp: `https://wa.me/${COMPANY.whatsappTel}`,
  facebook:
    "https://www.facebook.com/share/1EAL4E9gBi/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/a_h.traveltourism/",
  tiktok: "https://www.tiktok.com/@a_h.traveltourism",
} as const;
