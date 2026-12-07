<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import { acceptance } from './acceptance.data'
</script>

<template>
  <section class="page">
    <header class="page-head">
      <span class="icon-tile tone-blue">
        <AppIcon name="acceptance" :size="24" />
      </span>
      <div>
        <p class="eyebrow">Дежурство</p>
        <h1 class="page-title">Приём дежурства</h1>
        <p class="page-lead">
          Что принимает каждый номер расчёта при заступлении на дежурство.
        </p>
      </div>
    </header>

    <div class="role-grid card-grid">
      <article
        v-for="(role, index) in acceptance"
        :key="role.name"
        class="role-card card"
      >
        <header class="role-card__head">
          <span class="role-card__num" aria-hidden="true">{{ index + 1 }}</span>
          <h2>{{ role.name }}</h2>
        </header>
        <p>{{ role.body }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.role-grid {
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}

.role-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
}

.role-card__head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.role-card__num {
  display: grid;
  flex: none;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: var(--tone-blue-bg);
  color: var(--tone-blue-fg);
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.role-card h2 {
  margin: 0;
  font-size: 17px;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.role-card p {
  margin: 0;
  color: var(--color-ink-soft);
  font-size: 14px;
  line-height: 1.55;
}

@media (max-width: 420px) {
  .role-card {
    padding: 17px;
  }
}
</style>
