# Catalog rows and left categories — 25 Dec 2026

Saad: the main product strip looked like one row. Asked if it should have more rows. Also asked to check the left category filter.

## What the catalog actually holds

- Live demo catalog: 24 products.
- Unfiltered home catalog: Showing 1-12 of 24, page 1 of 2, 4 cards per row.
- Sapphire filter: 4 products. That brand set fits on one row. Same as Saad’s screenshot.

## Left category filter

The filter did change the product set. Footwear showed 2. Unstitched showed 6. Accessories showed 3.

Bugs found:

- Heading stayed “Products” because `/categories` returns a raw array, and the lookup expected `.results`.
- Empty subcategory chevrons opened a blank panel.
- No All categories / All brands clear control except Home.

## What changed

- Category heading now names the selected type, e.g. Footwear Products.
- Leaf categories are plain buttons. Accordion only if a category has children.
- All categories and All brands clear the filter.
- Page resets to 1 when category, brand, sort, or search changes.

## Browser check

- Unfiltered: Products, Showing 1-12 of 24.
- Sapphire: Sapphire Products, Showing 1-4 of 4.
- All brands: back to 24.
- Unstitched: Unstitched Products, Showing 1-6 of 6.
- Footwear: Footwear Products, Showing 1-2 of 2, Gold khussa pair and Tan leather loafers.
- All categories: back to 24.

## Limits

- Demo catalog has 24 products.
- Demo art is still drawn, not real brand photos.
