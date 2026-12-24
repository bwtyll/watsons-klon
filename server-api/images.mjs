import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'site')
const extensions = new Set(['.jpg', '.jpeg', '.png', '.webp'])

/**
 * public/images/site içine konan görselleri { 'urun-1': '/images/site/urun-1.jpg' } biçiminde döndürür.
 * Her istekte okunur; yeni dosya için sunucuyu yeniden başlatmak gerekmez.
 */
export function siteImages() {
  let files = []
  try {
    files = fs.readdirSync(dir)
  } catch {
    // Klasör yoksa projenin kendi görselleri kullanılır.
  }
  const found = {}
  for (const file of files) {
    const { name, ext } = path.parse(file)
    if (extensions.has(ext.toLowerCase())) found[name.toLowerCase()] = `/images/site/${encodeURIComponent(file)}`
  }
  return found
}

/** Ürünün görselleri: urun-1, ek görseller urun-1-2, urun-1-3, urun-1-4. */
export function withProductImages(product, images = siteImages()) {
  const key = `urun-${product.id.replace('prd-', '')}`
  const own = [images[key], images[`${key}-2`], images[`${key}-3`], images[`${key}-4`]].filter(Boolean)
  return own.length ? { ...product, image: own[0], images: own } : product
}
