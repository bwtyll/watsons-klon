export type ToastTone = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  message: string
  tone: ToastTone
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface SelectOption {
  value: string
  label: string
}

export type IconName =
  | 'search'
  | 'cart'
  | 'heart'
  | 'user'
  | 'menu'
  | 'close'
  | 'eye'
  | 'plus'
  | 'minus'
  | 'trash'
  | 'check'
  | 'alert'
  | 'info'
  | 'filter'
  | 'chevron-left'
  | 'chevron-right'
  | 'pin'
  | 'box'
  | 'chevron-down'
  | 'chevron-up'
  | 'cart-plus'
  | 'card'
  | 'store'
  | 'badge'
  | 'truck'

/** Kural geçerse boş metin, geçmezse hata mesajı döndürür. */
export type ValidationRule<T extends object> = (value: string, values: T) => string
export type ValidationRules<T extends object> = Partial<Record<keyof T, ValidationRule<T>[]>>
