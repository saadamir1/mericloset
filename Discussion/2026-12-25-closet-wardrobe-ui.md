# Closet wardrobe UI — 25 Dec 2026

Saad: closet looked like a favourite list. Some pages showed title-on-colour pictures. Some pages did not load images. Wishlist UI looked weak. Make closet modern. Match wishlist to closet. Do not commit.

## Industry

- Whering: cut-out / clean garment tiles, visual wardrobe first.
- Acloset: 3-column clothing grid + category chips.
- Indyx: quiet catalog grid, filters, little chrome.

Kept: image-first grid, brand/occasion chips, small actions.
Set aside: outfit canvas, social feed, playful palettes.

## What changed

- Closet and wishlist share one wardrobe card.
- Demo SVGs are garment silhouettes on a studio tile. Title stays under the card.
- Shop images go through the API origin. Missing images fall back to a garment tile.

## Limits

- Demo art is still drawn, not real brand photos.
- Live Vercel still depends on the dead Heroku API.
