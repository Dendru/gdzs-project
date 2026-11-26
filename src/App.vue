<script setup lang="ts">
import { formatShift } from '@/features/shift/shift'
import { useShift } from '@/features/shift/useShift'

const { currentShift, formattedDate, formattedTime } = useShift()

const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/hydrants', label: 'Гидранты' },
  { to: '/duties', label: 'Обязанности' },
  { to: '/documents', label: 'Уставы' },
  { to: '/checklist', label: 'Проверка №1' },
  { to: '/calculator', label: 'Калькулятор ГДЗС' },
  { to: '/acceptance', label: 'Приём дежурства' }
]
</script>

<template>
  <div class="container pt-1">
    <header class="card app-header">
      <div>
        <h1>Пожарная шпаргалка</h1>
        <p class="app-subtitle">
          {{ formattedDate }} · {{ formattedTime }} · Сейчас на смене
          {{ formatShift(currentShift) }}
        </p>
      </div>
    </header>

    <nav class="scroll-menu" aria-label="Разделы приложения">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="btn"
        active-class="selected"
      >
        {{ item.label }}
      </RouterLink>
    </nav>

    <main class="card">
      <RouterView />
    </main>

    <footer class="app-footer">
      <span>Пожарная шпаргалка 60 ПЧ</span>
      <span>© 2026 · Dendru</span>
    </footer>
  </div>
</template>
