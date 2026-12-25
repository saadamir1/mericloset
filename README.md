# MeriCloset

A fashion shop that answers a plain-language ask, ranks a personal **For You** feed, and finds similar pieces.

[Live shop](https://mericloset.vercel.app) · [API](https://github.com/saadamir1/mericloset-backend)

Try this: ask `footwear for a shaadi`. Log in as Nia and open **For You**. Open a product to see **Similar pieces**.

## What it does

- **Ask the closet** — type a need in English, or a few Urdu words such as `shaadi`. Search mixes keywords with MiniLM meaning match.
- **For You** — a trained ranker uses what you viewed, what similar shoppers viewed, and the piece text. Each pick can show a short reason.
- **Similar pieces** — nearest items by meaning, on the product page.
- Shop tools: outfit builder, complete the look, cheaper dupes, compare, wishlist, closet, and Milo chat.
- Checkout with Stripe or cash on delivery. Brand and admin portals are included.

## Stack

React 18 · TypeScript · Vite · Chakra UI · Zustand · TanStack Query · React Router · Stripe.js

## Run locally

Start the [backend](https://github.com/saadamir1/mericloset-backend) first, including the ML sidecar.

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

The live shop UI is on Vercel. Run the API locally for search and For You.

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
