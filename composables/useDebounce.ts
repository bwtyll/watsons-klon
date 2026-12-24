import type { Ref } from 'vue'

/** Kaynak değer `delay` ms boyunca değişmeyince güncellenen salt okunur ref. */
export function useDebounce<T>(source: Readonly<Ref<T>>, delay = 300): Readonly<Ref<T>> {
  const debounced = shallowRef(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })
  onScopeDispose(() => clearTimeout(timer))

  return debounced
}
