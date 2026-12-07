import type { IconName } from '@/components/icons'

export type NavTone = 'blue' | 'red' | 'amber' | 'green' | 'violet' | 'teal'

export interface NavItem {
  to: string
  label: string
  shortLabel?: string
  description: string
  icon: IconName
  tone: NavTone
}

export const navItems: NavItem[] = [
  {
    to: '/',
    label: 'Главная',
    description: 'Текущая смена и быстрый доступ к разделам',
    icon: 'home',
    tone: 'blue'
  },
  {
    to: '/hydrants',
    label: 'Гидранты',
    description: 'Карта пожарных гидрантов',
    icon: 'hydrant',
    tone: 'teal'
  },
  {
    to: '/duties',
    label: 'Обязанности',
    description: 'Пожарного, газодымозащитника и постового',
    icon: 'duties',
    tone: 'green'
  },
  {
    to: '/documents',
    label: 'Документы',
    description: 'Уставы, приказы и нормативные акты',
    icon: 'documents',
    tone: 'violet'
  },
  {
    to: '/checklist',
    label: 'Проверка №1',
    shortLabel: 'Проверка',
    description: 'Чек-лист проверки СИЗОД',
    icon: 'checklist',
    tone: 'amber'
  },
  {
    to: '/calculator',
    label: 'Калькулятор ГДЗС',
    shortLabel: 'Расчёт',
    description: 'Расчёт давления и времени работы',
    icon: 'calculator',
    tone: 'red'
  },
  {
    to: '/acceptance',
    label: 'Приём дежурства',
    shortLabel: 'Приём',
    description: 'Что принимает каждый номер расчёта',
    icon: 'acceptance',
    tone: 'blue'
  }
]

export const sectionItems = navItems.filter((item) => item.to !== '/')

const primaryPaths = new Set(['/', '/duties', '/checklist', '/calculator'])
const morePaths = new Set(['/hydrants', '/documents', '/acceptance'])

export const mobilePrimary = navItems.filter((item) => primaryPaths.has(item.to))
export const mobileMore = navItems.filter((item) => morePaths.has(item.to))
export const mobileMorePaths = morePaths
