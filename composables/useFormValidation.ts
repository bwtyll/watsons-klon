import type { Ref } from 'vue'
import type { ValidationRules } from '~/types/ui'

/**
 * Form alanlarını kurallarla doğrular. `values` reactive() ile oluşturulmuş form nesnesidir.
 * Hatalı alan düzeltildikçe mesajı kendiliğinden güncellenir.
 */
export function useFormValidation<T extends object>(values: T, rules: ValidationRules<T>) {
  const errors = ref<Partial<Record<keyof T, string>>>({}) as Ref<Partial<Record<keyof T, string>>>
  const fields = Object.keys(rules) as (keyof T)[]

  function check(field: keyof T): string {
    const value = String(values[field] ?? '')
    for (const rule of rules[field] ?? []) {
      const message = rule(value, values)
      if (message) return message
    }
    return ''
  }

  function validateField(field: keyof T): boolean {
    const message = check(field)
    errors.value = { ...errors.value, [field]: message }
    return !message
  }

  function validate(): boolean {
    return fields.map(validateField).every(Boolean)
  }

  function clearErrors(): void {
    errors.value = {}
  }

  watch(values, () => {
    for (const field of fields) {
      if (errors.value[field]) validateField(field)
    }
  })

  return { errors, validate, validateField, clearErrors }
}
