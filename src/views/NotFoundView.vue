<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import { sectionItems } from '@/navigation'

const quickLinks = sectionItems.filter((item) =>
  ['/duties', '/checklist', '/calculator'].includes(item.to)
)
</script>

<template>
  <section class="page not-found">
    <div class="not-found__card card">
      <span class="not-found__code" aria-hidden="true">404</span>
      <p class="eyebrow">Ошибка</p>
      <h1 class="page-title">Страница не найдена</h1>
      <p class="page-lead not-found__lead">
        Такого раздела нет. Возможно, ссылка устарела — вернитесь на главную
        или откройте нужный раздел.
      </p>

      <RouterLink class="btn not-found__action" to="/">
        <AppIcon name="home" :size="18" />
        На главную
      </RouterLink>

      <nav class="not-found__links" aria-label="Популярные разделы">
        <RouterLink
          v-for="item in quickLinks"
          :key="item.to"
          :to="item.to"
          class="quick-link"
        >
          <AppIcon :name="item.icon" :size="16" />
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  align-items: center;
  padding-top: 12px;
}

.not-found__card {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  max-width: 560px;
  padding: clamp(28px, 6vw, 44px);
  text-align: center;
}

.not-found__code {
  color: var(--color-accent);
  font-size: clamp(56px, 12vw, 84px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.06em;
}

.not-found__card .page-title {
  margin-top: 2px;
}

.not-found__lead {
  margin-top: 4px;
}

.not-found__action {
  margin-top: 16px;
}

.not-found__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
  width: 100%;
}

.quick-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  padding: 8px 13px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface-muted);
  color: var(--color-ink-soft);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color var(--duration-fast) var(--ease-standard),
    background-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.quick-link:hover {
  border-color: var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-primary);
}

@media (max-width: 420px) {
  .not-found__action {
    width: 100%;
  }
}
</style>
