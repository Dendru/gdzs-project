<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import { checklist } from './checklist.data'
</script>

<template>
  <section class="page">
    <header class="page-head">
      <span class="icon-tile tone-amber">
        <AppIcon name="checklist" :size="24" />
      </span>
      <div>
        <p class="eyebrow">СИЗОД</p>
        <h1 class="page-title">Проверка №1</h1>
        <p class="page-lead">
          Порядок проверки дыхательного аппарата и маски перед заступлением на
          дежурство.
        </p>
      </div>
    </header>

    <ol class="check-list">
      <li
        v-for="(item, index) in checklist"
        :key="index"
        class="check-card card"
      >
        <span class="check-card__num" aria-hidden="true">{{ index + 1 }}</span>
        <div class="check-card__body">
          <p v-if="typeof item === 'string'" class="measure">{{ item }}</p>
          <template v-else>
            <p class="measure">{{ item.title }}</p>
            <ul v-if="item.subList.length" class="check-sublist">
              <li
                v-for="(sub, subIndex) in item.subList"
                :key="subIndex"
              >
                {{ sub }}
              </li>
            </ul>
          </template>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.check-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.check-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
}

.check-card__num {
  display: grid;
  flex: none;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: var(--tone-amber-bg);
  color: var(--tone-amber-fg);
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.check-card__body {
  min-width: 0;
  padding-top: 2px;
}

.check-card__body p {
  margin: 0;
  color: var(--color-ink-soft);
  font-size: 14.5px;
  line-height: 1.5;
}

.check-sublist {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 8px 0 0;
  padding-left: 18px;
  color: var(--color-ink-muted);
  font-size: 13.5px;
  line-height: 1.45;
}

@media (max-width: 420px) {
  .check-card {
    padding: 14px;
    gap: 12px;
  }

  .check-card__num {
    width: 28px;
    height: 28px;
  }

  .check-card__body p {
    font-size: 14px;
  }
}
</style>
