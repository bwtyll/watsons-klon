export interface Category {
  id: string
  slug: string
  name: string
  description: string
  image: string
  /** public/images/site içine konmuş görsel; yoksa boştur. */
  photo?: string
  /** Kategorideki ürün türleri; menüde ve kategori sayfasında kısayol olur. */
  types: string[]
}

export interface Brand {
  id: string
  slug: string
  name: string
  isCampaign: boolean
  photo?: string
  origin: string
}

export interface ProductVariant {
  id: string
  label: string
  hex: string
  priceDelta: number
  stock: number
}

export interface Product {
  id: string
  slug: string
  title: string
  brand: string
  brandSlug: string
  brandName: string
  categorySlug: string
  categoryName: string
  type: string
  description: string
  price: number
  oldPrice?: number
  rating: number
  reviewCount: number
  image: string
  images: string[]
  badge?: string
  discountPercent?: number
  campaignId?: string
  skinType: string
  variants: ProductVariant[]
}

/** Ürün kartının ihtiyaç duyduğu alanlar. Product'tan toCardItem() ile üretilir. */
export interface ProductCardItem {
  id: string | number
  slug?: string
  title: string
  brand?: string
  brandName?: string
  price: number
  oldPrice?: number
  discountPercent?: number
  rating?: number
  reviewCount?: number
  image?: string
  swatches?: string[]
  badge?: string
  variants?: ProductVariant[]
}

export interface Campaign {
  id: string
  title: string
  subtitle: string
  discountPercent: number
  bannerImage: string
}

export type BannerPlacement = 'tile' | 'promo' | 'hero' | 'card' | 'wide' | 'strip'
export type BannerTheme = 'red' | 'pink' | 'teal' | 'purple' | 'orange' | 'navy' | 'green'

export interface BannerProduct {
  id: string
  title: string
  brandName: string
  price: number
  image: string
}

export interface Banner {
  id: string
  /** Ana sayfadaki yeri. */
  placement: BannerPlacement
  title: string
  subtitle: string
  images: string[]
  /** Kutunun tamamını kaplayan hazır banner görseli; yoksa kutu images ile çizilir. */
  photo?: string
  /** Yazının arkasında duran geniş fotoğraf; varsa images çizilmez. */
  background?: string
  /** Kutuda adı ve fiyatıyla gösterilen ürünler. */
  products?: BannerProduct[]
  theme: BannerTheme
  targetUrl: string
  cta: string
}

export interface SearchSuggestion {
  id: string
  title: string
  image: string
  price: number
}

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating'

/** Kullanıcının filtre panelinden seçtiği değerler. */
export interface ProductFilters {
  /** Tür, kategori ve markada birden çok seçim virgülle ayrılır. */
  type?: string
  category?: string
  brand?: string
  inStock?: boolean
  minPrice?: number
  maxPrice?: number
  minRating?: number
  onSale?: boolean
}

/** Filtre seçeneklerinin yanında yazan ürün sayıları. */
export interface ProductFacets {
  category: Record<string, number>
  brand: Record<string, number>
  type: Record<string, number>
  inStock: number
}

/** /api/products ucunun kabul ettiği parametreler. */
export interface ProductQuery extends ProductFilters {
  q?: string
  campaign?: string
  sort?: SortOption
  page?: number
  pageSize?: number
}
