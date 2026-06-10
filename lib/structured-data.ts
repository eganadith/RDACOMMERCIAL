import { COMPANY } from "@/lib/constants";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: COMPANY.name,
    description:
      "Commercial brokerage for travel agencies, tour operators, and visa providers entering the UAE market.",
    url: COMPANY.website,
    telephone: COMPANY.landlineTel,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "682 Al Bahar Building, Al Khabeesi",
      addressLocality: "Deira, Dubai",
      postalCode: COMPANY.poBox,
      addressCountry: "AE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.271,
      longitude: 55.332,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
    areaServed: ["AE", "International"],
    serviceType: [
      "Business Matching",
      "Market Entry Strategy",
      "Partnership Setup",
      "Commercial Brokerage",
    ],
  };
}
