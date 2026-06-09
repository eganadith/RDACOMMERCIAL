/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://rdacommercial.com",
  generateRobotsTxt: true,
  alternateRefs: [
    { href: "https://rdacommercial.com/en", hreflang: "en" },
    { href: "https://rdacommercial.com/ar", hreflang: "ar" },
    { href: "https://rdacommercial.com/bn", hreflang: "bn" },
    { href: "https://rdacommercial.com/tl", hreflang: "tl" },
  ],
  additionalPaths: async (config) => {
    const locales = ["en", "ar", "bn", "tl"];
    const routes = ["", "/services", "/about", "/contact", "/privacy"];
    const serviceSlugs = [
      "business-matching",
      "partnership-setup",
      "market-entry-strategy",
      "business-setup",
      "banking-introductions",
      "deal-structuring",
      "visa-collaboration",
      "corporate-pro",
    ];
    const paths = [];
    for (const locale of locales) {
      for (const route of routes) {
        paths.push(await config.transform(config, `/${locale}${route}`));
      }
      for (const slug of serviceSlugs) {
        paths.push(await config.transform(config, `/${locale}/services/${slug}`));
      }
    }
    return paths;
  },
};
