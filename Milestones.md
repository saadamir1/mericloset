# Milestones

1. 2024 — University FYP storefront (Ammar, Saad, Talha)
2. 2026-09 — Intelligence endpoints + local-ready client notes
3. 2026-12-24 — Hybrid For You, closet UI, local demo catalog E2E
4. 2026-12-24 — About page keeps the original brand wording
5. 2026-12-24 — MiniLM ask-search, similar pieces, trained For You ranker. Same FYP UI.
6. 2026-12-25 — Local demo back up on Mongo 27017, API 3001, ML 3010, shop 5174.
7. 2026-12-25 — For You industry check. Same UI. Ranker retrained; live demo users expanded.
8. 2026-12-25 — README rewritten: Ask, For You, similar pieces first. Short run steps.
9. 2026-12-25 — README expanded: purpose, theme, shop / style / portal features.
10. 2026-12-25 — Research: brand redirect cart/quantity handoff. Shopify permalinks can carry size+qty; most other brands cannot. Notes in `research_notes/Brand redirect quantity handoff/cart_handoff.md`.
11. 2026-12-25 — Report: 5 units on MeriCloset do not survive a normal brand redirect. Remove shopper quantity/checkout; keep closet tools. File: `reports/Brand redirect quantity handoff.md`.
12. 2026-12-25 — Closet is the product: notes, brand chips, search, compare, brand-store links. No shopper checkout.
13. 2026-12-25 — Catalog/wishlist can add to closet. Compare and product images load from the API. Nav uses the menu on mid-size screens.
14. 2026-12-25 — READMEs match the closet shop: notes, brand-store links, closet-item API, no shopper checkout.
15. 2026-12-25 — READMEs name the AI help: Ask, For You, similar pieces, outfits, Milo. Still a closet, not a plain browse app.
16. 2026-12-25 — READMEs name the recommendation module: For You ranker, style quiz, similar pieces, look, value picks.
17. 2026-12-25 — README check: live Heroku API 404, write-review not review list, upload page not in admin nav.
18. 2026-12-25 — Complete the look uses the new look list first. Old related-piece list is backup.
19. 2026-12-25 — Closet and wishlist now use a wardrobe grid. Demo pictures are garment tiles, not title cards. Images load from the API on shop pages.
20. 2026-12-25 — Home For You and Recently viewed show full garment pictures. Brand tiles and occasion doors sit under those rows. Bottom strip is compare / closet / brand store, not shipping.
21. 2026-12-25 — Home uses colorful job, brand, occasion, and type cards. For You and Recently viewed are side rails. Bottom icons sit in colored wells.
22. 2026-12-25 — Home sections no longer share one card grid. Start here is a slim action row. Brands are round marks. Dress for is an occasion edit. Types are chips.
23. 2026-12-25 — Catalog rows follow the live count. Sapphire stays one row of 4. Unfiltered page 1 shows 12 of 24. Left categories name the heading, drop empty chevrons, and can clear with All categories / All brands.
24. 2026-12-25 — Admin and brand dashboards follow dark mode. Page, header, cards, table heads, and helper text stay readable. Light mode still uses the white cards.
25. 2026-12-26 — Search stack stays MiniLM + BM25 after a retriever trial. Live catalog is 24. The resume 500+ scrape line is not in this repo.
26. 2026-12-26 — Meaning-query retest: live search is weak when the words do not match the product text. Atlas is unreachable, so the old 500 count is not verified.
27. 2026-12-26 — Bigger H&M text test kept MiniLM + BM25. Live shop stays on 24 products.
28. 2026-12-26 — 50k H&M text test still kept MiniLM + BM25. Shop stays on 24 products.
29. 2026-12-26 — Other 50k search combos tested in the backend. Live shop search not swapped.
30. 2026-12-26 — Live 24 retest kept MiniLM + BM25 for keyword rank. Meaning queries still better with BGE-base + SPLADE.
31. 2026-12-27 — Shop Ask search swapped to BGE-base + SPLADE. Meaning queries better. For You and similar stay MiniLM.
32. 2026-12-27 — GitHub repo description now names BGE-base + SPLADE ask-search.
33. 2026-12-27 — Roman Urdu swap still hardcoded on the API. Dynamic path not built.
34. 2026-12-27 — Shop Ask can take Roman Urdu. Backend translates, then searches. English Ask stays the same.
35. 2026-12-27 — Brand Stripe billing for a 7-day Featured listing. Shopper checkout stays off. Organic search stays unpaid.
36. 2026-12-27 — Brand Billing page restyled: piece picker, order summary, receipts. Stripe Checkout branded MeriCloset.
37. 2026-12-27 — Billing success page restyled as a receipt. Brand and admin content now clear the 240px sidebar.
38. 2026-12-27 — Brand and admin sidebars have the same dark mode toggle as the shop.
39. 2026-12-27 — Portal dark mode is a labeled sidebar row above Logout, not a floating moon.
40. 2026-12-27 — Shop README now names Stripe Checkout and the Featured listing webhook.
41. 2026-12-27 — README Stripe/webhook copy trimmed to match other feature lines.
