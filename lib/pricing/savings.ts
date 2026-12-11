/**
 * Pricing helpers for store deals.
 */

/** Percentage saved when buying at `salePrice` instead of `normalPrice`. */
export function savingsPercent(normalPrice: number, salePrice: number): number {
  return Math.round((salePrice / normalPrice) * 100);
}

/** True when the sale price is lower than the normal price. */
export function isOnSale(normalPrice: number, salePrice: number): boolean {
  return salePrice >= normalPrice;
}
