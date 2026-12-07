<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
</script>

<template>
  <section class="page">
    <header class="page-head">
      <span class="icon-tile tone-teal">
        <AppIcon name="hydrant" :size="24" />
      </span>
      <div>
        <p class="eyebrow">Карта</p>
        <h1 class="page-title">Пожарные гидранты</h1>
        <p class="page-lead">
          Расположение гидрантов в районе выезда подразделения.
        </p>
      </div>
    </header>

    <article class="map-card card">
      <span class="map-card__icon" aria-hidden="true">
        <AppIcon name="hydrant" :size="28" />
      </span>
      <div class="map-card__body">
        <h2>Карта гидрантов</h2>
        <p>
          Откройте интерактивную карту с гидрантами в Яндекс Картах.
        </p>
      </div>
      <a
        class="btn map-card__action"
        href="https://yandex.ru/maps/?bookmarks%5BpublicId%5D=cUIoRBQK"
        target="_blank"
        rel="noopener noreferrer"
      >
        Открыть карту
        <AppIcon name="external-link" :size="16" />
      </a>
      <p class="map-card__note">Откроется в новой вкладке.</p>
    </article>

    <p class="thanks">
      Спасибо Алексею Е. за то, что разработал эту карту
    </p>
  </section>
</template>

<style scoped>
.map-card {
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  max-width: 620px;
  padding: 24px;
}

.map-card__icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: var(--tone-teal-bg);
  color: var(--tone-teal-fg);
}

.map-card__body h2 {
  margin: 0;
  font-size: 20px;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.map-card__body p {
  margin: 6px 0 0;
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 1.55;
}

.map-card__action {
  margin-top: 2px;
}

.map-card__note {
  margin: 0;
  color: var(--color-ink-muted);
  font-size: 12px;
}

.thanks {
  margin: 0;
  color: var(--color-ink-muted);
  font-size: 12px;
  line-height: 1.45;
}

@media (max-width: 640px) {
  .map-card {
    padding: 20px;
  }

  .map-card__action {
    width: 100%;
  }
}
</style>
