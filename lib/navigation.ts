import { commercialServices } from "@/lib/services/commercial";
import { commercialServicePath } from "@/lib/services/utils";

export type MegaMenuId = "commercial";

export type MegaMenuLink = {
  href: string;
  labelKey: string;
  namespace: "commercial" | "navMenu";
  large?: boolean;
};

export type MegaMenuColumn = {
  headingKey: string;
  links: MegaMenuLink[];
};

export type MegaMenuConfig = {
  id: MegaMenuId;
  pageHref: string;
  exploreAllKey: string;
  columns: MegaMenuColumn[];
};

const commercialFeatured = [
  "businessMatching",
  "partnershipSetup",
  "marketEntryStrategy",
  "businessSetup",
];

function commercialServiceLink(id: string, serviceKey: string, large = false): MegaMenuLink {
  return {
    href: commercialServicePath(id),
    labelKey: `services.${serviceKey}.title`,
    namespace: "commercial",
    large,
  };
}

const commercialServiceKeyById = Object.fromEntries(
  commercialServices.map((s) => [s.id, s.titleKey.replace("services.", "").replace(".title", "")])
) as Record<string, string>;

export const megaMenus: MegaMenuConfig[] = [
  {
    id: "commercial",
    pageHref: "/services",
    exploreAllKey: "exploreAllServices",
    columns: [
      {
        headingKey: "exploreServices",
        links: [
          { href: "/services", labelKey: "exploreAllServices", namespace: "navMenu", large: true },
          ...commercialFeatured.map((key) => {
            const s = commercialServices.find((x) => x.titleKey.includes(key))!;
            return commercialServiceLink(s.id, key, true);
          }),
        ],
      },
      {
        headingKey: "allServices",
        links: commercialServices.map((s) => {
          const key = commercialServiceKeyById[s.id];
          return commercialServiceLink(s.id, key);
        }),
      },
    ],
  },
];

export const simpleNavLinks = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export const megaNavItems = [{ id: "commercial" as const, key: "services" }] as const;
