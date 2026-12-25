# MeriCloset

MeriCloset is a multi-brand fashion shop. A shopper can browse lawn, festive, western, and office pieces, ask for a look in plain language, and get a personal **For You** feed.

The shop theme is calm and wearable: teal brand colour, warm paper background, and a closet that helps you decide. This repo is the React client.

[Live shop](https://mericloset.vercel.app) · [API](https://github.com/saadamir1/mericloset-backend)

## Purpose

Help a shopper find the right piece faster, then finish the look.

- Ask for an occasion, colour, or budget, including a few Urdu words such as `shaadi`.
- See pieces that match your taste and what similar shoppers viewed.
- Save, compare, build an outfit, and check out.

## Theme

Everyday and occasion wear in one closet: lawn suits, festive kurtas, western staples, footwear, and jewellery. Light and dark mode. Pill buttons.

## Features

**Shop**
- Home catalog with category, brand, sort, and new arrivals
- Product page with reviews, similar pieces, and complete the look
- Compare looks, wishlist, Stripe checkout, and cash on delivery

**Style help**
- **Ask the closet** (`/shop`) — MiniLM meaning search plus keywords. Try `footwear for a shaadi`.
- **For You** — trained ranker on your views, similar shoppers, and piece text. Short reason chips on each pick.
- **Outfit builder** — pick an occasion and a seed piece, then get a full look
- **Closet** — save catalog pieces you want to keep
- **Milo** — shop chat for product and style questions

**Portals**
- Shopper login, profile, and order flow
- Brand portal: products, uploads, analytics
- Admin portal: brands, users, catalog sheet upload

## Stack

React 18 · TypeScript · Vite · Chakra UI · Zustand · TanStack Query · React Router · Stripe.js

## Run locally

Start the [backend](https://github.com/saadamir1/mericloset-backend) first, including the ML sidecar. Search and For You need that API.

```bash
git clone https://github.com/saadamir1/mericloset.git
cd mericloset
npm install
```

Create `.env.development`:

```env
PORT=5173
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Demo shopper after backend seed: `nia@demo.mericloset.local` / `Demo123!`

The live shop UI is on Vercel. Run the API locally for Ask and For You.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm start` | Same, and open the browser |
| `npm run build` | Type-check and production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

## Limits

- Search reads product text. Demo photos are colour cards, so there is no visual image search.
- The catalog is a 24-item demo set.
- Newsletter signup stays on this device.

## About

University project by Ammar Bin Yasir, Saad Amir, and Talha Tanveer.

- GitHub: [github.com/saadamir1](https://github.com/saadamir1)
- LinkedIn: [in/saadamir](https://linkedin.com/in/saadamir)
