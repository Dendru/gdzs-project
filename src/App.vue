<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import { formatShift } from '@/features/shift/shift'
import { useShift } from '@/features/shift/useShift'
import {
  mobileMore,
  mobileMorePaths,
  mobilePrimary,
  navItems
} from '@/navigation'

const route = useRoute()
const { currentShift, formattedDate, formattedTime } = useShift()

const pageTitle = computed(() =>
  typeof route.meta.title === 'string' ? route.meta.title : 'Пожарная шпаргалка'
)
const isMoreActive = computed(() => mobileMorePaths.has(route.path))

const moreOpen = ref(false)
const moreDialog = ref<HTMLDialogElement | null>(null)
const mainRef = ref<HTMLElement | null>(null)

function focusMain (): void {
  mainRef.value?.focus()
}

function openMore (): void {
  if (!moreDialog.value || moreDialog.value.open) return
  moreDialog.value.showModal()
  moreOpen.value = true
}

function closeMore (): void {
  moreDialog.value?.close()
}

function handleSheetClick (event: MouseEvent): void {
  if (event.target === event.currentTarget) {
    closeMore()
  }
}

watch(
  () => route.fullPath,
  () => {
    if (moreDialog.value?.open) {
      moreDialog.value.close()
    }
  }
)
</script>

<template>
  <a class="skip-link" href="#main" @click.prevent="focusMain">
    Перейти к содержимому
  </a>

  <div class="app-shell">
    <aside class="sidebar">
      <RouterLink class="brand" to="/">
        <span class="brand-mark">
          <AppIcon name="flame" :size="23" />
        </span>
        <span class="brand-text">
          <strong>Пожарная шпаргалка</strong>
          <small>60 ПЧ · ГДЗС</small>
        </span>
      </RouterLink>

      <nav class="side-nav" aria-label="Разделы приложения">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="side-nav__link"
          active-class="is-active"
        >
          <AppIcon :name="item.icon" :size="20" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="sidebar-footer">
        <p class="sidebar-note">
          <AppIcon name="clock" :size="15" />
          <span>Смена ежедневно в 09:15</span>
        </p>
        <p>© 2026 · Dendru</p>
      </div>
    </aside>

    <div class="app-main">
      <header class="app-bar">
        <RouterLink class="app-bar__brand" to="/">
          <span class="brand-mark brand-mark--compact">
            <AppIcon name="flame" :size="19" />
          </span>
          <span class="app-bar__brand-text">
            <strong>Пожарная шпаргалка</strong>
            <small>60 ПЧ</small>
          </span>
        </RouterLink>

        <div class="app-bar__heading">
          <span>60 ПЧ</span>
          <strong>{{ pageTitle }}</strong>
        </div>

        <div class="app-bar__meta">
          <span class="app-bar__datetime">
            <AppIcon name="clock" :size="16" />
            <span>{{ formattedDate }} · {{ formattedTime }}</span>
          </span>
          <span class="shift-chip">
            <span class="shift-chip__dot" aria-hidden="true"></span>
            {{ formatShift(currentShift) }}
          </span>
        </div>
      </header>

      <main
        id="main"
        ref="mainRef"
        class="app-content"
        tabindex="-1"
      >
        <RouterView v-slot="{ Component }">
          <Transition name="page" mode="out-in">
            <component :is="Component" :key="route.path" />
          </Transition>
        </RouterView>
      </main>

      <footer class="app-footer">
        <span>Пожарная шпаргалка 60 ПЧ</span>
        <span>© 2026 · Dendru</span>
      </footer>
    </div>
  </div>

  <nav class="bottom-nav" aria-label="Основная навигация">
    <RouterLink
      v-for="item in mobilePrimary"
      :key="item.to"
      :to="item.to"
      class="bottom-nav__item"
      active-class="is-active"
    >
      <span class="bottom-nav__indicator">
        <AppIcon :name="item.icon" :size="22" />
      </span>
      <span class="bottom-nav__label">
        {{ item.shortLabel ?? item.label }}
      </span>
    </RouterLink>

    <button
      type="button"
      class="bottom-nav__item"
      :class="{ 'is-active': isMoreActive }"
      aria-label="Ещё разделы"
      aria-haspopup="dialog"
      aria-controls="more-sections"
      :aria-expanded="moreOpen"
      @click="openMore"
    >
      <span class="bottom-nav__indicator">
        <AppIcon name="more" :size="22" />
      </span>
      <span class="bottom-nav__label">Ещё</span>
    </button>
  </nav>

  <dialog
    id="more-sections"
    ref="moreDialog"
    class="more-sheet"
    aria-labelledby="more-title"
    @close="moreOpen = false"
    @click="handleSheetClick"
  >
    <div class="more-sheet__panel">
      <header class="more-sheet__head">
        <div>
          <p class="eyebrow">Навигация</p>
          <h2 id="more-title">Ещё разделы</h2>
        </div>
        <button
          type="button"
          class="icon-button"
          aria-label="Закрыть"
          @click="closeMore"
        >
          <AppIcon name="close" :size="20" />
        </button>
      </header>

      <nav class="more-sheet__nav" aria-label="Дополнительные разделы">
        <RouterLink
          v-for="item in mobileMore"
          :key="item.to"
          :to="item.to"
          class="more-link"
          @click="closeMore"
        >
          <span class="icon-tile" :class="`tone-${item.tone}`">
            <AppIcon :name="item.icon" :size="20" />
          </span>
          <span class="more-link__text">
            <strong>{{ item.label }}</strong>
            <span>{{ item.description }}</span>
          </span>
          <AppIcon class="more-link__arrow" name="chevron-right" :size="18" />
        </RouterLink>
      </nav>
    </div>
  </dialog>
</template>

<style scoped>
.skip-link {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 650;
  text-decoration: none;
  box-shadow: var(--shadow-md);
  transform: translateY(-160%);
  transition: transform var(--duration-fast) var(--ease-standard);
}

.skip-link:focus {
  transform: translateY(0);
}

.app-shell {
  display: grid;
  grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
  gap: 28px;
  width: min(100%, var(--shell-max));
  margin: 0 auto;
  padding: 24px;
  align-items: start;
}

/* Sidebar */
.sidebar {
  position: sticky;
  top: 24px;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 48px);
  max-height: calc(100vh - 48px);
  padding: 20px;
  overflow-y: auto;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px;
  border-radius: var(--radius-md);
  color: var(--color-ink);
  text-decoration: none;
}

.brand-mark {
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: linear-gradient(145deg, #1a3854 0%, #0c2033 100%);
  color: #ffc08a;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 6px 16px rgba(13, 36, 57, 0.24);
}

.brand-mark--compact {
  width: 36px;
  height: 36px;
  border-radius: 12px;
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-text strong {
  font-size: 15px;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.brand-text small {
  margin-top: 2px;
  color: var(--color-ink-muted);
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.04em;
}

.side-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 24px;
}

.side-nav__link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  color: var(--color-ink-soft);
  font-size: 14px;
  font-weight: 550;
  text-decoration: none;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.side-nav__link:hover {
  background: var(--color-surface-muted);
  color: var(--color-primary);
}

.side-nav__link.is-active {
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: 700;
  box-shadow: inset 3px 0 0 var(--color-accent);
}

.sidebar-footer {
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid var(--color-border);
  color: var(--color-ink-muted);
  font-size: 11.5px;
}

.sidebar-footer p {
  margin: 0;
}

.sidebar-note {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px !important;
}

/* Main column */
.app-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.app-bar {
  position: sticky;
  top: 0;
  z-index: 15;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
  margin-bottom: 24px;
  padding: 10px 4px;
  background: linear-gradient(
    to bottom,
    rgba(242, 244, 247, 0.96) 68%,
    rgba(242, 244, 247, 0)
  );
  backdrop-filter: blur(8px);
}

.app-bar__brand {
  display: none;
  align-items: center;
  gap: 10px;
  min-width: 0;
  color: var(--color-ink);
  text-decoration: none;
}

.app-bar__brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.app-bar__brand-text strong {
  overflow: hidden;
  font-size: 14px;
  line-height: 1.15;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.app-bar__brand-text small {
  color: var(--color-ink-muted);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.app-bar__heading {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.app-bar__heading span {
  color: var(--color-ink-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.app-bar__heading strong {
  overflow: hidden;
  font-size: 18px;
  line-height: 1.2;
  letter-spacing: -0.015em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.app-bar__meta {
  display: flex;
  flex: none;
  align-items: center;
  gap: 12px;
}

.app-bar__datetime {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--color-ink-muted);
  font-size: 12.5px;
  white-space: nowrap;
}

.shift-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-primary);
  font-size: 12.5px;
  font-weight: 650;
  white-space: nowrap;
  box-shadow: var(--shadow-sm);
}

.shift-chip__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #1b7f4b;
  box-shadow: 0 0 0 3px rgba(27, 127, 75, 0.14);
}

.app-content {
  flex: 1;
  min-width: 0;
}

.app-content:focus {
  outline: none;
}

.app-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 36px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
  color: var(--color-ink-muted);
  font-size: 11.5px;
}

/* Bottom navigation */
.bottom-nav {
  display: none;
}

/* "More" bottom sheet */
.more-sheet {
  width: min(520px, 100%);
  max-width: 520px;
  max-height: min(80vh, 640px);
  margin: auto auto 0;
  padding: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 0;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  background: var(--color-surface);
  color: var(--color-ink);
  box-shadow: var(--shadow-lg);
}

.more-sheet::backdrop {
  background: rgba(9, 21, 34, 0.5);
  backdrop-filter: blur(2px);
}

.more-sheet[open] {
  animation: sheet-in var(--duration-base) var(--ease-standard);
}

.more-sheet[open]::backdrop {
  animation: backdrop-in var(--duration-base) var(--ease-standard);
}

.more-sheet__panel {
  padding: 20px 20px calc(24px + env(safe-area-inset-bottom));
}

.more-sheet__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.more-sheet__head h2 {
  margin: 4px 0 0;
  font-size: 22px;
  letter-spacing: -0.02em;
}

.icon-button {
  display: grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--color-surface-muted);
  color: var(--color-ink-soft);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard);
}

.icon-button:hover {
  background: var(--color-surface-strong);
}

.more-sheet__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.more-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px;
  border-radius: var(--radius-md);
  color: var(--color-ink);
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard);
}

.more-link:hover {
  background: var(--color-surface-muted);
}

.more-link .icon-tile {
  width: 40px;
  height: 40px;
  border-radius: 12px;
}

.more-link__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.more-link__text strong {
  font-size: 14px;
  line-height: 1.3;
}

.more-link__text span {
  margin-top: 2px;
  color: var(--color-ink-muted);
  font-size: 12px;
  line-height: 1.35;
}

.more-link__arrow {
  color: var(--color-ink-muted);
}

@keyframes sheet-in {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes backdrop-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 899px) {
  .app-shell {
    display: block;
    width: 100%;
    padding: 0 16px calc(var(--bottom-nav-height) + 32px);
  }

  .sidebar {
    display: none;
  }

  .app-bar {
    margin: 0 -16px 20px;
    padding: max(10px, env(safe-area-inset-top)) 16px 10px;
  }

  .app-bar__heading,
  .app-bar__datetime {
    display: none;
  }

  .app-bar__brand {
    display: flex;
  }

  .app-bar__meta {
    gap: 8px;
  }

  .bottom-nav {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 30;
    display: flex;
    height: calc(var(--bottom-nav-height) + env(safe-area-inset-bottom));
    padding: 6px 6px env(safe-area-inset-bottom);
    border-top: 1px solid var(--color-border);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 -8px 28px rgba(18, 35, 52, 0.08);
    backdrop-filter: blur(14px);
  }

  .bottom-nav__item {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-width: 0;
    padding: 2px 0;
    border: 0;
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--color-ink-muted);
    font-size: 10px;
    font-weight: 600;
    line-height: 1.15;
    text-decoration: none;
    cursor: pointer;
  }

  .bottom-nav__indicator {
    display: grid;
    place-items: center;
    width: 48px;
    height: 30px;
    border-radius: var(--radius-pill);
    transition:
      background-color var(--duration-fast) var(--ease-standard),
      color var(--duration-fast) var(--ease-standard);
  }

  .bottom-nav__item:hover .bottom-nav__indicator {
    background: var(--color-surface-muted);
  }

  .bottom-nav__item.is-active {
    color: var(--color-accent);
  }

  .bottom-nav__item.is-active .bottom-nav__indicator {
    background: var(--color-accent-soft);
  }

  .bottom-nav__label {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .app-footer {
    margin-top: 28px;
  }
}

@media (max-width: 360px) {
  .app-bar__brand-text strong {
    font-size: 12px;
  }

  .shift-chip {
    padding: 6px 10px;
    font-size: 11.5px;
  }
}
</style>
