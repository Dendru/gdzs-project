import { describe, expect, it } from 'vitest'
import { calculateGdzs } from './calculator'

describe('calculateGdzs', () => {
  it('считает по формулам исходного приложения', () => {
    const result = calculateGdzs({
      timeOnInclusion: '10:00',
      pressures: [280, 270, 290],
      cylinderVolume: 6.8
    })

    expect(result).toEqual({
      minPressure: 270,
      maxPressureDrop: 90,
      outletPressure: 180,
      deltaTime: 13,
      totalWorkingTime: 40,
      exitTime: '10:13',
      timeToReturn: '10:40',
      exitCrossesMidnight: false,
      returnCrossesMidnight: false
    })
  })

  it('переносит время через полночь', () => {
    const result = calculateGdzs({
      timeOnInclusion: '23:55',
      pressures: [300, 300, 300],
      cylinderVolume: 6.8
    })

    expect(result?.exitTime).toBe('00:10')
    expect(result?.timeToReturn).toBe('00:40')
    expect(result?.exitCrossesMidnight).toBe(true)
    expect(result?.returnCrossesMidnight).toBe(true)
  })

  it('возвращает null, пока не заполнены все давления', () => {
    expect(
      calculateGdzs({
        timeOnInclusion: '10:00',
        pressures: [280, null, 290],
        cylinderVolume: 6.8
      })
    ).toBeNull()
  })

  it('возвращает null при некорректном времени или объёме', () => {
    expect(
      calculateGdzs({
        timeOnInclusion: '',
        pressures: [280, 270, 290],
        cylinderVolume: 6.8
      })
    ).toBeNull()

    expect(
      calculateGdzs({
        timeOnInclusion: '25:00',
        pressures: [280, 270, 290],
        cylinderVolume: 6.8
      })
    ).toBeNull()

    expect(
      calculateGdzs({
        timeOnInclusion: '10:00',
        pressures: [280, 270, 290],
        cylinderVolume: 0
      })
    ).toBeNull()
  })
})
