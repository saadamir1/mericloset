# Admin and brand dashboard dark mode

25 Dec 2026

## What Saad asked

Fix admin and brand dashboard dark mode. Screenshots showed faint titles on a light page, dark KPI cards, and a white table header.

## What was wrong

Admin and brand pages hardcoded `gray.50` / `white` / `gray.100`. Chakra headings and cards followed dark mode. Light text sat on a light header.

## What we did

Shared portal colors for page, header, cards, muted text, table heads, and inputs. Applied on admin/brand layouts, dashboards, product lists, analytics, and add/edit product.

## Left as-is

Admin user list still 401s without a token. Brand dashboard still counts 0 because it matches `admin` to product brand names. Those are data bugs, not this dark-mode slice.
