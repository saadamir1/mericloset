# Discussion

Notes stay here. Do not delete earlier thoughts.

## 25 Dec 2026

- Local test needed Mongo. Old Atlas hostname no longer resolves.
- Local shop is up again on 5174 with API 3001 and ML 3010.
- Recsys check: For You stays the trained GBDT ranker. ALS/BPR did not beat it on this catalog.
- README rewrite: lead with Ask / For You / Similar pieces. Keep run steps and honest demo limits.
- README pass 2: add purpose, shop theme, and grouped features. Keep it decent, not long.
- Brand redirect: can we send size + qty + cart? Shopify yes via permalink. Khaadi/Sapphire not a public add URL. Most aggregators send the product page.
- Report saved: quantity 5 does not survive a normal brand redirect. Remove shopper quantity/checkout. Keep compare, closet, wishlist, size, price, brand link.
- Closet rebuild: notes, brand filter, search, compare, brand-store links. Shopper checkout pages now explain purchase happens on the brand store.
- Added closet actions on catalog cards and wishlist. Compare/PDP images use the API upload URL.
- README pass 3: closet search, catalog add-to-closet, no shopper checkout, brand home links. API README lists closet-item routes and drops checkout.
- README pass 4: say AI-assisted closet. Name Ask, For You, similar pieces, outfits, and Milo. Closet and compare stay the product.
- README pass 5: name the recommendation module. For You page, style quiz, similar pieces, complete the look, cheaper value picks.
- README pass 6: live Vercel UI still points at a dead Heroku API. Product page writes a review; it does not list reviews. Admin sheet upload is a separate page.
- Complete the look now uses the new look list first. Old related-piece list is backup only.
- Closet looked like a favourite list. Modern closet apps (Whering, Acloset, Indyx) use an image-first wardrobe grid, quiet chips, and small actions. Keep that. Skip outfit canvas and social feed.
- Demo seed pictures were colour cards with the title printed on them. Some admin/checkout images used a shop URL and did not load. Shared image helper + garment tiles.
- Home For You / Recently viewed pictures were half-cropped vs catalog. Keep two personal rows. Add brand tiles and occasion doors. Replace shipping promises with compare / closet / brand-store facts.
- Home still felt like three catalog strips. Industry fashion homes use brand houses, occasion edits, and category mosaics. Keep those. Turn For You / Recently viewed into side rails. Color the icons.
- Brand, Dress for, and Shop by type still looked like the same colored card row. Split the layouts: round brand marks, occasion edit, type chips. Start here became a slim action row.
- Catalog one-row look was the Sapphire filter: that brand has 4 products. Unfiltered catalog is 12 of 24 on page 1. Left categories did filter, but the heading stayed Products and empty chevrons opened a blank panel. Heading, All categories, and All brands now work.
- Admin and brand dashboards stayed light while Chakra text went dark. Titles were faint, table heads stayed white. Portal pages now use the same dark surfaces as the rest of the shop.

## 26 Dec 2026

- Search trial kept MiniLM + BM25. Other retrievers did not score better on this catalog.
- Live product count is 24. Resume 500+ scrape is not in the MeriCloset repos.
- Meaning-query retest: live search misses when the query words are not in the product text. Atlas is down, so 500 is not verified.
- H&M 2,000-item test kept MiniLM + BM25. That test is for us, not a resume bullet.
- 50k H&M test still kept MiniLM + BM25. Live shop stays on 24.
- Other 50k combos: BGE-base + SPLADE won keyword on that test. Live shop search not swapped.
- Live 24 retest: old pair still best on keyword rank. BGE-base + SPLADE better on meaning queries. Shop search not swapped.

## 27 Dec 2026

- Shop Ask search now uses BGE-base + SPLADE. Meaning queries improved. For You and similar stay MiniLM.
- GitHub repo description updated from MiniLM ask-search to BGE-base + SPLADE.
- Saad asked if Roman Urdu swap can be dynamic. Shop still depends on the backend short list. No live change.
- Shop Ask now gets Roman Urdu translation from the API. `dulhan ke joote` shows Gold khussa pair first. English `footwear for a shaadi` still works.
- Stripe belongs on the brand side, not shopper checkout. Brands pay to feature a piece. Organic Ask, For You, and compare stay unpaid.
- Built brand Billing: Stripe test Checkout, confirm, webhook route, Featured row on home. Test pay featured Blush formal straight pants.
- Billing page now has piece cards, order summary, live featured, and paid receipts. Stripe Checkout uses MeriCloset name and teal pay button.
- Success page was still the old thin card. It now matches Billing: receipt, piece, amount, featured until.
- Product cards were sliding under the sidebar. Sidebar is 240px; layout offset was 200px. Brand and admin offset is now 240px.
- Dark mode toggle lived only on shop screens. Brand and admin sidebars now have the same moon/sun switch.
- The first portal toggle was a lone moon above Logout. It is now a labeled Dark mode / Light mode row, same style as the other sidebar items.
- Shop README now names Stripe Checkout and the pay webhook. API README already had the webhook path.
- Stripe and webhook stay short in the READMEs. Ask, For You, and closet keep the longer lines. Webhook detail lives on the API billing table, not as a shop essay.
