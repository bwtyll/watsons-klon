import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { siteImages, withProductImages } from './images.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const metaPath = path.join(__dirname, 'data', 'catalog-meta.json')
const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'))

// Sunucu server.mjs'de dinlemeye alınır; testler app'i port açmadan içe aktarır.
export const app = express()

app.use(cors())
app.use(express.json())

const coupons = {
  WATSONS10: { code: 'WATSONS10', discountPercent: 10 },
  BAKIM15: { code: 'BAKIM15', discountPercent: 15 },
}

const withImages = (list) => {
  const images = siteImages()
  return list.map((product) => withProductImages(product, images))
}
const withPhoto = (list, prefix, key) => {
  const images = siteImages()
  return list.map((entry) => ({ ...entry, photo: images[`${prefix}-${key(entry)}`] }))
}
const categories = () => withPhoto(meta.categories, 'kategori', (entry) => entry.slug)
const brands = () => withPhoto(meta.brands, 'marka', (entry) => entry.slug)

const lower = (value) => String(value).toLocaleLowerCase('tr')

// Boş veya sayı olmayan parametreyi yok sayar.
function numberParam(value) {
  if (value === undefined || value === '') return undefined
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

function positiveInt(value, fallback) {
  const parsed = Math.floor(numberParam(value) ?? fallback)
  return parsed >= 1 ? parsed : fallback
}

/** "a,b" biçimindeki parametreyi listeye çevirir; boşsa boş liste. */
const listParam = (value) => String(value || '').split(',').map((entry) => entry.trim()).filter(Boolean)

const inStock = (product) => product.variants.some((variant) => variant.stock > 0)

const products = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'products.json'), 'utf8'))

app.get('/api/products', (req, res) => {
  const q = lower(req.query.q || '').trim()
  const categorySlugs = listParam(req.query.category)
  const brandSlugs = listParam(req.query.brand)
  const sort = String(req.query.sort || 'popular')
  const campaign = String(req.query.campaign || '')
  const types = listParam(req.query.type)
  const minPrice = numberParam(req.query.minPrice)
  const maxPrice = numberParam(req.query.maxPrice)
  const minRating = numberParam(req.query.minRating)
  const onSale = req.query.onSale === '1' || req.query.discounted === '1'
  const page = positiveInt(req.query.page, 1)
  const pageSize = Math.min(50, positiveInt(req.query.pageSize, 12))

  let list = products.slice()
  if (campaign) list = list.filter((p) => p.campaignId === campaign)
  if (minPrice !== undefined) list = list.filter((p) => p.price >= minPrice)
  if (maxPrice !== undefined) list = list.filter((p) => p.price <= maxPrice)
  if (minRating !== undefined) list = list.filter((p) => p.rating >= minRating)
  if (onSale) list = list.filter((p) => Boolean(p.oldPrice))
  if (q) {
    list = list.filter(
      (p) => lower(p.title).includes(q) || lower(p.brandName).includes(q) || lower(p.categoryName).includes(q) || lower(p.type).includes(q)
    )
  }

  // Her seçenekteki sayı, o grubun kendi seçimi dışındaki filtrelere göre bulunur; böylece ikinci bir marka eklenebilir.
  const groups = {
    category: (p) => categorySlugs.length === 0 || categorySlugs.includes(p.categorySlug),
    brand: (p) => brandSlugs.length === 0 || brandSlugs.includes(p.brandSlug),
    type: (p) => types.length === 0 || types.includes(p.type),
    stock: (p) => req.query.inStock !== '1' || inStock(p),
  }
  const matching = (except) => list.filter((p) => Object.entries(groups).every(([name, test]) => name === except || test(p)))
  const count = (name, key) =>
    matching(name).reduce((counts, p) => ({ ...counts, [p[key]]: (counts[p[key]] ?? 0) + 1 }), {})
  const facets = {
    category: count('category', 'categorySlug'),
    brand: count('brand', 'brandSlug'),
    type: count('type', 'type'),
    inStock: matching('stock').filter(inStock).length,
  }
  list = matching('')

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)

  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const items = withImages(list.slice((page - 1) * pageSize, page * pageSize))
  res.json({ ok: true, data: { items, total, page, pageSize, totalPages, facets } })
})

app.get('/api/products/:id', (req, res) => {
  const item = products.find((p) => p.id === req.params.id || p.slug === req.params.id)
  if (!item) return res.status(404).json({ ok: false, error: 'Ürün bulunamadı' })
  return res.json({ ok: true, data: withProductImages(item) })
})

app.get('/api/products/:id/related', (req, res) => {
  const base = products.find((p) => p.id === req.params.id || p.slug === req.params.id)
  if (!base) return res.status(404).json({ ok: false, error: 'Ürün bulunamadı' })
  const related = products
    .filter((p) => p.id !== base.id && p.categorySlug === base.categorySlug)
    .slice(0, 6)
  return res.json({ ok: true, data: withImages(related) })
})

app.get('/api/categories', (_req, res) => res.json({ ok: true, data: categories() }))
app.get('/api/categories/:slug', (req, res) => {
  const item = categories().find((entry) => entry.slug === req.params.slug)
  if (!item) return res.status(404).json({ ok: false, error: 'Kategori bulunamadı' })
  return res.json({ ok: true, data: item })
})
app.get('/api/brands', (_req, res) => res.json({ ok: true, data: brands() }))
app.get('/api/brands/:slug', (req, res) => {
  const item = brands().find((entry) => entry.slug === req.params.slug)
  if (!item) return res.status(404).json({ ok: false, error: 'Marka bulunamadı' })
  return res.json({ ok: true, data: item })
})
app.get('/api/campaigns', (_req, res) => res.json({ ok: true, data: meta.campaigns }))
// Ürünlü reklam kutularına güncel ad ve fiyat eklenir. Çizimler saydam olduğu için fotoğrafa tercih edilir.
const bannerProducts = (ids = []) =>
  withImages(products.filter((p) => ids.includes(p.id))).map(({ id, title, brandName, price, image, images }) => ({
    id,
    title: title.replace(`${brandName} `, ''),
    brandName,
    price,
    image: images.find((path) => path.startsWith('/images/products/')) ?? image,
  }))
app.get('/api/banners', (_req, res) => {
  const banners = withPhoto(meta.banners, 'banner', (entry) => entry.id.replace('bn-', ''))
  res.json({ ok: true, data: banners.map(({ productIds, ...banner }) => ({ ...banner, products: bannerProducts(productIds) })) })
})

app.get('/api/search/suggestions', (req, res) => {
  const q = lower(req.query.q || '').trim()
  const matches = withImages(products
    .filter((p) => q.length === 0 || lower(p.title).includes(q))
    .slice(0, 6))
    .map((p) => ({ id: p.id, title: p.title, image: p.image, price: p.price }))
  res.json({ ok: true, data: matches })
})

app.get('/api/featured', (_req, res) => res.json({ ok: true, data: withImages(products.slice(0, 20)) }))
app.get('/api/deals', (_req, res) => res.json({ ok: true, data: withImages(products.filter((p) => Boolean(p.oldPrice)).slice(20, 40)) }))

app.get('/api/stock/:productId/:variantId', (req, res) => {
  const p = products.find((item) => item.id === req.params.productId)
  const v = p ? p.variants.find((item) => item.id === req.params.variantId) : undefined
  if (!v) return res.status(404).json({ ok: false, error: 'Varyant bulunamadı' })
  return res.json({ ok: true, data: { inStock: v.stock > 0, stock: v.stock } })
})

app.get('/api/coupons/:code', (req, res) => {
  const key = String(req.params.code || '').toUpperCase()
  const coupon = Object.prototype.hasOwnProperty.call(coupons, key) ? coupons[key] : undefined
  if (!coupon) return res.status(404).json({ ok: false, error: 'Geçersiz kupon' })
  return res.json({ ok: true, data: coupon })
})

app.use((_req, res) => res.status(404).json({ ok: false, error: 'Uç nokta bulunamadı' }))
