<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { documents } from './documents.data'

const query = ref('')

const normalizedQuery = computed(() => query.value.trim().toLowerCase())

const filteredDocuments = computed(() => {
  const value = normalizedQuery.value

  if (!value) {
    return documents
  }

  return documents.filter((entry) =>
    `${entry.numAndDate} ${entry.name} ${entry.body}`.toLowerCase().includes(value)
  )
})

function splitNumber (value: string): { number: string; date: string | null } {
  const parts = value.split(/\s+от\s+/)

  if (parts.length < 2) {
    return { number: value, date: null }
  }

  return { number: parts[0] ?? value, date: parts.slice(1).join(' от ') }
}

const visibleDocuments = computed(() =>
  filteredDocuments.value.map((entry) => ({
    ...entry,
    ...splitNumber(entry.numAndDate)
  }))
)

const countLabel = computed(() =>
  normalizedQuery.value
    ? `Найдено: ${visibleDocuments.value.length} из ${documents.length}`
    : `Всего документов: ${documents.length}`
)
</script>

<template>
  <section class="page">
    <header class="page-head">
      <span class="icon-tile tone-violet">
        <AppIcon name="documents" :size="24" />
      </span>
      <div>
        <p class="eyebrow">Нормативная база</p>
        <h1 class="page-title">Документы</h1>
        <p class="page-lead">
          Уставы, приказы и нормативные акты, на которые опирается служба
          подразделения.
        </p>
      </div>
    </header>

    <div class="docs-tools">
      <div class="field search-field">
        <label class="field__label" for="document-search">
          Поиск по документам
        </label>
        <AppIcon
          class="search-field__icon"
          name="search"
          :size="18"
        />
        <input
          id="document-search"
          v-model="query"
          class="input"
          type="search"
          placeholder="Номер или название"
          autocomplete="off"
        />
      </div>
      <p class="docs-count" aria-live="polite">{{ countLabel }}</p>
    </div>

    <div v-if="visibleDocuments.length" class="docs-grid card-grid">
      <article
        v-for="entry in visibleDocuments"
        :key="entry.numAndDate"
        class="doc-card card"
      >
        <div class="doc-card__top">
          <span class="badge doc-card__num">{{ entry.number }}</span>
          <span v-if="entry.date" class="doc-card__date">{{ entry.date }}</span>
        </div>
        <h2>{{ entry.name }}</h2>
        <p v-if="entry.body">{{ entry.body }}</p>
      </article>
    </div>

    <div v-else class="empty-state">
      <AppIcon name="search" :size="26" />
      <p><strong>Ничего не найдено</strong></p>
      <p>Попробуйте другой номер, название или ключевое слово.</p>
      <button
        type="button"
        class="btn btn--secondary"
        @click="query = ''"
      >
        Сбросить поиск
      </button>
    </div>
  </section>
</template>

<style scoped>
.docs-tools {
  display: flex;
  align-items: flex-end;
  gap: 16px;
}

.docs-tools .field {
  flex: 1;
  max-width: 520px;
}

.docs-count {
  margin: 0 0 12px;
  color: var(--color-ink-muted);
  font-size: 12.5px;
  white-space: nowrap;
}

.docs-grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

.doc-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
}

.doc-card__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.doc-card__num {
  background: var(--tone-violet-bg);
  color: var(--tone-violet-fg);
  font-variant-numeric: tabular-nums;
}

.doc-card__date {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.doc-card h2 {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.35;
  letter-spacing: -0.01em;
}

.doc-card p {
  margin: 0;
  color: var(--color-ink-muted);
  font-size: 13.5px;
  line-height: 1.5;
}

@media (max-width: 640px) {
  .docs-tools {
    align-items: stretch;
    flex-direction: column;
    gap: 8px;
  }

  .docs-tools .field {
    max-width: none;
  }

  .docs-count {
    margin: 0;
  }

  .docs-grid {
    grid-template-columns: 1fr;
  }
}
</style>
