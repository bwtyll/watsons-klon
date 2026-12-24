import type { ProductFacets } from '~/types/catalog'

/** Express API'nin başarılı ve hatalı yanıt zarfları. */
export interface ApiSuccess<T> {
  ok: true
  data: T
}

export interface ApiFailure {
  ok: false
  error: string
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure

export interface PaginatedResult<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  /** Yalnız ürün listesinde gelir. */
  facets?: ProductFacets
}
