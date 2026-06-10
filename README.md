# RDA Commercial Brokers LLC

Commercial brokerage website for Dubai, UAE.

## Stack

- Next.js 14 (App Router)
- Tailwind CSS + Framer Motion
- next-intl (EN, AR, BN, TL)
- Resend (contact form)
- Vercel (hosting)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Vercel environment variables

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | Resend API key for the contact form |
| `RESEND_FROM_EMAIL` | Verified sender address |
| `CONTACT_TO_EMAIL` | Recipient for enquiries (defaults to `info@rdacommercial.com`) |
| `SITE_URL` | Production URL (e.g. `https://rdacommercial.com`) |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics ID |

## Build

```bash
npm run build
npm start
```
