import type { Product, ProductCardItem } from '~/types/catalog'

export function discountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

/** API ürününü ürün kartının beklediği biçime çevirir. */
export function toCardItem(product: Product): ProductCardItem {
  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    brand: product.brandName,
    price: product.price,
    oldPrice: product.oldPrice,
    discountPercent: discountPercent(product.price, product.oldPrice) || undefined,
    rating: product.rating,
    reviewCount: product.reviewCount,
    image: product.image,
    badge: product.badge,
    variants: product.variants,
  }
}
