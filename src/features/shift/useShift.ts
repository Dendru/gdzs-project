import { computed, onBeforeUnmount, onMounted, readonly, ref } from 'vue'
import { getNextHandover, getShift } from './shift'

const now = ref(new Date())
let timer: ReturnType<typeof setTimeout> | null = null
let users = 0

function scheduleTick (): void {
  if (timer) {
    clearTimeout(timer)
  }

  const nextMinute = new Date(now.value)
  nextMinute.setSeconds(0, 0)
  nextMinute.setMinutes(nextMinute.getMinutes() + 1)

  const delay = Math.max(1000, nextMinute.getTime() - Date.now())

  timer = setTimeout(() => {
    now.value = new Date()
    scheduleTick()
  }, delay)
}

function refresh (): void {
  now.value = new Date()
  if (users > 0) {
    scheduleTick()
  }
}

function start (): void {
  users += 1
  if (users === 1) {
    refresh()
    document.addEventListener('visibilitychange', refresh)
  }
}

function stop (): void {
  users = Math.max(0, users - 1)
  if (users === 0) {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    document.removeEventListener('visibilitychange', refresh)
  }
}

export function useShift () {
  onMounted(start)
  onBeforeUnmount(stop)

  const currentShift = computed(() => getShift(now.value))
  const nextHandover = computed(() => getNextHandover(now.value))
  const formattedDate = computed(() =>
    new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(now.value)
  )
  const formattedWeekday = computed(() =>
    new Intl.DateTimeFormat('ru-RU', { weekday: 'long' }).format(now.value)
  )
  const formattedTime = computed(() =>
    new Intl.DateTimeFormat('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(now.value)
  )
  const timeUntilNextShift = computed(() =>
    Math.max(0, nextHandover.value.at.getTime() - now.value.getTime())
  )

  return {
    now: readonly(now),
    currentShift,
    nextHandover,
    formattedDate,
    formattedWeekday,
    formattedTime,
    timeUntilNextShift
  }
}
