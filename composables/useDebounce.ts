import { onScopeDispose, ref, watch, type Ref } from 'vue'

export function useDebounce<T>(source: Ref<T>, delayMs = 300): Ref<T> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null

  watch(source, (nextValue) => {
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      debounced.value = nextValue
    }, delayMs)
  })

  onScopeDispose(() => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  })

  return debounced
}
