# Terminal trace

## 2026-12-24

- Cloned frontend to `D:\MYAPPS\mericloset`
- Atlas SRV for old cluster failed DNS; local demo will not depend on it
- `npm install` with cache `D:\MYAPPS\.npm-cache`
- Vite on `http://127.0.0.1:5174` (5173 held by Innovo)
- `.env.development.local` points API at `http://localhost:3001/api/v1`
- About page restored to original brand wording. Public README no longer says later upgrade.
- MiniLM Ask page `/shop`, home Ask box, PDP Similar pieces. Vite still on 5174.
- Browser: shaadi footwear → Gold khussa; gift jewellery → Pearl drop earrings; For You uses trained ranker; outfit builder Meaning match.

## 2026-12-25

- Atlas host `mericloset.cvzzz.mongodb.net` DNS does not exist. Local mongod 7.0.16 started on `127.0.0.1:27017`, data `D:\MYAPPS\mongodb\data`.
- Shop `http://127.0.0.1:5174`, API 3001, ML 3010. Login nia. Ask shaadi → Gold khussa. For You trained-ranker.
- Browser after recsys retrain: nia For You shows trained-ranker copy; first card Black lawn with white border. Ask shaadi still Gold khussa.
- README rewrite only. No new install. Local shop still 5174.
- README pass 2: purpose, theme, features. No install.
- Cart-handoff research: curl docs + live brand homepages/`/.well-known/ucp` into `D:\MYAPPS\mericloset\research_notes\Brand redirect quantity handoff\_fetch`. Notes: `cart_handoff.md`. No app install. Shop still 5174.
- Report writer: parsed UCP JSON for Outfitters/Generation/Gul Ahmed/Alkaram `/buy` endpoints. Wrote `D:\MYAPPS\mericloset\reports\Brand redirect quantity handoff.md`. No install.
- Closet slice: `npm run seed` on local Mongo so brand websites and readable SVG ink land. Restarted API on 3001. Vite stayed 5174. No new install. Caches still on D:.
- Browser: nia closet 4 pieces, note “Need 5 for Eid” saved, Khaadi filter, compare 3, PDP In closet + View on Khaadi, `/checkout` brand-store page, wishlist closet/compare/brand actions.
- README pass 3: closet shop copy. No install. Shop still 5174.
- README pass 4: AI-assisted closet wording. No install.
- README pass 5: recommendation module wording. No install.
- README pass 6: checked live Vercel + Heroku. Heroku `/health` and `/products` 404. No install.
- Complete the look switched to `/intelligence/complete-the-look` first. Compared Ivory chikankari old vs new lists. No install.
- Closet/wishlist wardrobe UI. Rewrote `uploads/seed/*.svg` with `node scripts/rewriteSeedArt.js` (no Mongo write). Shop 5174, API 3001. Committed FE `918774e`, BE `83ac6be`.
- Home strip fix: For You / Recently viewed images 240px contain. Brand tiles + occasion doors. Bottom cards replace shipping copy. Browser: strip images 304x240; Khaadi tile → 5 products; Eid → Ask lawn results. No new install. Shop 5174, API 3001, ML 3010.
- Home polish: colorful job/brand/occasion/type cards; For You rail 8 cards overflow auto; Footwear → 2 products; Khaadi after Footwear → 5 Khaadi products. No new install.
- Home layout split: Start here slim row; brand circles; Dress for edit; type chips. Footwear chip → 2 products; Khaadi after Footwear → 5. No new install.
- Push close: commit home slice, then push FE and BE master. Leave research_notes dumps and BE node_modules uncommitted.
- Catalog check: unfiltered Showing 1-12 of 24. Sapphire 4 of 4. Footwear 2 of 2. All categories / All brands restore 24. `npx tsc -p tsconfig.app.json --noEmit` exit 0. No new install. Shop 5174, API 3001, ML 3010. Push close: commit catalog filter slice, then push FE master. BE already on origin. Leave research_notes dumps and BE node_modules uncommitted.
- Admin/brand dark mode: `npx tsc -p tsconfig.app.json --noEmit` exit 0. Browser: `/admin` and `/brand` dark then light. Header `rgb(38,41,48)` dark / white light. Heading light on dark. Table head `rgb(60,63,71)`. No new install. Shop 5174, API 3001, ML 3010 still 200. Not committed.

## 2026-12-26

- Catalog count: live API 24. No scrape script in FE. Resume 500+ not in this repo. Search trial ran in the backend. Shop 5174, API 3001, ML 3010 still 200.
- Meaning retest ran in the backend. Live `bridal feet` put Gold khussa 4th. Shop 5174, API 3001, ML 3010 still 200.
- H&M sample test ran in the backend. Live shop still 24 products. Shop 5174, API 3001, ML 3010 still 200.
- Shop, API, and ML were down and were restarted. 50k H&M test ran in the backend. Shop 5174, API 3001, ML 3010 still 200.
- Overnight backend combo search finished. Live shop still 24. Shop 5174, API 3001, ML 3010 still 200.
- Live 24 winner retest ran in the backend. Shop search unchanged. Shop 5174 still 200.

## 2026-12-27

- Shop, API, ML, Mongo were down and were restarted. Ask search now BGE-base + SPLADE.
- Browser: `/shop?q=bridal feet` → Gold khussa pair first. Hint `footwear for a shaadi` → Gold khussa pair first.
- Shop 5174, API 3001, ML 3010, Mongo 27017 up. Innovo 5173 / 3000 left running. Not committed.
- GitHub description updated with `gh repo edit` as saadamir1. No code push.
- Roman Urdu Ask: backend translates then searches. Browser `/shop?q=dulhan ke joote` → Gold khussa pair first. `/shop?q=daftar ke joote` → Tan leather loafers 4th. English shaadi still Gold khussa first. Servers left up. Not committed.
- Brand billing: restarted API 3001. Brand login `khaadi@demo.mericloset.local`. Stripe test Checkout PKR 4999. Success featured Blush formal straight pants. Home Featured row showed it. Shop 5174, API 3001, ML 3010 left up. Not committed.
- Billing polish: restarted API 3001. Browser `/brand/billing` piece cards + summary. Pay opened Stripe Checkout as MeriCloset, PKR 4999, teal Pay. Back showed canceled banner. Success receipt confirmed Mint lawn dupatta set. Dark and light checked. 5174/3001/3010 left up. Not committed.
- Billing layout: BrandLayout and AdminLayout marginLeft 200 → 240. Success page restyled as receipt. Browser: billing cards clear sidebar; paid success shows Mint lawn dupatta set Rs. 4,999; admin content starts at 260px. `npx tsc -p tsconfig.app.json --noEmit` exit 0. 5174/3001/3010 left up.
- Portal dark mode: moon/sun toggle on brand and admin sidebars. Browser: admin dark readable; brand dashboard and billing dark then light. `npx tsc -p tsconfig.app.json --noEmit` exit 0. Shop 5174 left up.
- Portal theme row restyle: labeled Dark mode / Light mode above Logout. Browser: brand billing light+dark; admin dashboard dark+light. `npx tsc -p tsconfig.app.json --noEmit` exit 0. 5174 left up.
- README: shop now names Stripe Checkout and the pay webhook.
- README trim: shop webhook essay removed. Featured stays one short Stripe Checkout line.
