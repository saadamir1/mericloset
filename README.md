# MeriCloset — Frontend

MeriCloset is a multi-brand fashion shop with a personal “For You” feed, outfit builder, compare, wishlist, and closet. The original 2024 build was a BSc Computer Science final year project by **Ammar Bin Yasir**, **Saad Amir**, and **Talha Tanveer**. This repo is the React client. The later upgrade keeps that group credit and the original teal / Fraunces look, and finishes the recommendation surfaces that were only sketched in the FYP.

Backend: [mericloset-backend](https://github.com/saadamir1/mericloset-backend).

## What's in it

- **For You** — hybrid ranker: item-item collaborative filtering, TF-IDF content, style-quiz cold start, popularity fallback, then diversity re-rank
- **Why this pick** — short reason chips on the For You page
- **Outfit Builder**, **complete the look**, cheaper dupes, Milo chat
- **Closet** — save catalog pieces you want to keep
- Search, filters, compare, wishlist, Stripe + cash-on-delivery
- Brand and admin portals
- Light/dark mode, original 2024 visual language (teal, warm paper background, pill buttons)

## Stack

React 18 + TypeScript · Vite · Chakra UI · Zustand · TanStack Query · React Router · Axios · Framer Motion · Stripe.js

## Running it locally

Start the [backend](https://github.com/saadamir1/mericloset-backend) first.

```bash
git clone https://github.com/saadamir1/mericloset.git
cd mericloset
npm install
```

Point `.env.development` at the API:

```env
PORT=5173
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Demo shopper (after backend seed): `nia@demo.mericloset.local` / `Demo123!`

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm start` | Same, but auto-opens the browser |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | ESLint |

## Honest limits

- Ranker is classical IR/CF on the live catalog, not a trained two-tower / CLIP model
- Demo catalog images are local placeholders until brand photos are uploaded
- Newsletter footer stores the intent on this device only

## About this project

University FYP by Ammar Bin Yasir, Saad Amir, and Talha Tanveer. Later portfolio upgrade finished the recommender, closet UI, and broken admin/brand links.

- GitHub: [github.com/saadamir1](https://github.com/saadamir1)
- LinkedIn: [in/saadamir](https://linkedin.com/in/saadamir)
