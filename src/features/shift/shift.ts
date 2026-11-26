export const TOTAL_SHIFTS = 4
export const HANDOVER_HOUR = 9
export const HANDOVER_MINUTE = 15

/**
 * Контрольная точка: 23.11.2026 09:15 — заступает 2-й караул.
 * До этого момента (22.11.2026 и ранее) дежурит 1-й караул.
 * Исторический график до 22.11.2026 в приложении не используется.
 */
export const FIRST_HANDOVER = new Date(
  2026,
  10,
  23,
  HANDOVER_HOUR,
  HANDOVER_MINUTE,
  0,
  0
)

export const FIRST_HANDOVER_SHIFT = 2

const DAY_MS = 86_400_000

function calendarDayIndex (date: Date): number {
  return Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS
  )
}

function normalizeShift (value: number): number {
  return ((value % TOTAL_SHIFTS) + TOTAL_SHIFTS) % TOTAL_SHIFTS + 1
}

export function getShift (now: Date = new Date()): number {
  if (now < FIRST_HANDOVER) {
    return 1
  }

  const shiftDate = new Date(now)
  const todayHandover = new Date(now)
  todayHandover.setHours(HANDOVER_HOUR, HANDOVER_MINUTE, 0, 0)

  if (now < todayHandover) {
    shiftDate.setDate(shiftDate.getDate() - 1)
  }

  const days = calendarDayIndex(shiftDate) - calendarDayIndex(FIRST_HANDOVER)

  return normalizeShift(FIRST_HANDOVER_SHIFT - 1 + days)
}

export interface NextHandover {
  at: Date
  shift: number
}

export function getNextHandover (now: Date = new Date()): NextHandover {
  if (now < FIRST_HANDOVER) {
    return {
      at: new Date(FIRST_HANDOVER),
      shift: FIRST_HANDOVER_SHIFT
    }
  }

  const at = new Date(now)
  at.setHours(HANDOVER_HOUR, HANDOVER_MINUTE, 0, 0)

  if (now >= at) {
    at.setDate(at.getDate() + 1)
  }

  const currentShift = getShift(now)
  const nextShift = currentShift === TOTAL_SHIFTS ? 1 : currentShift + 1

  return { at, shift: nextShift }
}

export function formatShift (shift: number): string {
  return `${shift}-й караул`
}
