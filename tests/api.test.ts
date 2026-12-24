// @vitest-environment node
import { existsSync, rmSync, writeFileSync } from 'node:fs'
import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../server-api/app.mjs'

interface Item { id: string; price: number; categorySlug: string; brandSlug: string }

let server: Server
let base = ''

async function get(path: string) {
  const response = await fetch(`${base}${path}`)
  return { status: response.status, body: await response.json() }
}

beforeAll(async () => {
  await new Promise<void>((resolve) => { server = app.listen(0, '127.0.0.1', resolve) })
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
})
afterAll(() => { server.close() })

describe('Express katalog API', () => {
  it('istenen örnek veri sayılarını karşılar', async () => {
    expect((await get('/api/products')).body.data.total).toBeGreaterThanOrEqual(100)
    expect((await get('/api/categories')).body.data.length).toBeGreaterThanOrEqual(10)
    expect((await get('/api/brands')).body.data.length).toBeGreaterThanOrEqual(8)
  })

  it('kategori ve markaya göre filtreler', async () => {
    const byCategory: Item[] = (await get('/api/products?category=makyaj&pageSize=50')).body.data.items
    expect(byCategory.length).toBeGreaterThan(0)
    expect(byCategory.every((item) => item.categorySlug === 'makyaj')).toBe(true)
    const byBrand: Item[] = (await get('/api/products?brand=garnier&pageSize=50')).body.data.items
    expect(byBrand.length).toBeGreaterThan(0)
    expect(byBrand.every((item) => item.brandSlug === 'garnier')).toBe(true)
  })

  it('fiyata göre iki yönde sıralar', async () => {
    const prices = async (sort: string) =>
      ((await get(`/api/products?sort=${sort}&pageSize=50`)).body.data.items as Item[]).map((item) => item.price)
    const ascending = await prices('price-asc')
    const descending = await prices('price-desc')
    expect(ascending).toEqual([...ascending].sort((a, b) => a - b))
    expect(descending).toEqual([...descending].sort((a, b) => b - a))
  })

  it('sayfaları tekrar etmeden böler', async () => {
    const first = (await get('/api/products?page=1&pageSize=10')).body.data
    const second = (await get('/api/products?page=2&pageSize=10')).body.data
    expect(first.items).toHaveLength(10)
    expect(first.totalPages).toBe(Math.ceil(first.total / 10))
    const ids = [...first.items, ...second.items].map((item: Item) => item.id)
    expect(new Set(ids).size).toBe(20)
  })

  it('ürün detayını döndürür, olmayan kayıtta 404 verir', async () => {
    expect((await get('/api/products/prd-1')).body.data).toMatchObject({ id: 'prd-1' })
    const missing = await get('/api/products/yok')
    expect(missing.status).toBe(404)
    expect(missing.body.ok).toBe(false)
    expect((await get('/api/coupons/YOK')).status).toBe(404)
  })

  it('arama ve öneri uçları eşleşen ürünleri döndürür', async () => {
    const found = (await get('/api/products?q=garnier&pageSize=50')).body.data.items as Item[]
    expect(found.length).toBeGreaterThan(0)
    expect(found.every((item) => item.brandSlug === 'garnier')).toBe(true)
    expect((await get('/api/search/suggestions?q=garnier')).body.data.length).toBeGreaterThan(0)
  })
})

describe('Site görselleri', () => {
  const dir = new URL('../public/images/site/', import.meta.url)

  it('klasöre konan dosyayı ürüne bağlar, dosya yoksa projenin görselini kullanır', async () => {
    const file = new URL('urun-100.png', dir)
    const before = (await get('/api/products/prd-100')).body.data
    if (existsSync(file)) return
    writeFileSync(file, '')
    try {
      expect((await get('/api/products/prd-100')).body.data.image).toBe('/images/site/urun-100.png')
    } finally {
      rmSync(file)
    }
    expect((await get('/api/products/prd-100')).body.data).toEqual(before)
  })

  it('birden çok marka seçilebilir ve seçenek sayıları listeyle uyuşur', async () => {
    const { total, facets } = (await get('/api/products?category=makyaj&brand=luma,nyx-pro&pageSize=50')).body.data
    expect(total).toBe(facets.brand.luma + facets.brand['nyx-pro'])
    expect(Object.keys(facets.brand).length).toBeGreaterThan(2)
    const stocked = (await get('/api/products?category=makyaj&inStock=1&pageSize=50')).body.data
    expect(stocked.total).toBe(stocked.facets.inStock)
  })

  it('her ürünün, kategorinin ve bannerın görsel dosyası vardır', async () => {
    const products = [1, 2].map((page) => get(`/api/products?pageSize=50&page=${page}`))
    const items = (await Promise.all(products)).flatMap((page) => page.body.data.items as { images: string[] }[])
    const categories: { image: string }[] = (await get('/api/categories')).body.data
    const banners: { images: string[]; background?: string }[] = (await get('/api/banners')).body.data
    const paths = [...items, ...banners].flatMap((entry) => entry.images).concat(categories.map((entry) => entry.image))
      .concat(banners.flatMap((entry) => entry.background ?? []))
    const missing = paths.filter((path) => !existsSync(new URL(`../public${decodeURI(path)}`, import.meta.url)))
    expect(missing).toEqual([])
  })

  it('her kategoride 10 ürün vardır ve türe göre filtrelenir', async () => {
    const categories: { slug: string; types: string[] }[] = (await get('/api/categories')).body.data
    for (const category of categories) {
      expect((await get(`/api/products?category=${category.slug}`)).body.data.total).toBe(10)
      const byType = await get(`/api/products?category=${category.slug}&type=${encodeURIComponent(category.types[0] ?? '')}`)
      expect(byType.body.data.total).toBeGreaterThan(0)
    }
  })
})
