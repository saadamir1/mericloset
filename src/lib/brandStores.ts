export const BRAND_STORES: Record<string, string> = {
  Khaadi: "https://pk.khaadi.com/",
  "J.": "https://www.junaidjamshed.com/",
  Sapphire: "https://pk.sapphireonline.pk/",
  "Gul Ahmed": "https://www.gulahmedshop.com/",
  Outfitters: "https://outfitters.com.pk/",
};

export function brandStoreUrl(brand?: string | null): string {
  if (!brand) return "";
  return BRAND_STORES[brand] || "";
}

export function brandStoreLabel(brand?: string | null): string {
  return brand ? `View on ${brand}` : "View on brand store";
}
