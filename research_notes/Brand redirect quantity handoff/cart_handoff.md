# Brand redirect quantity handoff

Research date: 25 Dec 2026. Scope: whether a third-party fashion site can carry quantity, size, and cart details when redirecting a shopper to another brand’s store. Distinction used throughout: **public URL that any site can open** vs **partner / merchant API**.

## Can a redirect URL add items to a Shopify / brand cart (cart permalinks, /cart/add, Storefront API)?

### Takeaway
On Shopify, a top-level redirect URL **can** preload variant, quantity, discount, and some checkout fields. That is a documented public link, not a partner API. `/cart/add` is a same-session Ajax POST for the brand’s own theme. Storefront API `cartCreate` can build a cart and return a `checkoutUrl`, including tokenless cart read/write, but that is an API call, not a simple product-page redirect. This does **not** work for any brand site.

### Cited Findings
- Shopify Help: cart permalinks let you “select the product variants, quantities, and discounts.” Links can be embedded as regular links or buttons. The same link is reusable and “creates a new checkout for each customer.” — [Shopify Help: Cart permalinks](https://help.shopify.com/en/manual/checkout-settings/cart-permalink)
- Manual format: store domain + `/cart/` + one or more `variant_id:quantity` pairs, comma-separated. Example: `https://my-shop-name.myshopify.com/cart/36485954240671:3,31384149360662:1`. — [Shopify Help: Cart permalinks](https://help.shopify.com/en/manual/checkout-settings/cart-permalink)
- Optional query params on legacy permalinks: line-item properties, checkout prefill, sales-channel attribution, `discount`, conversion tracking (`note`, `attributes`, `ref`), locale, `storefront=true` to land on the cart instead of checkout, Shop Pay. Example with discount: `...?payment=shop_pay&discount=15off`. Cart-page example: `...?storefront=true`. — [Shopify Help: Cart permalinks](https://help.shopify.com/en/manual/checkout-settings/cart-permalink); [Shopify.dev: Create cart permalinks](https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks)
- Legacy permalink limitations: selling plans do not work; permalinks cannot bypass storefront passwords. Sales-channel attribution needs a storefront access token. — [Shopify.dev: Create cart permalinks](https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks)
- Newer UCP Cart and Checkout Permalinks: discover endpoint from `/.well-known/ucp` capability `dev.ucp.shopping.permalink`. Items are `{variant_id}:{quantity}` on that endpoint. Example: `https://{shop}.example.com/buy/70881412:1,70881382:2`. Default landing is checkout; `continue_to=/cart` can land on the cart. — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- UCP permalinks can add buyer email/phone, country, language, shipping address, and discount codes (`discounts/codes/0`). Marketing fields must use the `attribution/` prefix (`attribution/utm_source`, click IDs). Bare `utm_source` or `gclid` is ignored on this newer format. — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- UCP permalink limits: up to 500 items; full URL up to 2,048 bytes. Sold-out / short stock: Shopify adds only available quantity or leaves the item out. Other add failures: cart is not created. Invalid links can send the buyer to home or a valid `continue_to`. Prefetch/prerender does not create a cart. Bot protection may require a verification step. — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- UCP permalinks do **not** yet support sales-channel attribution, cart notes, cart attributes, line-item properties, or `ref`. Neither UCP nor legacy permalinks support selling plans. — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- UCP spec: a Business MUST NOT treat loading a permalink as authorization to place an order, charge payment, or complete checkout. — [UCP permalink specification](https://ucp.dev/2026-08-25/specification/permalink/)
- Shopify Ajax Cart API: `POST /{locale}/cart/add.js` adds one or more variants with `id` and `quantity`. Ajax API uses GET to read cart/product data and POST to update the cart for the current session. It is unauthenticated and cannot read customer/order data. — [Shopify.dev: Cart API](https://shopify.dev/docs/api/ajax/reference/cart); [Shopify.dev: About the Ajax API](https://shopify.dev/docs/api/ajax)
- Current Ajax Cart reference documents POST add/update/change/clear. This research did **not** find a current official Ajax page that documents a public `GET /cart/add?id=` handoff. — [Shopify.dev: Cart API](https://shopify.dev/docs/api/ajax/reference/cart)
- Storefront API `cartCreate` creates a cart with lines (`merchandiseId`, `quantity`), discount codes, gift cards, and buyer identity. Returned cart includes `checkoutUrl` for the buyer to complete purchase. — [Shopify.dev: cartCreate](https://shopify.dev/docs/api/storefront/latest/mutations/cartCreate)
- Storefront API tokenless access includes “Cart (read/write)” plus products and collections, selling plans, search, and pages/blogs/articles. Tokenless queries have a complexity limit of 1,000. Product tags, metafields, menus, and customers need a token. — [Shopify.dev: Storefront API](https://shopify.dev/docs/api/storefront/latest)
- WooCommerce documents public add-to-cart URLs: `https://example.com/?add-to-cart=PRODUCT_ID&quantity=QUANTITY`. Variable products use the variation ID. After add, the shopper can be sent to `/cart/` or `/checkout/`. Doc last modified 2025-09-29. — [WooCommerce: Creating add-to-cart URLs](https://woocommerce.com/document/quick-guide-to-woocommerce-add-to-cart-urls/)
- Adobe Commerce / Magento REST: add to cart is `POST .../V1/carts/mine/items` (logged-in, customer token) or `V1/guest-carts/<cartId>/items` (guest). Payload needs `sku`, quantity, and quote/cart ID. This is an API, not a public storefront GET. — [Adobe: Add items to the cart](https://developer.adobe.com/commerce/webapi/rest/tutorials/orders/order-add-items)

### Inferences
- A third-party site can hand off a Shopify cart by **navigating the shopper** to a cart permalink or UCP `/buy/...` URL. The brand site then creates a **new** first-party cart/checkout on its own domain. The aggregator does not write into the brand cart from its own origin.
- `/cart/add.js` is for the brand theme’s current session. A cross-origin `fetch` from the aggregator page is a different job from a top-level redirect, and Ajax docs describe session cart updates, not a public cross-domain add.
- Storefront API can create a cart without a merchant token (tokenless cart read/write), then redirect the shopper to `checkoutUrl`. That still needs the aggregator to call Shopify’s API, map variant IDs, and handle errors. It is not “works for any brand.”
- WooCommerce public `?add-to-cart=` URLs are the closest non-Shopify analogue. Magento’s documented cart add path is REST, so a generic Magento store should be treated as **partner/API or product-page only** unless that store publishes its own add URL.

### Gaps
- Live click-through of a real Outfitters / Generation permalink was not run (would create a checkout session). Docs plus live `/.well-known/ucp` profiles were used instead.
- Whether a Shopify permalink **replaces** or **merges with** items already in the shopper’s existing brand cart is not stated on the Help or Dev pages fetched here.
- Official current docs for a Shopify `GET /cart/add` URL were not found; older community lore was not used as a source.
- Magento storefront `form_key` / CSRF add-to-cart behavior was not confirmed from a live Adobe CSRF page (the CSRF doc URL returned 404).
- Salesforce B2C Shopper Baskets / OCAPI docs URLs returned error pages in this pass, so SFCC partner-API cart add is not quoted from current Salesforce docs.

## Do major fashion brands (Khaadi, Sapphire, outfitters-style stores, Shopify brands) expose public add-to-cart deep links?

### Takeaway
Shopify fashion stores in this sample **do** expose public cart/checkout permalinks. Khaadi and Sapphire, on Salesforce Commerce Cloud, did **not** show a public Shopify-style cart permalink. Their cart-add endpoints exist, but a bare GET did not add a sized item. Public add-to-cart is platform-specific, not universal.

### Cited Findings
- Outfitters homepage is Shopify: `Shopify.shop = "outfitterspk.myshopify.com"`; shop domain `outfitters.com.pk`. — live fetch of [https://outfitters.com.pk/](https://outfitters.com.pk/) on 25 Dec 2026
- Outfitters `/.well-known/ucp` lists `dev.ucp.shopping.permalink` with endpoint `https://outfitters.com.pk/buy`. Profile version `2026-08-25`. Also lists cart, checkout, discount, catalog search/lookup. — [https://outfitters.com.pk/.well-known/ucp](https://outfitters.com.pk/.well-known/ucp)
- Generation is Shopify: `Shopify.shop = "generation-clothingpk.myshopify.com"`. UCP permalink endpoint: `https://generation.com.pk/buy`. — [https://generation.com.pk/](https://generation.com.pk/); [https://generation.com.pk/.well-known/ucp](https://generation.com.pk/.well-known/ucp)
- Gul Ahmed shop is Shopify: `Shopify.shop = "uk-gulahmedshop-com.myshopify.com"`. UCP permalink endpoint: `https://www.gulahmedshop.com/buy`. — [https://www.gulahmedshop.com/](https://www.gulahmedshop.com/); [https://www.gulahmedshop.com/.well-known/ucp](https://www.gulahmedshop.com/.well-known/ucp)
- Alkaram Studio is Shopify: `Shopify.shop = "alkarams-studio.myshopify.com"`. UCP permalink endpoint: `https://www.alkaramstudio.com/buy`. — [https://www.alkaramstudio.com/](https://www.alkaramstudio.com/); [https://www.alkaramstudio.com/.well-known/ucp](https://www.alkaramstudio.com/.well-known/ucp)
- Khaadi homepage loads Salesforce Commerce Cloud assets under `/on/demandware.static/Sites-Khaadi-Site/`. `https://www.khaadi.com/.well-known/ucp` returned the storefront HTML, not a UCP JSON profile. — live fetch of [https://www.khaadi.com/](https://www.khaadi.com/) and [https://www.khaadi.com/.well-known/ucp](https://www.khaadi.com/.well-known/ucp)
- Sapphire homepage loads Demandware assets for `Sites-Sapphire-Site`. — live fetch of [https://pk.sapphireonline.pk/](https://pk.sapphireonline.pk/)
- GET `https://www.khaadi.com/on/demandware.store/Sites-Khaadi-Site/default/Cart-AddProduct` with empty query returned an HTML error page: “For technical reasons, your request could not be handled properly at this time.” Page `data-action="Cart-AddProduct"`. — live fetch 25 Dec 2026
- GET `https://pk.sapphireonline.pk/on/demandware.store/Sites-Sapphire-Site/default/Cart-AddProduct` with empty query returned JSON: `"action": "Cart-AddProduct"`, `"quantityTotal": 0`, `"message": "Select your size"`. Cart action URLs include `Cart-UpdateQuantity` and `Cart-AddCoupon`. — live fetch 25 Dec 2026
- Shopify says to use the permalink endpoint exactly as listed in the store’s UCP profile; if the profile does not list `dev.ucp.shopping.permalink`, the store does not accept Cart and Checkout Permalinks (legacy `/cart/variant:qty` may still apply). — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)

### Inferences
- For Outfitters-style Pakistani Shopify brands, a third-party site can construct a public filled-cart / checkout URL **if** it knows the Shopify **variant ID** (size), not just the product URL.
- Khaadi and Sapphire expose SFCC `Cart-AddProduct`, but the empty GET results show the controller expects a product/size selection. That is not evidence of a documented public deep link that a third party can rely on.
- A mixed catalog (Shopify + SFCC + custom) cannot use one add-to-cart URL pattern for every brand.

### Gaps
- No live browser test that opening `https://outfitters.com.pk/buy/{variant}:1` actually lands in checkout. Profile + Shopify docs only.
- Khaadi/Sapphire product-page add-to-cart JavaScript (pid, quantity, CSRF) was not reverse-engineered. Whether a crafted GET/POST with `pid` and `Quantity` works is **not verified**.
- Other major brands (Nishat, Sana Safinaz, J., etc.) were not checked in this pass.
- Whether these Shopify brands also still honor legacy `/cart/{variant}:{qty}` URLs was not live-tested; Shopify Help still documents that format.

## What usually survives a redirect: product URL only, variant/size, quantity, coupon, UTM/affiliate id?

### Takeaway
What survives depends on the destination. A normal product URL keeps the product (and sometimes a selected variant if the brand URL supports it). Shopify permalinks can keep **variant + quantity + discount + UTM/click IDs**. Affiliate networks usually wrap a **landing URL** (often the product page) plus a partner/click id. Quantity and size do **not** survive unless the destination URL or API is built to accept them.

### Cited Findings
- Shopify Help permalinks carry variant IDs and quantities, and can apply discount codes. — [Shopify Help: Cart permalinks](https://help.shopify.com/en/manual/checkout-settings/cart-permalink)
- UCP permalinks carry items, optional buyer/checkout fields, discount codes, and attribution fields (`utm_*`, referring domain, one click-id pair, one activity-id pair). — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- WooCommerce add-to-cart URLs carry product or variation ID and quantity, and can redirect to cart or checkout after add. — [WooCommerce: Creating add-to-cart URLs](https://woocommerce.com/document/quick-guide-to-woocommerce-add-to-cart-urls/)
- impact.com deep links append `u={Encoded Landing Page URL}` to a tracking link. Example lands on `https://example.com/store/product.html`. The deep-linked URL must be an allowed domain and path. — [impact.com: Create a Deep Link for an Ad](https://help.impact.com/partner/what-would-you-like-to-learn-about/platform-features/tracking/tracking-links/create-and-manage-links/create-a-deep-link-for-an-ad)
- Awin Link builder: paste the **Destination URL** of the product or category page to make it trackable. — [Awin: Create a tracking link for partners](https://help.awin.com/docs/create-a-tracking-link-for-partners)
- Awin deeplink domain verification: if a deeplink is flagged or goes to a domain not on the accepted list, the customer is sent to the default landing page instead. — [Awin: Deeplink domain verification](https://help.awin.com/docs/deeplink-domain-verification)
- Google Merchant Center landing-page rules: the link should go to a specific product detail page, not a category or search page. The page should show title, description, image, price, currency, availability, and a buy button. Variant availability in the feed should match the landing page. — [Google: landing page requirements](https://support.google.com/merchants/answer/4752265); [Google: availability](https://support.google.com/merchants/answer/6324448)

### Inferences
- Typical aggregator / affiliate / Shopping handoff: **product URL + tracking params**. Size may survive only if the product URL already encodes the variant (for example a Shopify `?variant=` product URL). Quantity usually does not.
- Coupon survival is brand- and URL-specific. Shopify permalinks document `discount=` (legacy) or `discounts/codes/0` (UCP). A random `?coupon=` on a product URL is not a documented cross-brand contract.
- Affiliate IDs survive as **network tracking parameters** on the hop through the affiliate domain, then the shopper lands on the merchant URL. That is attribution, not cart fill.
- UTM survival on Shopify UCP permalinks requires the `attribution/` prefix. Plain UTMs on a normal product-page redirect may still be read by the brand’s analytics, but that is not the same as cart fill.

### Gaps
- No primary source in this pass that measures what Lyst, ShopStyle, or Google Shopping actually append on outbound fashion clicks. Lyst homepage fetch hit a Cloudflare challenge.
- Whether Pakistani brand product URLs accept `?variant=` or size query params was not checked page by page.
- Coupon query-parameter names on Khaadi/Sapphire were not verified. Sapphire cart JSON lists `Cart-AddCoupon`, which is a cart action, not a public product URL.

## Why do most aggregators send only the product page, not a filled cart?

### Takeaway
A filled cart needs a **platform-specific** contract: variant IDs, stock, and a cart URL or API. Most brands do not publish one shared add-to-cart URL. Shopping and affiliate rules are built around a product landing page. Size, stock, login, and checkout stay on the brand site, so aggregators usually stop at the product page.

### Cited Findings
- Google requires Shopping landing pages to be product detail pages with a buy button, matching price and availability. — [Google: landing page requirements](https://support.google.com/merchants/answer/4752265)
- impact.com and Awin deep-link docs describe sending the shopper to a merchant **landing / product / category URL**, not to a prefilled cart. — [impact.com deep link](https://help.impact.com/partner/what-would-you-like-to-learn-about/platform-features/tracking/tracking-links/create-and-manage-links/create-a-deep-link-for-an-ad); [Awin tracking links](https://help.awin.com/docs/create-a-tracking-link-for-partners)
- Shopify cart handoff needs variant IDs. Help: “Learn how to find a product's variant ID.” UCP: catalog lookup/search return variant IDs. — [Shopify Help: Cart permalinks](https://help.shopify.com/en/manual/checkout-settings/cart-permalink); [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- UCP stock rule: sold-out or short stock changes or drops the line. Other failures abort cart create. — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- Fashion size is a variant. Sapphire’s empty `Cart-AddProduct` response was `"Select your size"`. — live fetch of Sapphire `Cart-AddProduct`
- Mixed platforms in one market: Outfitters/Generation/Gul Ahmed/Alkaram = Shopify with `/buy` permalinks; Khaadi/Sapphire = Demandware, no UCP profile found. — live homepage and UCP fetches listed above
- UCP permalink load is not checkout authorization. Payment still happens on the brand checkout. — [UCP permalink specification](https://ucp.dev/2026-08-25/specification/permalink/)

### Inferences
- Aggregators that list many brands cannot assume Shopify permalinks. One broken add URL (wrong variant, missing size, SFCC error page) is worse than a product page with a working buy button.
- Product-page handoff lets the shopper pick size, see live stock, log in, and pay on the brand site. That matches Google’s “buy button on the landing page” model.
- Commercial reason, inferred from affiliate docs: networks sell **tracked visits to merchant pages**. They do not document a cross-merchant filled-cart standard.
- A filled cart is realistic for a **Shopify-only** partner set, or after each brand signs a cart API deal. It is not realistic as a default for “any fashion brand.”

### Gaps
- No first-party statement from Lyst, ShopStyle, or a named aggregator saying “we only send product pages because of X.” The “why” above is inferred from platform, affiliate, and Shopping docs plus live brand checks.
- No survey of aggregator outbound URLs was completed (Lyst blocked by Cloudflare).

## Security, inventory, login, and cookie limits

### Takeaway
A top-level redirect to the brand domain can set a **first-party** brand cart cookie. Cross-site cart writes from the aggregator origin run into CORS, CSRF, and third-party cookie limits. Inventory can shrink the cart. Login stays on the brand. Permalink load is not payment. Safari blocks third-party cookies by default; Chrome still leaves third-party cookies to user setting, and Incognito blocks them.

### Cited Findings
- MDN SameSite=Lax: cookies are sent on cross-site **top-level** navigations that use a safe method (link click). They are not sent on cross-site `fetch` or iframe/subresource requests. POST is excluded from Lax cross-site sending. — [MDN: Set-Cookie SameSite](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
- MDN CSRF: if a site uses GET for a state-changing action, an attacker can trigger it with a link. Defenses include CSRF tokens, Fetch metadata, non-simple requests, and SameSite as defense in depth. — [MDN: CSRF](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF)
- OWASP: CSRF targets state-changing requests. GET-based actions are a classic CSRF scenario. — [OWASP: CSRF](https://community.owasp.org/attacks/csrf)
- WebKit ITP: “ITP by default blocks all third-party cookies. There are no exceptions to this blocking,” except Storage Access API and a temporary popup compatibility fix. — [WebKit: Tracking Prevention](https://webkit.org/tracking-prevention/)
- Chrome, 22 Apr 2025: Google decided to “maintain our current approach to offering users third-party cookie choice in Chrome” and not roll out a new standalone prompt. Incognito already blocks third-party cookies by default. — [Privacy Sandbox: next steps](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps)
- Chrome cookie docs (updated 2026-12-17 UTC): cookies can be blocked by browser design, Enterprise policy, or user choice. Sites should provide a great experience whether or not third-party cookies are available. — [Privacy Sandbox: cookies](https://privacysandbox.google.com/cookies)
- Shopify UCP: sold-out / short stock reduces or drops items. Bot protection may require verification. Prefetch does not create a cart. — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- Shopify legacy permalinks cannot bypass storefront passwords. — [Shopify.dev: Create cart permalinks](https://shopify.dev/docs/apps/build/checkout/create-cart-permalinks)
- Shopify UCP caution: links with buyer details are personal; do not put them in QR codes, public posts, or campaigns. — [Shopify.dev: Cart and Checkout Permalinks](https://shopify.dev/docs/agents/carts-and-checkout/permalinks)
- UCP: loading a permalink must not be treated as authorization to place an order or charge payment. — [UCP permalink specification](https://ucp.dev/2026-08-25/specification/permalink/)
- Storefront API: malicious-looking requests can get `430 Shopify Security Rejection`. Tokenless access is complexity-limited. — [Shopify.dev: Storefront API](https://shopify.dev/docs/api/storefront/latest)
- Magento REST cart add for a logged-in customer requires the customer token in the authorization header. Guest add needs a cart ID. — [Adobe: Add items to the cart](https://developer.adobe.com/commerce/webapi/rest/tutorials/orders/order-add-items)
- Adobe developer security index lists built-in CSRF protection for Commerce components. — [Adobe: Commerce PHP security](https://developer.adobe.com/commerce/php/development/security/)
- Awin can refuse a deeplink whose domain is not accepted and send the shopper to a default landing page. — [Awin: Deeplink domain verification](https://help.awin.com/docs/deeplink-domain-verification)

### Inferences
- Safe pattern: shopper **clicks through** to the brand. After that hop, cart cookies are first-party on the brand site. Third-party cookie blocking does not stop that top-level navigation.
- Unsafe / unreliable pattern: aggregator page JavaScript calling brand `/cart/add.js` or SFCC `Cart-AddProduct` in the background. That is cross-site, cookie- and CSRF-sensitive, and undocumented as a public third-party API.
- Login: a permalink can open checkout without the aggregator logging the shopper in. Saved addresses, store credit, and account pricing stay on the brand after the shopper signs in there. Prefilling buyer email on a public campaign link is discouraged by Shopify.
- Inventory: even a correct permalink can land with fewer units or a missing line. The aggregator cannot promise the brand cart will match the aggregator bag.
- Password-protected Shopify stores will not open via permalink.
- Affiliate wrappers add another hop and domain allow-lists; a cart URL must still be an allowed merchant destination.

### Gaps
- Exact SameSite and cookie names on Outfitters, Khaadi, and Sapphire cart cookies were not inspected in a browser.
- Whether Khaadi/Sapphire `Cart-AddProduct` requires a CSRF token was not verified (empty GET already failed).
- Magento storefront CSRF `form_key` details were not confirmed from a live Adobe CSRF article (404).
- No measurement of how often Shopify bot protection challenges a third-party permalink click.

## Practical split for a third-party fashion site

| Destination | Public redirect can fill cart? | Needs |
|---|---|---|
| Shopify online store | Yes, documented | Variant ID + quantity; optional discount / UTM |
| WooCommerce | Yes, documented | Product or variation ID + quantity |
| Magento / Adobe Commerce | Not as a documented public GET | REST cart API + cart/quote ID |
| Khaadi / Sapphire (SFCC) | Not verified as a public deep link | Product page, or a partner basket API |
| Any unknown brand | No | Product URL only |

**Works for any brand site:** send the shopper to the product page (plus tracking params).  
**Possible with a known platform URL:** Shopify permalinks; WooCommerce `add-to-cart` URLs.  
**Possible with a partner API:** Shopify Storefront `cartCreate` + `checkoutUrl`; Magento REST carts; SFCC Shopper Baskets if the brand issues credentials (SFCC API docs not retrieved in this pass).
