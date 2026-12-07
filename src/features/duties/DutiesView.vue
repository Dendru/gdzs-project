<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import { duties } from './duties.data'

const sectionMeta = [
  { icon: 'duties', tone: 'blue' },
  { icon: 'flame', tone: 'red' },
  { icon: 'acceptance', tone: 'amber' },
  { icon: 'checklist', tone: 'green' }
] as const

function jumpTo (index: number): void {
  const heading = document.getElementById(`duty-${index + 1}-title`)
  heading?.focus()
}
</script>

<template>
  <section class="page">
    <header class="page-head">
      <div>
        <p class="eyebrow">Справочник</p>
        <h1 class="page-title">Обязанности</h1>
        <p class="page-lead">
          Пожарного, газодымозащитника, постового у фасада и на посту
          безопасности ГДЗС.
        </p>
      </div>
    </header>

    <nav class="duty-jump" aria-label="Быстрый переход к обязанностям">
      <button
        v-for="(duty, index) in duties"
        :key="duty.name"
        type="button"
        class="duty-jump__item"
        @click="jumpTo(index)"
      >
        <span class="duty-jump__num" aria-hidden="true">{{ index + 1 }}</span>
        {{ duty.name }}
      </button>
    </nav>

    <article
      v-for="(duty, index) in duties"
      :id="`duty-${index + 1}`"
      :key="duty.name"
      class="duty-card card scroll-target"
    >
      <header class="duty-card__head">
        <span class="icon-tile" :class="`tone-${sectionMeta[index].tone}`">
          <AppIcon :name="sectionMeta[index].icon" :size="22" />
        </span>
        <div class="duty-card__heading">
          <p class="eyebrow">Раздел {{ index + 1 }}</p>
          <h2 :id="`duty-${index + 1}-title`" tabindex="-1">
            {{ duty.name }}
          </h2>
        </div>
      </header>

      <ol class="duty-list">
        <li v-for="(item, itemIndex) in duty.body" :key="itemIndex">
          <p class="measure">{{ item }}</p>
        </li>
      </ol>
    </article>

    <p class="thanks">
      Спасибо товарищу Борейко, что не забывает напоминать о том, что
      обязанности обновились
    </p>
  </section>
</template>

<style scoped>
.duty-jump {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.duty-jump__item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  min-height: 44px;
  padding: 9px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-ink-soft);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  text-align: left;
  cursor: pointer;
  transition:
    border-color var(--duration-fast) var(--ease-standard),
    background-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.duty-jump__item:hover {
  border-color: var(--color-border-strong);
  background: var(--color-surface-muted);
  color: var(--color-primary);
}

.duty-jump__num {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 11px;
  font-weight: 700;
}

.duty-card {
  padding: 22px;
}

.duty-card__head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

.duty-card__heading {
  min-width: 0;
}

.duty-card__heading h2 {
  margin: 3px 0 0;
  font-size: 19px;
  line-height: 1.25;
  letter-spacing: -0.015em;
}

.duty-card__heading h2:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 4px;
  border-radius: 4px;
}

.duty-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: duty-item;
}

.duty-list li {
  position: relative;
  padding-left: 38px;
  counter-increment: duty-item;
}

.duty-list li::before {
  position: absolute;
  top: 0;
  left: 0;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: var(--color-surface-muted);
  color: var(--color-ink-muted);
  content: counter(duty-item);
  font-size: 12px;
  font-weight: 700;
}

.duty-list p {
  margin: 0;
  color: var(--color-ink-soft);
  font-size: 14.5px;
  line-height: 1.55;
}

.thanks {
  margin: 0;
  color: var(--color-ink-muted);
  font-size: 12px;
  line-height: 1.45;
}

@media (max-width: 420px) {
  .duty-card {
    padding: 18px;
  }

  .duty-card__head {
    align-items: flex-start;
  }

  .duty-card__heading h2 {
    font-size: 17px;
  }

  .duty-list li {
    padding-left: 34px;
  }
}
</style>
