import { ref, watch, type Ref } from 'vue'

export function useLocalStorage<T> (key: string, fallback: T): Ref<T> {
  let initial = fallback

  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      initial = JSON.parse(raw) as T
    }
  } catch {
    initial = fallback
  }

  const value = ref(initial) as Ref<T>

  watch(
    value,
    (next) => {
      try {
        localStorage.setItem(key, JSON.stringify(next))
      } catch {
        // Приватный режим или переполненное хранилище — приложение продолжает работать.
      }
    },
    { deep: true }
  )

  return value
}
