<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { formatShift } from '@/features/shift/shift'
import { useShift } from '@/features/shift/useShift'
import { sectionItems } from '@/navigation'

const introDismissed = useLocalStorage('gdzs:intro-dismissed', false)
const {
  now,
  currentShift,
  nextHandover,
  formattedDate,
  formattedWeekday,
  timeUntilNextShift
} = useShift()

const greeting = computed(() => {
  const hours = now.value.getHours()

  if (hours < 5) return 'Доброй ночи'
  if (hours < 12) return 'Доброе утро'
  if (hours < 18) return 'Добрый день'
  return 'Добрый вечер'
})

const weekday = computed(() => {
  const value = formattedWeekday.value
  return value.charAt(0).toUpperCase() + value.slice(1)
})

const nextHandoverLabel = computed(() => {
  const date = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long'
  }).format(nextHandover.value.at)
  const time = new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(nextHandover.value.at)

  return `${date}, ${time}`
})

const countdown = computed(() => {
  const totalMinutes = Math.ceil(timeUntilNextShift.value / 60_000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours === 0) {
    return `${minutes} мин`
  }

  return `${hours} ч ${String(minutes).padStart(2, '0')} мин`
})

const shiftRing = computed(() => {
  const dayMs = 86_400_000
  const lastHandover = nextHandover.value.at.getTime() - dayMs
  const elapsed = now.value.getTime() - lastHandover
  const percent = Math.min(100, Math.max(0, (elapsed / dayMs) * 100))

  return `conic-gradient(var(--color-accent) ${percent.toFixed(1)}%, rgba(255, 255, 255, 0.16) 0)`
})
</script>

<template>
  <section class="home">
    <header class="home__head">
      <p class="eyebrow">{{ greeting }}</p>
      <h1>{{ formattedDate }}</h1>
      <p class="home__sub">{{ weekday }} · 60 ПЧ</p>
    </header>

    <aside
      v-if="!introDismissed"
      class="welcome surface"
      aria-labelledby="welcome-title"
    >
      <span class="welcome__mark">
        <AppIcon name="flame" :size="26" />
      </span>
      <div class="welcome__body">
        <p class="eyebrow">Добро пожаловать</p>
        <h2 id="welcome-title">Пожарная шпаргалка</h2>
        <p>
          Добро пожаловать на сайт, посвященный рутине простых пожарных в
          суровых условиях работы в
          <span class="crossed">ПЧ-60</span> 60 ПЧ
        </p>
      </div>
      <button
        type="button"
        class="btn welcome__action"
        @click="introDismissed = true"
      >
        Приступить к работе
        <AppIcon name="arrow-right" :size="17" />
      </button>
    </aside>

    <article class="shift-hero" aria-labelledby="shift-title">
      <div class="shift-hero__top">
        <div>
          <p class="shift-hero__label">
            <span class="shift-hero__dot" aria-hidden="true"></span>
            Сейчас на смене
          </p>
          <h2 id="shift-title">{{ formatShift(currentShift) }}</h2>
          <p class="shift-hero__hint">Смена ежедневно в 09:15</p>
        </div>

        <div
          class="shift-hero__ring"
          :style="{ background: shiftRing }"
          aria-hidden="true"
        >
          <div class="shift-hero__ring-inner">
            <span>{{ currentShift }}</span>
            <small>караул</small>
          </div>
        </div>
      </div>

      <div class="shift-hero__footer">
        <div class="shift-hero__next">
          <span class="shift-hero__next-label">Следующая смена</span>
          <strong>{{ formatShift(nextHandover.shift) }}</strong>
          <span>{{ nextHandoverLabel }}</span>
        </div>

        <div class="shift-hero__countdown">
          <AppIcon name="clock" :size="18" />
          <span>через <strong>{{ countdown }}</strong></span>
        </div>
      </div>
    </article>

    <section class="sections" aria-labelledby="sections-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Навигация</p>
          <h2 id="sections-title">Все разделы</h2>
        </div>
        <p class="section-note">Быстрый доступ к рабочим материалам</p>
      </div>

      <div class="section-grid">
        <RouterLink
          v-for="section in sectionItems"
          :key="section.to"
          :to="section.to"
          class="section-card surface"
        >
          <span class="icon-tile" :class="`tone-${section.tone}`">
            <AppIcon :name="section.icon" :size="22" />
          </span>
          <span class="section-card__text">
            <strong>{{ section.label }}</strong>
            <span>{{ section.description }}</span>
          </span>
          <AppIcon
            class="section-card__arrow"
            name="chevron-right"
            :size="18"
          />
        </RouterLink>
      </div>
    </section>

    <p class="home__joke">
      Удачного дня! И не забудь выключить свет на фасаде
    </p>

    <button
      v-if="introDismissed"
      type="button"
      class="link-button"
      @click="introDismissed = false"
    >
      Показать приветствие
    </button>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.home__head h1 {
  margin: 4px 0 0;
  font-size: clamp(30px, 4.2vw, 44px);
  line-height: 1.06;
  letter-spacing: -0.035em;
}

.home__sub {
  margin: 6px 0 0;
  color: var(--color-ink-muted);
  font-size: 14px;
}

/* Welcome */
.welcome {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 20px;
  background: linear-gradient(135deg, #ffffff 0%, #f7fafc 100%);
}

.welcome__mark {
  display: grid;
  flex: none;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.welcome__body {
  flex: 1;
  min-width: 0;
}

.welcome__body h2 {
  margin: 3px 0 6px;
  font-size: 22px;
  letter-spacing: -0.02em;
}

.welcome__body p:not(.eyebrow) {
  max-width: 68ch;
  margin: 0;
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 1.55;
}

.crossed {
  text-decoration: line-through;
  text-decoration-color: var(--color-accent);
  text-decoration-thickness: 2px;
}

.welcome__action {
  flex: none;
}

/* Shift card */
.shift-hero {
  position: relative;
  overflow: hidden;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, #17324d 0%, #0d2338 58%, #3a1a20 100%);
  color: #fff;
  box-shadow: var(--shadow-lg);
}

.shift-hero::before {
  position: absolute;
  top: -45%;
  right: -12%;
  width: 440px;
  height: 440px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(192, 57, 43, 0.4), transparent 66%);
  content: "";
  pointer-events: none;
}

.shift-hero__top {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.shift-hero__label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 8px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.shift-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff8a7a;
  box-shadow: 0 0 0 4px rgba(255, 138, 122, 0.14);
}

.shift-hero h2 {
  margin: 0;
  color: #fff;
  font-size: clamp(30px, 4vw, 42px);
  letter-spacing: -0.03em;
}

.shift-hero__hint {
  margin: 8px 0 0;
  color: rgba(255, 255, 255, 0.66);
  font-size: 13.5px;
}

.shift-hero__ring {
  display: grid;
  flex: none;
  place-items: center;
  width: 132px;
  height: 132px;
  border-radius: 50%;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.24);
}

.shift-hero__ring-inner {
  display: grid;
  place-items: center;
  width: 104px;
  height: 104px;
  border-radius: 50%;
  background: #10283f;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.shift-hero__ring-inner span {
  font-size: 40px;
  font-weight: 750;
  line-height: 0.95;
  letter-spacing: -0.04em;
}

.shift-hero__ring-inner small {
  margin-top: 4px;
  color: rgba(255, 255, 255, 0.58);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.shift-hero__footer {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.shift-hero__next {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.shift-hero__next-label {
  color: rgba(255, 255, 255, 0.58);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.shift-hero__next strong {
  font-size: 18px;
  letter-spacing: -0.01em;
}

.shift-hero__next span:last-child {
  color: rgba(255, 255, 255, 0.7);
  font-size: 13.5px;
}

.shift-hero__countdown {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.09);
  color: rgba(255, 255, 255, 0.76);
  font-size: 13px;
  backdrop-filter: blur(4px);
}

.shift-hero__countdown strong {
  color: #fff;
  font-weight: 700;
}

/* Sections */
.sections {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.section-head h2 {
  margin: 3px 0 0;
  font-size: 24px;
  letter-spacing: -0.025em;
}

.section-note {
  max-width: 300px;
  margin: 0;
  color: var(--color-ink-muted);
  font-size: 13px;
  text-align: right;
}

.section-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 14px;
}

.section-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px;
  color: inherit;
  text-decoration: none;
  transition:
    border-color var(--duration-fast) var(--ease-standard),
    box-shadow var(--duration-fast) var(--ease-standard),
    transform var(--duration-fast) var(--ease-standard);
}

.section-card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.section-card__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.section-card__text strong {
  font-size: 15px;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.section-card__text span {
  color: var(--color-ink-muted);
  font-size: 12.5px;
  line-height: 1.4;
}

.section-card__arrow {
  margin-top: 13px;
  color: var(--color-ink-muted);
  transition: transform var(--duration-fast) var(--ease-standard);
}

.section-card:hover .section-card__arrow {
  transform: translateX(2px);
}

.home__joke {
  margin: 0;
  color: var(--color-ink-muted);
  font-size: 12px;
}

.link-button {
  align-self: flex-start;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.link-button:hover {
  color: var(--color-accent);
}

@media (max-width: 640px) {
  .home {
    gap: 22px;
  }

  .welcome {
    flex-wrap: wrap;
    gap: 14px;
    padding: 18px;
  }

  .welcome__body {
    flex-basis: calc(100% - 66px);
  }

  .welcome__action {
    width: 100%;
  }

  .shift-hero {
    padding: 22px;
  }

  .shift-hero__top {
    align-items: flex-start;
    gap: 14px;
  }

  .shift-hero__ring {
    width: 104px;
    height: 104px;
  }

  .shift-hero__ring-inner {
    width: 82px;
    height: 82px;
  }

  .shift-hero__ring-inner span {
    font-size: 32px;
  }

  .section-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 4px;
  }

  .section-note {
    text-align: left;
  }

  .section-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 380px) {
  .welcome__body h2 {
    font-size: 19px;
  }

  .welcome__body p:not(.eyebrow) {
    font-size: 13.5px;
  }

  .shift-hero {
    padding: 18px;
  }

  .shift-hero h2 {
    font-size: 27px;
  }

  .shift-hero__ring {
    width: 88px;
    height: 88px;
  }

  .shift-hero__ring-inner {
    width: 70px;
    height: 70px;
  }

  .shift-hero__ring-inner span {
    font-size: 28px;
  }

  .shift-hero__ring-inner small {
    font-size: 8.5px;
  }

  .section-card {
    padding: 16px;
  }
}
</style>
