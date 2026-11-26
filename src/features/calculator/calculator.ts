export interface GdzsInput {
  timeOnInclusion: string
  pressures: Array<number | null>
  cylinderVolume: number | null
}

export interface GdzsResult {
  minPressure: number
  maxPressureDrop: number
  outletPressure: number
  deltaTime: number
  totalWorkingTime: number
  exitTime: string
  timeToReturn: string
  exitCrossesMidnight: boolean
  returnCrossesMidnight: boolean
}

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/

function isPositiveNumber (value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function addMinutes (time: string, minutes: number): { time: string; dayOffset: number } {
  const [hours, currentMinutes] = time.split(':').map(Number)
  const totalMinutes = hours * 60 + currentMinutes + minutes
  const dayOffset = Math.floor(totalMinutes / 1440)
  const normalized = ((totalMinutes % 1440) + 1440) % 1440
  const resultHours = String(Math.floor(normalized / 60)).padStart(2, '0')
  const resultMinutes = String(normalized % 60).padStart(2, '0')

  return {
    time: `${resultHours}:${resultMinutes}`,
    dayOffset
  }
}

/**
 * Расчёт ГДЗС сохраняет формулы и округление исходного приложения:
 * Pмакс.пад. = ceil(Pмин.включ. / 3), время — floor(...).
 */
export function calculateGdzs (input: GdzsInput): GdzsResult | null {
  const time = input.timeOnInclusion.trim()
  const pressures = input.pressures.filter(isPositiveNumber)

  if (
    !TIME_PATTERN.test(time) ||
    pressures.length !== 3 ||
    !isPositiveNumber(input.cylinderVolume)
  ) {
    return null
  }

  const minPressure = Math.min(...pressures)
  const maxPressureDrop = Math.ceil(minPressure / 3)
  const outletPressure = minPressure - maxPressureDrop
  const deltaTime = Math.floor((maxPressureDrop * input.cylinderVolume) / 45)
  const totalWorkingTime = Math.floor(
    (minPressure * input.cylinderVolume) / 45
  )
  const exit = addMinutes(time, deltaTime)
  const returnTime = addMinutes(time, totalWorkingTime)

  return {
    minPressure,
    maxPressureDrop,
    outletPressure,
    deltaTime,
    totalWorkingTime,
    exitTime: exit.time,
    timeToReturn: returnTime.time,
    exitCrossesMidnight: exit.dayOffset > 0,
    returnCrossesMidnight: returnTime.dayOffset > 0
  }
}
