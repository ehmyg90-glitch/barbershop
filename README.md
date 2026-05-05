# 💈 King's Cut Barbershop Website

A premium barber shop website built with **Next.js 14** + **Tailwind CSS**, ready for Vercel.

## Sections
- **Hero** — Full-screen with background photo, animated entrance, stats
- **Services** — 6 service cards with hover effects
- **Pricing** — 3 packages + add-ons table
- **Gallery** — 6 photos with lightbox (click to enlarge)
- **Contact** — WhatsApp booking + hours + address

## Quick Customization

### 1. Shop Details
Edit `components/Contact.tsx` (top constants):
```ts
const WHATSAPP_NUMBER = "15551234567"; // your number without +
const SHOP_EMAIL = "hello@kingscut.com";
const SHOP_PHONE = "(555) 123-4567";
const SHOP_ADDRESS = "123 Main Street...";
const SHOP_HOURS = [...];
```

Also update `components/WhatsAppFAB.tsx` with the same number.

### 2. Shop Name & SEO
Edit `app/layout.tsx`:
- Change `"King's Cut Barbershop"` to your name
- Update the description

Also update `components/Navbar.tsx` and `components/Footer.tsx`.

### 3. Services & Pricing
- Edit `components/Services.tsx` — change the `services` array
- Edit `components/Pricing.tsx` — change `plans` and `addons`

### 4. Gallery Photos
Edit `components/Gallery.tsx` — replace Unsplash URLs with your own photos.

### 5. Hero Background
Edit `components/Hero.tsx` — replace the `backgroundImage` URL.

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install
npx vercel --prod
```

### Option B — GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click **Deploy** — that's it!

No env vars needed. Zero config.

---

## Local Dev
```bash
npm install
npm run dev
# → http://localhost:3000
```
