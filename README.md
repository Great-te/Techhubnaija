# TechHub Naija

TechHub Naija is a Nigerian technology retail and solutions hub for individuals, businesses and creators. It supplies devices, IT and networking equipment, accessories, and livestreaming/studio gear, with practical product-selection and setup guidance.

## Features

- Responsive catalogue for laptops, smartphones, computers, cameras, networking devices, audio, tablets, gaming and accessories.
- Product details, category/search navigation and customer shopping cart.
- Customer registration, email/password sign-in, session persistence and password reset with Supabase Auth.
- 61 catalogue items across laptops, phones, computers, cameras, networking, audio, tablets, gaming, accessories and live-streaming equipment.
- All 61 catalogue listings display a Nigerian-naira price. Some are supplier references and the remaining 16 are clearly labelled as indicative estimates pending supplier confirmation.
- Customer checkout and server-side order creation through a Supabase Edge Function.\n- Supabase Postgres tables for products, profiles, carts, orders and contact messages.
- Row Level Security (RLS) to isolate customer profiles, carts and orders.
- Animated in-page loading states and a canvas-driven favicon spinner for Supabase requests.
- Vercel-ready single-page application routing.

## Stack

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router and Supabase.

## Local development

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/Great-te/Techhubnaija.git
cd Techhubnaija
npm install
npm run dev
```

The Vite development server uses port 8080 by default.

## Environment variables

The app connects directly to the TechHub Naija Supabase project. Keep local `.env` files untracked; set these browser-safe values in Vercel Project Settings → Environment Variables:

```env
VITE_SUPABASE_URL=https://jqvlukbigjaeqsrgculs.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Never put a Supabase secret/service-role key in browser code or any `VITE_*` variable.

## Database

- `products`: catalogue, prices, stock and product metadata.
- `profiles`: customer profile linked to Supabase Auth.
- `cart`: per-customer cart items.
- `orders`: customer order records and item snapshots.
- `contact_messages`: customer enquiries.

RLS is enabled on every exposed table. Active products are publicly readable; profile, cart and order reads are restricted to the authenticated owner. Contact messages accept validated public inserts.

## Checks

```bash
npm run lint
npm run build
npm run preview
```

## Vercel deployment

1. Import this repository into Vercel and select the Vite preset.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` if overriding the built-in defaults.
3. Deploy the `main` branch.
4. In Supabase Authentication → URL Configuration, set Site URL to `https://techhubnaija.vercel.app` and add `https://techhubnaija.vercel.app/**` to the Redirect URLs allowlist. Remove obsolete Lovable redirect entries.
5. Configure SMTP/email delivery for customer confirmation and password-reset emails.

## Pricing and availability

Device prices and stock can change frequently. Confirm the final price, condition, warranty and availability before payment. Update catalogue records in Supabase `products`; use `price_last_verified_at` and `price_note` to record price freshness.

## Security

- Do not commit local `.env` files.
- Never expose secret/service-role keys in the browser.
- Keep RLS enabled and review policies whenever the schema changes.
- Payment provider credentials belong in server-side secrets, never frontend source.
