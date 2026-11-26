<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { formatShift } from '@/features/shift/shift'
import { useShift } from '@/features/shift/useShift'

const introDismissed = useLocalStorage('gdzs:intro-dismissed', false)
const {
  currentShift,
  nextHandover,
  formattedDate,
  formattedWeekday,
  timeUntilNextShift
} = useShift()

const sections = [
  {
    to: '/hydrants',
    title: 'Гидранты',
    description: 'Карта пожарных гидрантов'
  },
  {
    to: '/duties',
    title: 'Обязанности',
    description: 'Пожарного, газодымозащитника и постового'
  },
  {
    to: '/documents',
    title: 'Уставы',
    description: 'Документы и нормативные акты'
  },
  {
    to: '/checklist',
    title: 'Проверка №1',
    description: 'Чек-лист проверки СИЗОД'
  },
  {
    to: '/calculator',
    title: 'Калькулятор ГДЗС',
    description: 'Расчёт давления и времени работы'
  },
  {
    to: '/acceptance',
    title: 'Приём дежурства',
    description: 'Что принимает каждый номер'
  }
]

const nextHandoverLabel = computed(() =>
  new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit'
  }).format(nextHandover.value.at)
)

const countdown = computed(() => {
  const totalMinutes = Math.ceil(timeUntilNextShift.value / 60_000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return `${hours} ч ${minutes} мин`
})
</script>

<template>
  <section>
    <div v-if="!introDismissed">
      <h2>Пожарная шпаргалка</h2>
      <h4>
        Добро пожаловать на сайт, посвященный рутине простых пожарных в
        суровых условиях работы в
        <span class="crossed">ПЧ-60</span> 60 ПЧ
      </h4>
      <button class="btn intro" @click="introDismissed = true">
        Приступить к работе
      </button>
    </div>

    <div v-else>
      <h2>{{ formattedDate }}</h2>
      <p class="muted">{{ formattedWeekday }}</p>
      <h3>Сейчас на смене {{ formatShift(currentShift) }}</h3>
      <p>
        Следующая смена: {{ formatShift(nextHandover.shift) }} —
        {{ nextHandoverLabel }}
      </p>
      <p class="muted">До следующей смены: {{ countdown }}</p>
      <p class="text-joke">
        Удачного дня! И не забудь выключить свет на фасаде
      </p>

      <div class="home-grid">
        <RouterLink
          v-for="section in sections"
          :key="section.to"
          :to="section.to"
          class="home-card"
        >
          <h3>{{ section.title }}</h3>
          <p>{{ section.description }}</p>
        </RouterLink>
      </div>

      <button class="btn" @click="introDismissed = false">
        Показать приветствие
      </button>
    </div>
  </section>
</template>

<style scoped>
.crossed {
  text-decoration: line-through;
  text-decoration-thickness: 3px;
}

.text-joke {
  font-size: 12px;
}

.muted {
  color: #42526e;
}

.home-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin: 20px 0;
}

.home-card {
  display: block;
  padding: 16px;
  border: 1px solid #a9c4df;
  border-radius: 10px;
  background: #eaf3fc;
  color: inherit;
  text-align: left;
  text-decoration: none;
  transition: background-color 0.2s, transform 0.2s;
}

.home-card:hover {
  background: #dcecfb;
  transform: translateY(-1px);
}

.home-card h3 {
  margin: 0 0 8px;
}

.home-card p {
  margin: 0;
}
</style>
