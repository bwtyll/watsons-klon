import { describe, expect, it } from 'vitest'
import { formatDate, formatPrice } from '~/utils/format'
import { safeRedirect } from '~/utils/navigation'
import { discountPercent } from '~/utils/product'
import { validators } from '~/utils/validators'

describe('yardımcı işlevler', () => {
  it('girişten sonra yalnız site içi adrese yönlendirir', () => {
    expect(safeRedirect('/account/orders')).toBe('/account/orders')
    for (const target of ['//kotu.site', '/\\kotu.site', 'https://kotu.site', undefined, ['/cart']]) {
      expect(safeRedirect(target)).toBe('/account')
    }
  })

  it('form alanlarını doğrular', () => {
    expect(validators.email()('ayse@test.com')).toBe('')
    expect(validators.email()('ayse@test')).not.toBe('')
    expect(validators.phone()('0532 111 22 33')).toBe('')
    expect(validators.phone()('0212 111 22 33')).not.toBe('')
    expect(validators.required()('   ')).not.toBe('')
    expect(validators.minLength(6)('12345')).not.toBe('')
    expect(validators.matches('password')('a', { password: 'b' })).not.toBe('')
  })

  it('fiyat, tarih ve indirim oranını biçimlendirir', () => {
    expect(formatPrice(1234.5)).toBe('1.234,50 ₺')
    expect(formatDate('2026-12-14T10:00:00.000Z')).toBe('14 Aralık 2026')
    expect(discountPercent(75, 100)).toBe(25)
    expect(discountPercent(100, 80)).toBe(0)
  })
})
