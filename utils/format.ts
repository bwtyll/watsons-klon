const priceFormatter = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** 1234.5 -> "1.234,50 ₺" */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)} ₺`
}

/** ISO tarihini "14 Aralık 2026" biçiminde yazar. */
export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Istanbul',
  }).format(date)
}

/** Adres çubuğundaki "a,b" değerini listeye çevirir. */
export function splitList(value?: string): string[] {
  return value ? value.split(',').filter(Boolean) : []
}
