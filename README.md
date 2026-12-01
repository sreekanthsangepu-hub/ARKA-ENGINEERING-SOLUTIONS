# Arka Engineering Solutions

B2B Mechanical Engineering, Native 3D CAD Modelling, 2D Manufacturing Drawings, Ansys FEA/CFD Simulation, and NDA-Gated CAD RFQ platform.

## Tech Stack
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + Lucide Icons
- **Forms & Validation:** React Hook Form + Zod + `libphonenumber-js`
- **Security:** Mutual NDA confirmation gate, HMAC-SHA256 timing nonces, honeypots, IP rate limiting, and Cloudflare Turnstile verification

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3001`.

## Production Build & Checks

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Environment Variables (`.env.local` / Vercel)
Copy `.env.example` to `.env.local` and configure:
- `NEXT_PUBLIC_SITE_URL`
- `FORM_NONCE_SECRET`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
