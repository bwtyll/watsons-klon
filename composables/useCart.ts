import type { ProductCardItem } from '~/types/catalog'

interface AddOptions {
  quantity?: number
  swatchIndex?: number
}

/** Sepet durumu ve "ürünü ekle, mini sepeti aç" akışı. */
export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()

  function addProduct(product: ProductCardItem, { quantity = 1, swatchIndex = 0 }: AddOptions = {}): void {
    const variant = product.variants?.[swatchIndex]
    const result = cart.addItem({
      id: product.id,
      title: product.title,
      brand: product.brand,
      price: product.price + (variant?.priceDelta ?? 0),
      image: product.image,
      quantity,
      swatchIndex,
      variantLabel: variant?.label,
      maxQuantity: variant?.stock,
    })
    ui.pushToast(result.message, result.ok ? 'success' : 'error')
    ui.miniCartOpen = true
  }

  return {
    ...storeToRefs(cart),
    addProduct,
    updateQuantity: cart.updateQuantity,
    removeItem: cart.removeItem,
    applyCoupon: cart.applyCoupon,
    clearCoupon: cart.clearCoupon,
  }
}
