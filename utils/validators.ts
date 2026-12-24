/** Form kuralları. Her biri geçerli değerde boş metin, geçersizde hata mesajı döndürür. */
export const validators = {
  required:
    (message = 'Bu alan zorunludur.') =>
    (value: string): string =>
      value.trim() ? '' : message,

  email:
    (message = 'Geçerli bir e-posta adresi girin.') =>
    (value: string): string =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : message,

  minLength:
    (length: number, message = `En az ${length} karakter girin.`) =>
    (value: string): string =>
      value.trim().length >= length ? '' : message,

  /** 05xx ile başlayan cep telefonu; boşluk, tire ve parantez serbesttir. */
  phone:
    (message = 'Telefonu 05xx xxx xx xx biçiminde girin.') =>
    (value: string): string =>
      /^(\+?90|0)?5\d{9}$/.test(value.replace(/[\s()-]/g, '')) ? '' : message,

  matches:
    <K extends string>(field: K, message = 'Alanlar birbiriyle eşleşmiyor.') =>
    (value: string, values: Record<K, string>): string =>
      value === values[field] ? '' : message,
}
