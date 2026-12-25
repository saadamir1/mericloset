# 25 Dec 2026 — Brand redirect quantity handoff

Question: can a third-party fashion site carry quantity, size, and cart details when it sends a shopper to another brand store?

Answer in notes: `research_notes/Brand redirect quantity handoff/cart_handoff.md`.

Short version:
- Shopify: yes, public cart / `/buy` permalinks with variant + quantity.
- WooCommerce: yes, documented `add-to-cart` URLs.
- Khaadi / Sapphire (Salesforce): no public Shopify-style cart link found.
- Magento: REST cart API, not a public GET.
- Default for mixed brands: product page + tracking params.

Report: `reports/Brand redirect quantity handoff.md`.
- 5 units on MeriCloset do not land in the brand cart on a normal product-page redirect.
- Keep quantity/checkout off the shopper path unless MeriCloset sells, or a brand cart URL can take variant + qty.
