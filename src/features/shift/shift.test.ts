import { describe, expect, it } from 'vitest'
import { getNextHandover, getShift } from './shift'

function at (
  year: number,
  month: number,
  day: number,
  hours: number,
  minutes: number,
  seconds = 0
): Date {
  return new Date(year, month - 1, day, hours, minutes, seconds, 0)
}

describe('getShift', () => {
  it('держит 1-й караул весь контрольный день 22.11.2026', () => {
    expect(getShift(at(2026, 11, 22, 0, 0))).toBe(1)
    expect(getShift(at(2026, 11, 22, 9, 14, 59))).toBe(1)
    expect(getShift(at(2026, 11, 22, 9, 15))).toBe(1)
    expect(getShift(at(2026, 11, 22, 23, 59, 59))).toBe(1)
  })

  it('меняет караул строго в 09:15 23.11.2026', () => {
    expect(getShift(at(2026, 11, 23, 0, 0))).toBe(1)
    expect(getShift(at(2026, 11, 23, 9, 14, 59))).toBe(1)
    expect(getShift(at(2026, 11, 23, 9, 15))).toBe(2)
    expect(getShift(at(2026, 11, 23, 23, 59, 59))).toBe(2)
  })

  it('соблюдает последовательность 2 → 3 → 4 → 1 → 2', () => {
    expect(getShift(at(2026, 11, 24, 9, 14, 59))).toBe(2)
    expect(getShift(at(2026, 11, 24, 9, 15))).toBe(3)
    expect(getShift(at(2026, 11, 25, 9, 15))).toBe(4)
    expect(getShift(at(2026, 11, 26, 9, 15))).toBe(1)
    expect(getShift(at(2026, 11, 27, 9, 15))).toBe(2)
  })

  it('корректно проходит через конец года', () => {
    expect(getShift(at(2026, 12, 31, 9, 15))).toBe(4)
    expect(getShift(at(2027, 1, 1, 8, 0))).toBe(4)
    expect(getShift(at(2027, 1, 1, 9, 15))).toBe(1)
  })

  it('корректно проходит через 29 февраля', () => {
    expect(getShift(at(2028, 2, 28, 9, 15))).toBe(4)
    expect(getShift(at(2028, 2, 29, 8, 0))).toBe(4)
    expect(getShift(at(2028, 2, 29, 9, 15))).toBe(1)
    expect(getShift(at(2028, 3, 1, 9, 15))).toBe(2)
  })
})

describe('getNextHandover', () => {
  it('до контрольной смены указывает на 23.11.2026 09:15 и 2-й караул', () => {
    const next = getNextHandover(at(2026, 11, 22, 9, 15))

    expect(next.at).toEqual(at(2026, 11, 23, 9, 15))
    expect(next.shift).toBe(2)
  })

  it('после смены указывает на следующие сутки', () => {
    const next = getNextHandover(at(2026, 11, 23, 9, 15))

    expect(next.at).toEqual(at(2026, 11, 24, 9, 15))
    expect(next.shift).toBe(3)
  })

  it('после 4-го караула возвращает 1-й', () => {
    const next = getNextHandover(at(2026, 11, 25, 9, 15))

    expect(next.at).toEqual(at(2026, 11, 26, 9, 15))
    expect(next.shift).toBe(1)
  })

  it('после 1-го караула возвращает 2-й', () => {
    const next = getNextHandover(at(2026, 11, 26, 9, 15))

    expect(next.at).toEqual(at(2026, 11, 27, 9, 15))
    expect(next.shift).toBe(2)
  })
})
