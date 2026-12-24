import { defineStore } from 'pinia'
import type { ApiResponse, PaginatedResult } from '~/types/api'
import type { Banner, Brand, Campaign, Category, Product, ProductQuery, SearchSuggestion } from '~/types/catalog'

/** API zarfını açar; hata zarfı gelirse mesajıyla birlikte fırlatır. */
async function request<T>(path: string, query?: Record<string, string | number | undefined>): Promise<T> {
  const { apiBase } = useRuntimeConfig().public
  const response = await $fetch<ApiResponse<T>>(path, { baseURL: String(apiBase), query })
  if (!response.ok) throw new Error(response.error)
  return response.data
}

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    categories: [] as Category[],
    brands: [] as Brand[],
    campaigns: [] as Campaign[],
    banners: [] as Banner[],
    products: [] as Product[],
    featured: [] as Product[],
    deals: [] as Product[],
    loading: false,
  }),

  getters: {
    categoryBySlug(state): (slug: string) => Category | undefined {
      return (slug) => state.categories.find((category) => category.slug === slug)
    },

    brandBySlug(state): (slug: string) => Brand | undefined {
      return (slug) => state.brands.find((brand) => brand.slug === slug)
    },
  },

  actions: {
    /** Kategori, marka, kampanya ve bannerları bir kez yükler. */
    async fetchMeta(): Promise<void> {
      if (this.categories.length > 0) return
      const [categories, brands, campaigns, banners] = await Promise.all([
        request<Category[]>('/api/categories'),
        request<Brand[]>('/api/brands'),
        request<Campaign[]>('/api/campaigns'),
        request<Banner[]>('/api/banners'),
      ])
      this.categories = categories
      this.brands = brands
      this.campaigns = campaigns
      this.banners = banners
    },

    async fetchProductPage(params: ProductQuery = {}): Promise<PaginatedResult<Product>> {
      const { onSale, inStock, ...rest } = params
      return await request<PaginatedResult<Product>>('/api/products', {
        ...rest,
        q: rest.q || undefined,
        category: rest.category || undefined,
        brand: rest.brand || undefined,
        type: rest.type || undefined,
        campaign: rest.campaign || undefined,
        onSale: onSale ? 1 : undefined,
        inStock: inStock ? 1 : undefined,
      })
    },

    async fetchProducts(params: ProductQuery = {}): Promise<Product[]> {
      this.loading = true
      try {
        this.products = (await this.fetchProductPage(params)).items
        return this.products
      } finally {
        this.loading = false
      }
    },

    async fetchProduct(id: string): Promise<Product> {
      return await request<Product>(`/api/products/${encodeURIComponent(id)}`)
    },

    async fetchRelated(id: string): Promise<Product[]> {
      return await request<Product[]>(`/api/products/${encodeURIComponent(id)}/related`)
    },

    /** Kimlikleri verilen ürünler; katalogdan kalkmış olanlar atlanır. */
    async fetchByIds(ids: string[]): Promise<Product[]> {
      const results = await Promise.allSettled(ids.map((id) => this.fetchProduct(id)))
      const found = results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []))
      const failed = results.find((result) => result.status === 'rejected')
      if (found.length === 0 && failed) throw failed.reason
      return found
    },

    async fetchFeatured(): Promise<Product[]> {
      this.featured = await request<Product[]>('/api/featured')
      return this.featured
    },

    async fetchDeals(): Promise<Product[]> {
      this.deals = await request<Product[]>('/api/deals')
      return this.deals
    },

    async fetchSuggestions(q: string): Promise<SearchSuggestion[]> {
      return await request<SearchSuggestion[]>('/api/search/suggestions', { q })
    },
  },
})
