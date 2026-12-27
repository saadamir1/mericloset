export function isFeatured(product?: { featuredUntil?: string | Date | null } | null) {
  if (!product?.featuredUntil) return false;
  return new Date(product.featuredUntil).getTime() > Date.now();
}
