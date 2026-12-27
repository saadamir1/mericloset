# MeriCloset

MeriCloset is an AI-assisted closet across brands. A shopper can browse lawn, festive, western, and office pieces from different stores, compare them in one place, save a personal closet, ask in plain words, get For You picks, and then open the brand store to buy.

The theme is calm and wearable: teal brand colour, warm paper background, and a closet that helps you decide. This repo is the React client.

[Live shop UI](https://mericloset.vercel.app) · [API](https://github.com/saadamir1/mericloset-backend)

## Purpose

Keep favourite pieces from many brands in one closet, so a shopper does not have to visit each store and forget the last one.

- Compare price, colour, and details side by side.
- Save pieces, add a note, and get AI help from the recommendation module: For You picks, similar pieces, and outfit ideas.
- Open the brand store when ready to buy. MeriCloset does not take the order.

## Theme

Everyday and occasion wear in one closet: lawn suits, festive kurtas, western staples, footwear, and jewellery. Light and dark mode. Pill buttons.

## Features

**Shop**
- Home catalog with category, brand, sort, new arrivals, and add to closet
- Product page with a write-review form, similar pieces, complete the look, cheaper value picks, and a brand-store link
- Compare looks, wishlist, and closet. No shopper checkout.
- Home **Featured** row shows paid brand slots. Ask, For You, and compare stay unpaid.

**AI style help**
- **Ask the closet** (`/shop`) — BGE-base meaning search plus SPLADE keywords. Roman Urdu asks are translated, then searched. Try `footwear for a shaadi` or `dulhan ke joote`.
- **Recommendation module / For You** (`/recommendations`) — personal picks from views, similar shoppers, piece text, and a trained ranker. A 30-second style quiz helps when there is no history yet. Short reason chips on each pick.
- **Similar pieces** — nearest catalog matches on the product page
- **Complete the look** and **cheaper value picks** — related pieces, and similar vibe at a lower price
- **Outfit builder** — pick an occasion and a seed piece, then get a full look
- **Closet** — save pieces from many brands, search, filter by brand, add a note, compare, then open the brand store
- **Milo** — shop chat for product and style questions

**Portals**
- Shopper login, profile, closet, and wishlist
- Brand portal: products, uploads, analytics, and Stripe Checkout for a 7-day Featured listing
- Admin portal: brands, users, and products. Catalog sheet upload lives at `/upload-products`.

## Stack

React 18 · TypeScript · Vite · Chakra UI · Zustand · TanStack Query · React Router · Stripe Checkout

## Run locally

Start the [backend](https://github.com/saadamir1/mericloset-backend) first, including the ML sidecar. The catalog, closet, Ask, and For You all need that API.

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
Demo brand: `khaadi@demo.mericloset.local` / `Demo123!` — login as seller, then open Billing.

The live shop UI is on Vercel. The hosted API it still points to is not answering, so run the API locally for the catalog, closet, Ask, and For You.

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
- Brand links open the official store home, because these pieces have no product-page URL.
- Newsletter signup stays on this device.
- Compare holds up to 3 pieces.
- Brand Featured listing uses Stripe test Checkout. Shoppers still buy on the brand store.

## About

University project by Ammar Bin Yasir, Saad Amir, and Talha Tanveer.

- GitHub: [github.com/saadamir1](https://github.com/saadamir1)
- LinkedIn: [in/saadamir](https://linkedin.com/in/saadamir)
