# Brand redirect quantity handoff

## If the brand site is where purchase happens, what should the discovery site collect before redirect: nothing, size, quantity, both?

### Takeaway
Collect **nothing required** before click-out. Show size as information, and keep an optional **size note** on closet/wishlist. Do **not** collect quantity unless the brand URL can actually receive it. Quantity and checkout belong on the store that fulfills the order.

### Cited Findings
- Google Shopping ads show a product photo, title, price, and store name before the click; the click leads to the merchant landing page, and purchase is completed on the merchant site. — [About Shopping ads](https://support.google.com/google-ads/answer/2454022?hl=en)
- Shopping ads “can include a product image, title, and price, plus your store or business name.” Quantity is not listed as a pre-click field. — [What makes up a Shopping ad](https://support.google.com/google-ads/answer/6275294?hl=en)
- Google free listings: “Customers are directed to your online site to complete the purchase flow.” — [Show products for free on Google](https://support.google.com/merchants/answer/9199328?hl=en)
- Comparison Shopping Services must follow Shopping ads policies; “Shopping ads must take users directly to a merchant's landing page where they can buy the advertised product.” — [About advertising with Comparison Shopping Services](https://support.google.com/merchants/answer/12653197?hl=en)
- The **merchant landing page** (not the comparison surface) must show title, description, image, price, currency, availability, and a buy button. — [Landing page requirements](https://support.google.com/merchants/answer/4752265?hl=en)
- Google treats **size** as a variant attribute so products can be filtered and shown as size variants; apparel size variants are submitted as separate products. This is listing/filter data, not a shopper-entered quantity. — [Size [size]](https://support.google.com/merchants/answer/6324492?hl=en)
- NN/g: merchant product pages must include “Clear product options, such as color and size, and a way to select them,” availability, and a clear add-to-cart path. That guidance is for sites where the shopper **starts purchase**. — [UX Guidelines for Ecommerce Product Pages](https://www.nngroup.com/articles/ecommerce-product-pages/)
- NN/g lists wishlist/registry as nice-to-have on product pages, not as a checkout substitute. — [UX Guidelines for Ecommerce Product Pages](https://www.nngroup.com/articles/ecommerce-product-pages/)
- Lyst describes itself as a fashion search platform: after browse/filter, the shopper either uses Lyst Checkout **or** is “redirected to the retailer’s website to complete your purchase.” — [How does Lyst work?](https://help.lyst.com/hc/en-gb/articles/360020553340-How-does-Lyst-work)
- Lyst help: tracking, changes, cancellations, and returns are handled by the **retailer fulfilling the order**, not by Lyst as the seller of record. — [Lyst Help Center](https://help.lyst.com/hc/en-gb); [Where is my order?](https://help.lyst.com/hc/en-gb/articles/211823589-Where-is-my-order); [How can I return my order?](https://help.lyst.com/hc/en-gb/articles/360020590839-How-can-I-return-my-order)
- Archived Lyst US feed cards (15 Aug 2025) expose designer, retailer, price, sale, stock, affiliate flags, and a `lead_url` click-out. The card JSON has **no quantity field**. Feature flags on that snapshot include `show_size_picker_on_pdp: false` and `checkp_native_checkout_us: true`, so Lyst is a mixed model: some native checkout, plus retailer redirect. — [Wayback Lyst women’s clothing feed](https://web.archive.org/web/20250815154230/https://www.lyst.com/clothing/)
- Shopify cart permalinks can carry **variant ID + quantity** into a merchant cart (`/cart/{variant_id}:{quantity}`). That is a real handoff path, and it only works when the destination store supports it. — [Create cart permalinks](https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks)
- MeriCloset product page currently collects quantity and sends Buy Now into an on-site Stripe/COD checkout. There is no size picker on that buy row; sizes are shown as badges only. Product type has no brand product URL field. — [ProductDetailPage.tsx](file:///D:/MYAPPS/mericloset/src/pages/ProductDetailPage.tsx); [Product.ts](file:///D:/MYAPPS/mericloset/src/entities/Product.ts); [ProductAttributes.tsx](file:///D:/MYAPPS/mericloset/src/components/ProductAttributes.tsx)
- MeriCloset checkout collects shipping name/address/city/postal code, phone, and COD or card, then places the order on MeriCloset. — [checkout.tsx](file:///D:/MYAPPS/mericloset/src/pages/checkout.tsx)
- Grep of the MeriCloset client found no `productUrl` / `brandUrl` / `storeUrl` field. Demo catalog has no real brand product URLs yet. — local code search, 25 Dec 2026

### Inferences
- On a **redirect-to-brand** closet, the discovery site’s job matches Google Shopping / CSS / Lyst click-out: help the shopper choose, then send them to the store that can take payment and stock.
- **Nothing** is the honest default handoff. **Size as a displayed attribute** helps choice. **Size as a required picker** is only worth it if the outbound URL can open the matching variant. **Quantity** is a cart/checkout field; collecting it on MeriCloset without a transfer is extra work with no purchase effect.
- Lyst’s mixed checkout does **not** justify keeping MeriCloset quantity/Stripe/COD if the product decision is brand-store purchase. Native checkout is a different product, with fulfillment, returns, and retailer confirmation.
- Until real brand URLs exist, a fake on-site checkout is worse than an honest “store link not ready” state.

### Gaps
- Live Lyst and ShopStyle product pages blocked automated fetch (403 / JS app). Size-picker behavior on a current Lyst PDP was not visually verified; only help text, feed JSON, and archived feature flags were checked.
- No public ShopStyle product-page spec was retrieved. ShopStyle about/FAQ snapshots were JS shells or 404.
- Whether Pakistani brand stores in MeriCloset’s catalog support Shopify-style cart permalinks is **not verified**.
- No Baymard product-page quantity article was readable (several Baymard URLs returned an access-error page). Cart-quantity findings below are from one Baymard cart article that did load.

## When is quantity useful on a compare/closet site (wholesale, gifting) vs misleading?

### Takeaway
Quantity is useful on a **merchant cart** and on a **handoff that actually preloads the brand cart**. On a compare/closet site it is useful only as a private planning note (gift count, wholesale intent). It is misleading when it looks like the order quantity for a purchase MeriCloset will not place.

### Cited Findings
- Baymard: quantity is a checkout/cart task. In large-scale testing, some quantity changes went **unregistered**, which led to orders with incorrect quantities. Mobile users are hit harder. Baymard’s benchmark: **61%** of sites still use a drop-down or text field instead of buttons. — [Use Buttons or Buttons Plus an Open Text Field for Updating Cart Quantity](https://baymard.com/blog/auto-update-users-quantity-changes)
- Baymard documents quantity errors such as intending 2 and getting 21, and shoppers assuming the cart would auto-update. Those failures happen **inside a real cart**. — [same Baymard article](https://baymard.com/blog/auto-update-users-quantity-changes)
- NN/g product-page must-haves include size/color selection and add-to-cart; quantity is not listed as a must-have on that page. — [UX Guidelines for Ecommerce Product Pages](https://www.nngroup.com/articles/ecommerce-product-pages/)
- Google Shopping product data treats **minimum purchasable quantity / multipack** as a merchant price-and-landing-page fact, not a comparison-engine input. Bulk/min-qty offers must show the matching total on the landing page. — [Product data specification](https://support.google.com/merchants/answer/7052112?hl=en); [Multipack](https://support.google.com/merchants/answer/6324488?hl=en)
- Shopify permalinks show the industry pattern for a **channel app**: if you send the shopper to the merchant, quantity can travel in the URL as `{variant_id}:{quantity}`. — [Create cart permalinks](https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks)
- NN/g: comparison tables help when the shopper must choose among similar offerings. For items that are not mutually exclusive (shirts, toys, lightbulbs), a shopper is not limited to one. That supports saving several pieces; it does not require a quantity stepper on the compare board. — [Comparison Tables](https://www.nngroup.com/articles/comparison-tables/)
- MeriCloset closet items already have a `quantity` field in the type, defaulting conceptually to 1, plus `customNotes`. Closet UI currently shows notes, not a buy quantity. — [ClosetItem.ts](file:///D:/MYAPPS/mericloset/src/entities/ClosetItem.ts); [ClosetPage.tsx](file:///D:/MYAPPS/mericloset/src/pages/ClosetPage.tsx)
- MeriCloset wishlist checkout hard-codes `quantity: 1` per selected item, while product-page Buy Now uses the picker. The two paths already disagree. — [WishlistCheckout.tsx](file:///D:/MYAPPS/mericloset/src/pages/WishlistCheckout.tsx); [ProductDetailPage.tsx](file:///D:/MYAPPS/mericloset/src/pages/ProductDetailPage.tsx)

### Inferences
- **Useful:** merchant cart; Shopify-style permalink; a closet note such as “need 5 for the event” that does not pretend to reserve stock.
- **Useful later:** wholesale or gifting **if** MeriCloset becomes a seller, or **if** each brand URL can accept quantity.
- **Misleading:** a stepper next to Buy Now on a fashion compare page, especially for apparel where the usual buy is 1, and especially when the next screen is the brand store with its own stock and quantity.
- Fashion gifting is usually “this piece, this size,” not “5 units of this lawn suit.” Wholesale is a different buyer job and is not the current MeriCloset shopper path.
- Keeping closet `quantity` as a saved planning number is fine if the UI labels it as a note, not as an order.

### Gaps
- No source measured how often fashion shoppers buy quantity >1 of the same SKU on compare sites.
- No source specifically studied “quantity picker on affiliate fashion PDPs.”
- Wholesale UX for multi-brand fashion closets was not found in the sources retrieved.

## What do comparison shopping engines show before click-out?

### Takeaway
Comparison engines show **identity and offer facts** before click-out: image, title, price, store/retailer, sometimes size/stock/shipping. They do not collect quantity, address, or payment. The buy action lives on the merchant landing page.

### Cited Findings
- Shopping ads display photo, title, price, store name, “and more,” so the shopper can judge fit and budget **before** clicking. The example in Google’s help is matching taste and budget, then clicking through. — [About Shopping ads](https://support.google.com/google-ads/answer/2454022?hl=en)
- Google: Shopping ads are charged when the click leads to the landing page on the merchant website (or a Google-hosted local inventory page). — [About Shopping ads](https://support.google.com/google-ads/answer/2454022?hl=en)
- Merchant landing pages must keep price and availability consistent with the ad/feed, and must offer a buy / add-to-basket control if the item can be ordered. — [Landing page requirements](https://support.google.com/merchants/answer/4752265?hl=en)
- CSS Shopping ads must take users directly to a merchant landing page where they can buy the advertised product. — [CSS advertising](https://support.google.com/merchants/answer/12653197?hl=en)
- Lyst feed cards show designer, retailer name, price, sale price, stock, free-shipping badge, and affiliate/lead click-out. No quantity. — [Wayback Lyst clothing feed](https://web.archive.org/web/20250815154230/https://www.lyst.com/clothing/)
- Lyst: discover, compare, and shop thousands of brands; then Lyst Checkout **or** retailer redirect. Filters listed: gender, price, colour, material, brands, stores, sale. Quantity is not in that list. — [How does Lyst work?](https://help.lyst.com/hc/en-gb/articles/360020553340-How-does-Lyst-work)
- NN/g comparison tables exist so shoppers can scan attributes side by side instead of opening many detail pages. Best Buy camera tables are cited as a retail comparison example. — [Comparison Tables](https://www.nngroup.com/articles/comparison-tables/)
- MeriCloset compare already shows name, brand, price, category, colors, and available sizes, with a View action. It does not collect quantity. — [ProductComparison.tsx](file:///D:/MYAPPS/mericloset/src/pages/ProductComparison.tsx)

### Inferences
- MeriCloset compare is already closer to a comparison engine than the product-page Buy Now + quantity + checkout path.
- Pre-click quality for MeriCloset is: image, title, brand, price, sizes, colors, stock if known, compare, closet, wishlist, then **Shop at [brand]** once a real URL exists.
- Price on MeriCloset should stay labeled as the catalog/brand price, with a note that the brand store is the place to confirm, once click-out exists.

### Gaps
- Live Google Shopping result UI for a Pakistani query could not be captured (Google returned a JS interstitial). Findings rely on Google Help, not a live SERP screenshot.
- PriceSpy homepage loaded; a product-page click-out UI returned 403, so PriceSpy’s exact button labels were not verified.
- idealo and live ShopStyle fetches failed.
- Whether Lyst native checkout collects quantity on-Lyst was not verified on a live checkout screen.

## Dark-pattern / honesty issues if quantity is collected but not transferred

### Takeaway
Collecting quantity (or address/payment) and then dropping it on redirect is an honesty problem: the UI implies MeriCloset will use that input. FTC dark-pattern guidance treats designs that trick or manipulate choices, bait-and-switch outcomes, and cart interference as consumer-protection issues. Affiliate click-out also needs a clear disclosure when MeriCloset earns from the brand sale; a “Buy Now” button is not that disclosure.

### Cited Findings
- FTC staff report: dark patterns are “design practices that trick or manipulate users into making choices they would not otherwise have made and that may cause harm.” They can “obscure, subvert, or impair consumer autonomy and decision-making.” — [Bringing Dark Patterns to Light (PDF)](https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf)
- Same report: FTC has sued over sneaking unwanted products into carts, hidden costs, and maze-like cancellation. — [same PDF](https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf)
- FTC appendix example of **bait and switch**: “selling a consumer something that turns out to be materially different than what was originally advertised.” A click that does not do what the control promised is the same family of harm. — [same PDF](https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf)
- FTC Endorsement Guides: unexpected material connections must be disclosed clearly and conspicuously. — [16 CFR 255.5](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255)
- FTC affiliate Q&A: disclose the retailer relationship clearly, close to the recommendation. Example: “I get commissions for purchases made through links in this post.” — [FTC Endorsement Guides FAQ (archived)](https://web.archive.org/web/20241231225239/https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)
- FTC: “a ‘buy now’ button would not be adequate” as an affiliate disclosure. “Affiliate link” alone may also be unclear. “Paid link” next to the link can be adequate. If the site is not paid for the links, no affiliate disclosure is required. — [same FAQ](https://web.archive.org/web/20241231225239/https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)
- Lyst marks some cards `is_affiliate: true` and `show_retailer_as_affiliate: true`, and uses a tracked `lead_url`. — [Wayback Lyst clothing feed](https://web.archive.org/web/20250815154230/https://www.lyst.com/clothing/)
- MeriCloset FAQ currently says the site is safe to shop from and uses payment gateways. That copy matches the current on-site checkout, not a brand-redirect model. — [FAQ.tsx](file:///D:/MYAPPS/mericloset/src/pages/FAQ.tsx)
- MeriCloset Buy Now stores quantity in `localStorage` and opens `/checkout`, which multiplies `price * quantity` and can charge via Stripe or save a COD order. If that path stayed while purchase moved to the brand, the shopper could pay or “order” on the wrong site. — [ProductDetailPage.tsx](file:///D:/MYAPPS/mericloset/src/pages/ProductDetailPage.tsx); [checkout.tsx](file:///D:/MYAPPS/mericloset/src/pages/checkout.tsx)

### Inferences
- A quantity of 5 that never reaches the brand cart is a **false affordance**: the shopper did work that the next site ignores, and may think 5 units are reserved.
- Keeping Stripe/COD after a brand-redirect decision is a stronger honesty break than the quantity field alone, because it can take money or a COD promise for a sale MeriCloset will not fulfill.
- Button copy should match the real next step: **Shop at [brand]** / **View on brand site**, not **Buy Now**, unless MeriCloset is still the seller.
- If MeriCloset later earns affiliate commission, disclose that near the brand link. Until then, do not imply a paid ranking.
- Demo catalog with no brand URLs: do not keep checkout as a stand-in. Say the store link is not ready.

### Gaps
- FTC pages on ftc.gov returned 404 to this environment; quotes above are from Internet Archive copies and eCFR, plus the archived dark-patterns PDF.
- No FTC page was found that names “quantity not transferred on affiliate click-out” as its own dark-pattern category. The mapping is by analogy to bait-and-switch, false affordance, and misleading purchase UI.
- Pakistan consumer-protection rules for this UI were not researched.
- Whether MeriCloset currently has any affiliate deal with brands is not verified.

## What quality features SHOULD stay: compare, closet, wishlist, size note, price, brand link?

### Takeaway
Keep the **decision tools**: compare, closet, wishlist, size chart/size note, price, brand name, and a clear brand-store link. Remove quantity, Buy Now, Stripe/COD, and shipping/payment fields from the shopper path once purchase is on the brand site. Until brand URLs exist, keep those buy controls off rather than sending shoppers into a dead checkout.

### Cited Findings
- NN/g product-page must-haves: name, images, zoom, price, size/color options, availability, description. Nice-to-have: reviews, extra images, recommendations, **wishlist**. — [UX Guidelines for Ecommerce Product Pages](https://www.nngroup.com/articles/ecommerce-product-pages/)
- NN/g: comparison is a critical web activity before buy/signup; comparison tables help when several attributes matter. — [Comparison Tables](https://www.nngroup.com/articles/comparison-tables/)
- Google Shopping pre-click facts: photo, title, price, store name. — [About Shopping ads](https://support.google.com/google-ads/answer/2454022?hl=en)
- Google size attribute supports size filtering and variant display. — [Size [size]](https://support.google.com/merchants/answer/6324492?hl=en)
- Lyst: search, compare, filters, restock/sale alerts; purchase on Lyst Checkout or retailer site; retailer handles fulfillment and returns. — [How does Lyst work?](https://help.lyst.com/hc/en-gb/articles/360020553340-How-does-Lyst-work); [returns](https://help.lyst.com/hc/en-gb/articles/360020590839-How-can-I-return-my-order)
- Lyst feed cards support save-for-later (`is_saved_for_later`) plus retailer and price. — [Wayback Lyst clothing feed](https://web.archive.org/web/20250815154230/https://www.lyst.com/clothing/)
- MeriCloset already has compare, wishlist, closet with custom notes, size chart modal, price, brand, available sizes/colors, similar pieces, and complete-the-look. — [ProductDetailPage.tsx](file:///D:/MYAPPS/mericloset/src/pages/ProductDetailPage.tsx); [ProductComparison.tsx](file:///D:/MYAPPS/mericloset/src/pages/ProductComparison.tsx); [ClosetPage.tsx](file:///D:/MYAPPS/mericloset/src/pages/ClosetPage.tsx); [Wishlist.tsx](file:///D:/MYAPPS/mericloset/src/pages/Wishlist.tsx)
- MeriCloset README still describes Stripe checkout and cash on delivery as shop features. — [README.md](file:///D:/MYAPPS/mericloset/README.md)
- Wishlist currently has “Checkout Selected,” which continues the on-site purchase model. — [Wishlist.tsx](file:///D:/MYAPPS/mericloset/src/pages/Wishlist.tsx)

### Inferences
- **Stay:** compare; closet; wishlist; size chart; available sizes; optional size note on closet/wishlist; price; brand name; brand/store link; stock if known; reviews/similar/complete-the-look if they stay honest.
- **Remove from shopper path (redirect model):** quantity picker; Buy Now; `/checkout`; wishlist checkout; Stripe; COD; shipping and card fields; FAQ claims that MeriCloset takes payment.
- **Size note vs size picker:** keep size chart and available sizes. A closet note (“I wear M”) is useful. A required size picker is optional and only valuable with variant deep links.
- **Brand link:** primary CTA after the shopper decides. Label the destination. If URL is missing, disable the CTA and say so.
- Compare table can add a per-column brand link later; it should still not grow a quantity column.

### Gaps
- No usability test on MeriCloset shoppers was run for this note.
- ShopStyle live product-page pattern was not verified.
- Whether brand portals in this repo should keep their own quantity/stock tools is out of scope; this note is about the shopper closet/compare path.

## Recommendation for MeriCloset (keep vs remove)

### Takeaway
**Remove** quantity and related checkout UI from the shopper product, wishlist, and checkout path. **Keep** compare, closet, wishlist, size information/note, price, and brand link. Collect **nothing required** before redirect. Add quantity back only if MeriCloset sells the item, or a brand cart URL can receive quantity.

### Cited Findings
- Current shopper buy path is quantity + Buy Now + Stripe/COD, with no brand product URL on the product type. — [ProductDetailPage.tsx](file:///D:/MYAPPS/mericloset/src/pages/ProductDetailPage.tsx); [checkout.tsx](file:///D:/MYAPPS/mericloset/src/pages/checkout.tsx); [Product.ts](file:///D:/MYAPPS/mericloset/src/entities/Product.ts)
- Comparison and fashion click-out products send the shopper to the merchant to buy, after showing price/store/product facts. — [Google Shopping ads](https://support.google.com/google-ads/answer/2454022?hl=en); [Lyst how it works](https://help.lyst.com/hc/en-gb/articles/360020553340-How-does-Lyst-work)
- Quantity belongs to cart/checkout, where mistakes already cause wrong orders. — [Baymard cart quantity](https://baymard.com/blog/auto-update-users-quantity-changes)
- A Buy Now button is not an adequate affiliate disclosure, and implying an on-site purchase that will not happen is an honesty risk. — [FTC affiliate FAQ](https://web.archive.org/web/20241231225239/https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking); [FTC dark patterns PDF](https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf)

### Inferences
- Default handoff: **nothing**. Optional later: size, then quantity, **only with a working brand cart/variant URL**.
- Demo with no brand URLs: hide or disable shop-out; do not keep fake checkout.

### Gaps
- Product decision still needed on whether any brand will ever check out **on** MeriCloset. If yes, that brand can keep quantity/checkout; others should click out.
- Brand URL field, affiliate status, and destination cart-permalink support are not in the current client model.
