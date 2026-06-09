# A&H Travel and Tourism LLC — Full Site Reference

> **Refined Travel. Exceptional Experiences.**  
> Dubai's Most Trusted Travel & Admin Partner

---

## Table of Contents

1. [Company Overview](#company-overview)
2. [Technology Stack](#technology-stack)
3. [Site Architecture](#site-architecture)
4. [Languages & Localization](#languages--localization)
5. [Global Layout & Features](#global-layout--features)
6. [Navigation Structure](#navigation-structure)
7. [Routes & Pages](#routes--pages)
8. [Home Page](#home-page)
9. [Tourism Services](#tourism-services)
10. [Holiday Destinations](#holiday-destinations)
11. [Admin & Visa Services](#admin--visa-services)
12. [About Page](#about-page)
13. [Contact Page](#contact-page)
14. [SEO & Structured Data](#seo--structured-data)
15. [Assets & Media](#assets--media)
16. [Environment Variables](#environment-variables)
17. [Build & Deployment](#build--deployment)

---

## Company Overview

| Field | Value |
|-------|-------|
| **Legal Name** | A&H Travel and Tourism LLC |
| **Arabic Legal Name** | ايه اند اتش للسياحة ش.ذ.م.م |
| **Tagline** | Refined Travel. Exceptional Experiences. |
| **Phone** | +971 52 961 5154 |
| **Email** | contact@ahtraveltourism.com |
| **Address** | England Cluster, International City, Dubai, UAE |
| **Website** | https://ahtraveltourism.com |

### Social Links

| Platform | URL |
|----------|-----|
| WhatsApp | https://wa.me/971529615154 |
| Facebook | https://www.facebook.com/share/1EAL4E9gBi/ |
| Instagram | https://www.instagram.com/a_h.traveltourism/ |
| TikTok | https://www.tiktok.com/@a_h.traveltourism |

### Business Hours

Open **7 days a week**

- **Sat–Thu:** 9am–9pm
- **Fri:** 2pm–9pm

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Typography | Lato |
| i18n | next-intl |
| Forms | react-hook-form + Zod |
| Email | Resend |
| Sitemap | next-sitemap |
| Hosting | AWS Amplify |

---

## Site Architecture

```
app/
├── layout.tsx                    # Root layout
├── [locale]/
│   ├── layout.tsx                # Navbar, Footer, WhatsApp, i18n provider
│   ├── page.tsx                  # Home
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── tourism/
│   │   ├── page.tsx              # Tourism services carousel
│   │   └── [slug]/page.tsx       # Individual tourism service
│   └── admin-services/
│       ├── page.tsx              # Admin services carousel
│       └── [slug]/page.tsx       # Individual admin service
├── actions/contact.ts            # Server action (Resend email)
components/
├── layout/                       # Navbar, Footer, MegaMenu, WhatsApp, LanguageSwitcher
├── sections/                     # Page sections (Hero, CTAs, carousels, etc.)
├── contact/                      # ContactForm
├── motion/                       # PageTransition, RevealOnScroll
└── ui/                           # Button, Card, Input, Logo, etc.
lib/
├── constants.ts                  # Company info, logos, social, maps
├── navigation.ts                 # Mega menu config
├── services/                     # Tourism & admin service definitions
├── images.ts                     # Image path registry
├── partner-logos.ts              # Partner logo strip
├── structured-data.ts            # JSON-LD schema
└── whatsapp.ts                   # WhatsApp link helpers
messages/
├── en.json                       # English (source of truth)
├── ar.json                       # Arabic
├── bn.json                       # Bengali
└── tl.json                       # Tagalog
i18n/
├── routing.ts                    # Locale config
├── navigation.ts                 # Locale-aware Link
└── request.ts                    # Message loading
```

---

## Languages & Localization

| Code | Language | URL Prefix |
|------|----------|------------|
| `en` | English | `/en` (default) |
| `ar` | Arabic | `/ar` |
| `bn` | Bengali | `/bn` |
| `tl` | Tagalog | `/tl` |

- Root `/` redirects to `/en`
- All routes are prefixed with locale: `/[locale]/...`
- Content lives in `messages/{locale}.json`
- HTML `lang` and `dir` attributes set per locale (RTL for Arabic)

---

## Global Layout & Features

Every page includes:

| Feature | Description |
|---------|-------------|
| **Navbar** | Fixed header with logo, mega menus (Tourism & Admin), simple links (Home, About, Contact), language switcher, WhatsApp CTA |
| **Footer** | Quick links, services, contact info, Arabic legal name, social links, copyright |
| **WhatsApp Button** | Floating button on all pages |
| **Page Transitions** | Framer Motion page enter/exit |
| **Scroll Reveals** | Section animations on scroll |
| **Google Analytics** | Optional via `NEXT_PUBLIC_GA_ID` |

---

## Navigation Structure

### Simple Nav Links

| Label | Path |
|-------|------|
| Home | `/` |
| About Us | `/about` |
| Contact | `/contact` |

### Mega Menu — Tourism

**Featured:**
- Air Ticketing
- Umrah Packages
- Desert Safari
- Holiday Packages

**All Tourism Services:** (see [Tourism Services](#tourism-services))

**Holiday Destinations:**
- Thailand, Malaysia, Singapore, Azerbaijan, Vietnam, Myanmar, Europe

### Mega Menu — Admin

**Featured:**
- Employment Visa
- Family Visa
- Tourist Visa
- Business Setup

**All Admin Services:** (see [Admin & Visa Services](#admin--visa-services))

---

## Routes & Pages

| Page | Route Pattern | Static |
|------|---------------|--------|
| Home | `/[locale]` | Yes |
| Tourism Hub | `/[locale]/tourism` | Yes |
| Tourism Service | `/[locale]/tourism/[slug]` | Yes (10 slugs × 4 locales) |
| Admin Hub | `/[locale]/admin-services` | Yes |
| Admin Service | `/[locale]/admin-services/[slug]` | Yes (14 slugs × 4 locales) |
| About | `/[locale]/about` | Yes |
| Contact | `/[locale]/contact` | Yes |

### Tourism Service Slugs

| Slug | Service |
|------|---------|
| `air-ticketing` | Air Ticketing |
| `visit-work-visa` | UAE Visit & Work Visa |
| `hotel-booking` | Hotel Booking |
| `holiday-packages` | Holiday Packages (+ destinations) |
| `cruise-tours` | Cruise Tours |
| `umrah-packages` | Umrah Packages |
| `desert-safari` | Desert Safari |
| `horse-riding` | Horse Riding |
| `travel-insurance` | Travel Insurance |
| `airport-pickup` | Airport Transfers |

### Admin Service Slugs

| Slug | Service |
|------|---------|
| `employment-visa` | Employment Visa (2 Years) |
| `family-visa` | Family Residence Visa |
| `tourist-visa` | UAE Tourist Visa |
| `schengen-visa` | Schengen Visa |
| `tasheel` | Tas-Heel Services |
| `amer` | Amer Services (ICA & GDRFA) |
| `emirates-id` | Emirates ID & Medical Fitness |
| `ded` | DED & Economic Services |
| `business-setup` | Business Setup in Dubai |
| `pro-services` | PRO Services |
| `document-typing` | Document Typing |
| `translation` | Translation Services |
| `ejari` | Ejari Registration |
| `medical-insurance` | Medical & Stamping Insurance |

---

## Home Page

**Meta Title:** A&H Travel and Tourism LLC | Dubai's Trusted Travel & Visa Partner

**Sections (top to bottom):**

### 1. Hero
- **Headline:** Your World Awaits. / We Handle Everything Else.
- **Subheadline:** From dream holidays to Dubai visas, air tickets to business setup — seamless service from International City.
- **CTAs:** Explore Our Services | WhatsApp Us Now
- **Video:** `intro.webm` (desktop) + `intro.mp4` (mobile/Safari) with mute/unmute toggle

### 2. Trust Bar
| Stat | Label |
|------|-------|
| — | Happy Clients |
| — | Destinations Covered |
| — | Admin Services |
| — | Available 7 Days a Week |

### 3. Service Overview Cards
- **Tourism:** "Go Anywhere. Worry About Nothing." → See All Tourism Services
- **Admin:** "UAE Paperwork. Done Right." → See All Admin Services

### 4. Why Choose Section (Pillars)
| Pillar | Description |
|--------|-------------|
| Reliable | Full accountability on documentation and travel plans |
| Fast | Faster than standard timelines |
| Affordable | Premium service at every budget |
| Professional | Licensed, experienced, fluent in UAE systems |

### 5. Featured Services Grid
- Air Tickets
- Employment Visa
- Umrah Packages
- Desert Safari
- Hotel Booking
- Document Typing

### 6. Testimonials Carousel
Four client testimonials from Pakistan, Philippines, Bangladesh, and India.

### 7. Logo Strap
Partner and airline logos marquee.

### 8. CTA Banner
- **Title:** Ready to Go Somewhere?
- **Subtitle:** Or just need your UAE paperwork handled?
- **CTA:** WhatsApp Us Right Now

---

## Tourism Services

### Air Ticketing, Domestic & International
- **Slug:** `air-ticketing`
- **Price:** Competitive fares on all routes
- **Includes:** All major airlines, domestic routes, group bookings, same-day ticketing, e-ticket via WhatsApp

### UAE Visit Visa & Work Visa
- **Slug:** `visit-work-visa`
- **Price:** Assistance from AED 350
- **Includes:** 30/60-day visas, single/multiple entry, work permits, status tracking, rejection support

### Hotel Booking, Budget to 5-Star Luxury
- **Slug:** `hotel-booking`
- **Price:** Rooms from AED 150/night
- **Includes:** UAE & international hotels, group bookings, honeymoon packages

### Holiday Packages, Curated for Every Traveller
- **Slug:** `holiday-packages`
- **Price:** Packages from AED 999 per person
- **Includes:** Flights, hotels, transfers, tours, custom add-ons
- **Destinations:** See [Holiday Destinations](#holiday-destinations)

### Cruise Tours, Sail the World in Style
- **Slug:** `cruise-tours`
- **Price:** Gulf cruises from AED 599 per person
- **Includes:** Dubai–Oman, Mediterranean, Southeast Asia cruises, pre/post hotel

### Umrah Packages, By Air & By Bus
- **Slug:** `umrah-packages`
- **Price:** From AED 1,200 (bus) | From AED 2,500 (air, 3-star)
- **Includes:** Flights, hotels near Haram, transfers, Ziyarat, group/private options

### Desert Safari Dubai
- **Slug:** `desert-safari`
- **Price:** Evening from AED 150 | Morning from AED 120
- **Includes:** Pickup/drop-off, dune bashing, camel rides, henna, BBQ dinner, live shows

### Horse Riding Dubai
- **Slug:** `horse-riding`
- **Price:** From AED 200 (30 min)
- **Includes:** Hotel transfer, 30/60/90 min sessions, instructor, desert or beach rides

### Travel Insurance
- **Slug:** `travel-insurance`
- **Price:** From AED 45
- **Includes:** Medical emergencies, evacuation, cancellation, lost baggage, 24/7 hotline

### Airport Transfers Dubai
- **Slug:** `airport-pickup`
- **Price:** From AED 60 (saloon, one way)
- **Includes:** Meet & greet, name board, private vehicles, flight monitoring

---

## Holiday Destinations

All destinations are part of the **Holiday Packages** service page.

| Destination | Highlights | From |
|-------------|------------|------|
| **Thailand** | Grand Palace, Phi Phi Islands, Floating Markets, Muay Thai | AED 1,499 pp · 5N/6D |
| **Malaysia** | Petronas Towers, Batu Caves, Langkawi, Penang Heritage | AED 1,299 pp · 5N/6D |
| **Singapore** | Marina Bay Sands, Gardens by the Bay, Universal Studios | AED 1,799 pp · 4N/5D |
| **Azerbaijan (Baku)** | Flame Towers, Old City, Gobustan, Mud Volcanoes | AED 999 pp · 4N/5D |
| **Vietnam** | Ha Long Bay, Hoi An, Hue, Mekong Delta | AED 1,399 pp · 6N/7D |
| **Myanmar** | Shwedagon Pagoda, Bagan, Inle Lake, Mandalay Hill | AED 1,599 pp · 6N/7D |
| **Europe** | Paris, Rome, Istanbul, Barcelona (Schengen visa assistance) | AED 3,499 pp · 7N/8D |

Each destination has a dedicated WhatsApp enquiry message and CTA button.

---

## Admin & Visa Services

### Employment Visa UAE, 2 Years
- **Slug:** `employment-visa`
- **Price:** Processing 2–3 weeks (express available)
- **Includes:** Work permit, entry permit, medical, Emirates ID, labour contract, visa stamping

### Family Residence Visa, UAE
- **Slug:** `family-visa`
- **Price:** From AED 2,800
- **Includes:** Spouse/children sponsorship, entry permit, medical, Emirates ID, renewal

### UAE Tourist Visa, 30 & 60 Days
- **Slug:** `tourist-visa`
- **Price:** From AED 350 · 3–5 working days
- **Includes:** 30/60-day single entry, multiple entry, visa on arrival, overstay clearance

### Schengen Visa & Europe Tourist Visa
- **Slug:** `schengen-visa`
- **Price:** Assistance from AED 500
- **Includes:** Document checklist, cover letter, itinerary, VFS booking, application review

### Tas-Heel Services
- **Slug:** `tasheel`
- **Price:** From AED 50
- **Includes:** Labour contracts, work permits, labour cards, salary certificates, MOHRE fines

### Amer Services, ICA & GDRFA
- **Slug:** `amer`
- **Price:** From AED 75
- **Includes:** Status changes, entry permits, entry bans, overstay fines, visa cancellation

### Emirates ID & Medical Fitness
- **Slug:** `emirates-id`
- **Price:** From AED 370
- **Includes:** New/renewal applications, medical booking, report submission, tracking

### DED & Economic Services
- **Slug:** `ded`
- **Price:** Fees vary
- **Includes:** Trade license application/renewal, approvals, e-channel subscription

### Business Setup in Dubai
- **Slug:** `business-setup`
- **Price:** Packages from AED 8,999
- **Includes:** Mainland & free zone, trade name, MOA, office space, bank guidance, visa quota

### PRO Services, Full Document Clearance
- **Slug:** `pro-services`
- **Price:** From AED 150 per transaction
- **Includes:** Ministry visits, MOFA/embassy attestation, certificates, police clearance, NOC

### Document Typing, All Government Forms
- **Slug:** `document-typing`
- **Price:** From AED 25 per page
- **Includes:** Visa forms, Ejari, power of attorney, business letters, MOA, court documents

### Translation Services, Legal & General
- **Slug:** `translation`
- **Price:** From AED 40 per page
- **Includes:** Certified Arabic ↔ English, Urdu, Hindi, Tagalog, Bengali, Malayalam

### Ejari Registration & Renewal
- **Slug:** `ejari`
- **Price:** From AED 220 (same day in most cases)
- **Includes:** New registration, renewal, cancellation

### Medical & Stamping Insurance
- **Slug:** `medical-insurance`
- **Price:** From AED 600/year
- **Includes:** Stamping insurance, DHA-approved plans, family & group packages

---

## About Page

**Meta Title:** About A&H Travel and Tourism LLC | Dubai

### Sections

| Section | Content |
|---------|---------|
| **Hero** | Built for the People Who Make Dubai Home |
| **Mission** | Reliable, convenient, customer-focused travel and visa solutions |
| **Vision** | Trusted leading travel partner in Dubai |
| **Story** | Founded in International City; 2,500+ clients served |
| **Team** | Rezaul Karim (Travel Consultant), Cherry Win (Travel Consultant), Angelika Fernandez (Social Media Manager), Saiful Islam (Marketing Manager) |
| **Gallery** | 9 office/work photos |
| **Values** | Honesty First, Community Rooted, Excellence in Execution, Always Accessible |
| **Partners** | Partner logo strip |

---

## Contact Page

**Meta Title:** Contact A&H Travel | International City, Dubai

### Sections

| Section | Content |
|---------|---------|
| **Hero** | We're One Message Away |
| **Hours** | Open 7 days · Sat–Thu 9am–9pm · Fri 2pm–9pm |
| **Contact Form** | Name, phone, email, service dropdown, message |
| **Visit Us** | Address, map embed, Arabic address |

### Contact Form Services Dropdown

- Air Ticketing
- Hotel Booking
- Tour Package
- Employment Visa
- Tourist Visa
- Umrah Package
- Desert Safari
- Document Typing
- Business Setup
- Amer Services
- Other

### Form Behavior

- Validated with Zod (server-side)
- Sends email via Resend to `CONTACT_TO_EMAIL`
- Honeypot field (`website`) for spam protection
- Success/error states with WhatsApp fallback message

---

## SEO & Structured Data

### Page Metadata (per locale)

| Page | Title Key | Description Focus |
|------|-----------|-------------------|
| Home | `metadata.home` | Travel agency Dubai, visas, Umrah, desert safari |
| Tourism | `metadata.tourism` | Air tickets, hotels, Umrah, cruises, insurance |
| Admin | `metadata.admin` | Employment visa, Emirates ID, Tas-Heel, Amer, DED |
| About | `metadata.about` | Mission, vision, story |
| Contact | `metadata.contact` | Visit, call, WhatsApp |

### JSON-LD (Home Page)

- **Type:** `TravelAgency`
- **Name:** A&H Travel and Tourism LLC
- **URL:** https://ahtraveltourism.com
- **Geo:** 25.1682, 55.4083 (International City, Dubai)
- **Opening Hours:** Mon–Sat 09:00–19:00

### Sitemap

Generated automatically on build via `next-sitemap` (`postbuild` script).

---

## Assets & Media

### Brand Logos

| File | Use |
|------|-----|
| `public/images/Logo/logo.png` | Dark backgrounds (white wordmark) |
| `public/images/Logo/logo2.png` | Light backgrounds |
| `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` | Favicon (synced from logo2) |

### Hero Video

| File | Use |
|------|-----|
| `public/videos/intro.webm` | Desktop |
| `public/videos/intro.mp4` | Mobile / Safari |

### Service Images

All service images are WebP in `public/images/` (see `lib/images.ts` for full registry).

### About & Team Images

- `public/images/about/` — hero, mission, vision, gallery (9 photos)
- `public/images/team/` — team member portraits

### Partner Logos

- `public/images/Logo/Other logos/`
- `public/images/Logo/Air Travels/2x/`

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | Yes (contact form) | Resend API key |
| `RESEND_FROM_EMAIL` | Yes | Verified sender address |
| `CONTACT_TO_EMAIL` | Yes | Enquiry recipient |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | Default: 971529615154 |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics ID |

---

## Build & Deployment

### Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000 → redirects to `/en`

### Production Build

```bash
npm run build   # runs next build + next-sitemap
npm start
```

### AWS Amplify

1. Connect repository
2. Set environment variables from `.env.example`
3. Build uses `amplify.yml` automatically

---

## Service Detail Page Template

Every tourism and admin service detail page includes:

1. **Back link** — to parent hub (Tourism or Admin)
2. **Service hero image**
3. **Title & short copy**
4. **Full description**
5. **What's included** (bullet list)
6. **Pricing**
7. **Enquiry card** — CTA button + WhatsApp deep link with pre-filled message

Holiday Packages additionally renders the **Holiday Destinations** grid below the service detail.

---

## WhatsApp Integration

- Global floating button on all pages
- Per-service pre-filled messages (from translation keys)
- Per-destination pre-filled messages (holiday packages)
- Navbar CTA button
- Contact page direct chat prompt
- Number: +971 52 961 5154

---

*Document generated from the A&H Travel codebase. Content source: `messages/en.json`.*
