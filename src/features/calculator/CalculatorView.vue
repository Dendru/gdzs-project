<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { calculateGdzs } from './calculator'

const timeOnInclusion = ref('')
const pressure1 = ref<number | null>(null)
const pressure2 = ref<number | null>(null)
const pressure3 = ref<number | null>(null)
const cylinderVolume = ref<number | null>(6.8)

const result = computed(() =>
  calculateGdzs({
    timeOnInclusion: timeOnInclusion.value,
    pressures: [pressure1.value, pressure2.value, pressure3.value],
    cylinderVolume: cylinderVolume.value
  })
)

function setCurrentTime (): void {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  timeOnInclusion.value = `${hours}:${minutes}`
}

function reset (): void {
  timeOnInclusion.value = ''
  pressure1.value = null
  pressure2.value = null
  pressure3.value = null
  cylinderVolume.value = 6.8
}
</script>

<template>
  <section class="page">
    <header class="page-head">
      <span class="icon-tile tone-red">
        <AppIcon name="calculator" :size="24" />
      </span>
      <div>
        <p class="eyebrow">Расчёт</p>
        <h1 class="page-title">Калькулятор ГДЗС</h1>
        <p class="page-lead">
          Расчёт давления и времени работы звена по показаниям манометров при
          включении в СИЗОД.
        </p>
      </div>
    </header>

    <div class="calc-layout">
      <form class="calc-form card" @submit.prevent>
        <div class="field">
          <label class="field__label" for="time-on-inclusion">
            Время включения в СИЗОД
          </label>
          <div class="time-row">
            <input
              id="time-on-inclusion"
              v-model="timeOnInclusion"
              class="input time-input"
              type="time"
              required
            />
            <button
              type="button"
              class="btn btn--secondary"
              @click="setCurrentTime"
            >
              Сейчас
            </button>
          </div>
        </div>

        <fieldset class="pressure-fieldset">
          <legend class="field__label">
            Давление при включении T<sub>включ</sub>, атм
          </legend>
          <p class="field__hint">
            Показания манометров каждого газодымозащитника.
          </p>
          <div class="pressure-grid">
            <div class="field">
              <label class="field__label" for="pressure-1">Пожарный 1</label>
              <input
                id="pressure-1"
                v-model.number="pressure1"
                class="input"
                type="number"
                inputmode="numeric"
                min="260"
                max="300"
                placeholder="280"
              />
              <span class="field__hint">260–300 атм</span>
            </div>
            <div class="field">
              <label class="field__label" for="pressure-2">Пожарный 2</label>
              <input
                id="pressure-2"
                v-model.number="pressure2"
                class="input"
                type="number"
                inputmode="numeric"
                min="260"
                max="300"
                placeholder="270"
              />
              <span class="field__hint">260–300 атм</span>
            </div>
            <div class="field">
              <label class="field__label" for="pressure-3">Пожарный 3</label>
              <input
                id="pressure-3"
                v-model.number="pressure3"
                class="input"
                type="number"
                inputmode="numeric"
                min="260"
                max="300"
                placeholder="290"
              />
              <span class="field__hint">260–300 атм</span>
            </div>
          </div>
        </fieldset>

        <div class="field volume-field">
          <label class="field__label" for="cylinder-volume">
            Объём баллона V<sub>бал.</sub>, л
          </label>
          <input
            id="cylinder-volume"
            v-model.number="cylinderVolume"
            class="input"
            type="number"
            inputmode="decimal"
            min="0.1"
            step="0.1"
            placeholder="6.8"
          />
          <span class="field__hint">Обычно 6,8 л.</span>
        </div>

        <div class="calc-actions">
          <button type="button" class="btn btn--secondary" @click="reset">
            Сбросить
          </button>
        </div>
      </form>

      <div v-if="result" class="calc-results" aria-live="polite">
        <article class="result-card card">
          <header class="result-card__head">
            <span class="result-card__num" aria-hidden="true">1</span>
            <h2>Максимальное падение давления</h2>
          </header>
          <p class="result-card__desc">
            Давление, которое звено может максимально израсходовать при
            следовании к очагу и работе на месте пожара. Берётся минимальное
            давление из переданных газодымозащитниками.
          </p>
          <p class="formula">
            P<sub>макс.пад.</sub> = P<sub>мин.давл.включ.</sub> ÷ 3
          </p>
          <p class="formula formula--value">
            P<sub>макс.пад.</sub> = {{ result.minPressure }} ÷ 3 =
            <strong>{{ result.maxPressureDrop }} атм</strong>
          </p>
        </article>

        <article class="result-card card">
          <header class="result-card__head">
            <span class="result-card__num" aria-hidden="true">2</span>
            <h2>
              Контрольное давление выхода из непригодной для дыхания среды
            </h2>
          </header>
          <p class="formula">
            P<sub>контр.давл.вых.</sub> = P<sub>мин.давл.включ.</sub> −
            P<sub>макс.пад.</sub>
          </p>
          <p class="formula formula--value">
            P<sub>контр.давл.вых.</sub> = {{ result.minPressure }} −
            {{ result.maxPressureDrop }} =
            <strong>{{ result.outletPressure }} атм</strong>
          </p>
        </article>

        <article class="result-card card">
          <header class="result-card__head">
            <span class="result-card__num" aria-hidden="true">3</span>
            <h2>Время до команды на возвращение</h2>
          </header>
          <p class="result-card__desc">
            Промежуток времени с момента включения в СИЗОД до подачи команды
            постовым поста безопасности ГДЗС на возвращение звена.
          </p>
          <p class="formula">
            ΔT = P<sub>макс.пад.</sub> ∙ V<sub>бал.</sub> ÷ 45
          </p>
          <p class="formula formula--value">
            ΔT = {{ result.maxPressureDrop }} ∙ {{ cylinderVolume }} ÷ 45 =
            <strong>{{ result.deltaTime }} мин</strong>
          </p>
        </article>

        <article class="result-card card">
          <header class="result-card__head">
            <span class="result-card__num" aria-hidden="true">4</span>
            <h2>Время подачи команды на возвращение</h2>
          </header>
          <p class="result-card__desc">
            Время подачи команды на возвращение звена ГДЗС из непригодной для
            дыхания среды.
          </p>
          <p class="formula">
            T<sub>вых</sub> = T<sub>включ</sub> + ΔT
          </p>
          <p class="formula formula--value">
            T<sub>вых</sub> = {{ timeOnInclusion }} + {{ result.deltaTime }} =
            <strong>{{ result.exitTime }}</strong>
            <span v-if="result.exitCrossesMidnight" class="formula__note">
              (следующие сутки)
            </span>
          </p>
        </article>

        <article class="result-card card">
          <header class="result-card__head">
            <span class="result-card__num" aria-hidden="true">5</span>
            <h2>Общее время работы</h2>
          </header>
          <p class="formula">
            T<sub>общ.</sub> = P<sub>мин.давл.включ.</sub> ∙ V<sub>бал.</sub> ÷
            45
          </p>
          <p class="formula formula--value">
            T<sub>общ.</sub> = {{ result.minPressure }} ∙ {{ cylinderVolume }} ÷
            45 = <strong>{{ result.totalWorkingTime }} мин</strong>
          </p>
        </article>

        <article class="result-card card">
          <header class="result-card__head">
            <span class="result-card__num" aria-hidden="true">6</span>
            <h2>Ожидаемое время возвращения звена</h2>
          </header>
          <p class="formula">
            T<sub>возвр.</sub> = T<sub>включ</sub> + T<sub>общ.</sub>
          </p>
          <p class="formula formula--value">
            T<sub>возвр.</sub> = {{ timeOnInclusion }} +
            {{ result.totalWorkingTime }} =
            <strong>{{ result.timeToReturn }}</strong>
            <span v-if="result.returnCrossesMidnight" class="formula__note">
              (следующие сутки)
            </span>
          </p>
        </article>
      </div>

      <div v-else class="calc-placeholder card">
        <AppIcon name="info" :size="24" />
        <p>
          Введите время включения, три давления и объём баллона — расчёт
          появится здесь.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.calc-layout {
  display: grid;
  align-items: start;
  gap: 18px;
  min-width: 0;
}

.calc-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 22px;
}

.time-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.time-input {
  flex: 1 1 140px;
  max-width: 190px;
}

.pressure-fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.pressure-fieldset legend {
  padding: 0;
}

.pressure-fieldset .field__hint {
  margin-top: 4px;
}

.pressure-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.pressure-grid .field {
  gap: 5px;
}

.volume-field {
  max-width: 220px;
}

.calc-actions {
  display: flex;
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
}

.calc-results {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.result-card {
  padding: 18px 20px;
}

.result-card__head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.result-card__num {
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: var(--color-accent-soft);
  color: var(--color-accent-hover);
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.result-card h2 {
  margin: 2px 0 0;
  font-size: 16px;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.result-card__desc {
  margin: 8px 0 0;
  color: var(--color-ink-muted);
  font-size: 13px;
  line-height: 1.5;
}

.formula {
  margin: 12px 0 0;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--color-surface-muted);
  color: var(--color-ink-soft);
  font-size: 13.5px;
  line-height: 1.55;
  overflow-wrap: break-word;
}

.formula--value {
  background: var(--color-accent-soft);
  color: var(--color-accent-hover);
  font-weight: 600;
}

.formula--value strong {
  color: var(--color-accent-hover);
  font-weight: 800;
}

.formula__note {
  color: var(--color-ink-muted);
  font-size: 12px;
  font-weight: 500;
}

.calc-placeholder {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  color: var(--color-ink-muted);
}

.calc-placeholder p {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
}

@media (min-width: 1024px) {
  .calc-layout {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  }

  .calc-form {
    position: sticky;
    top: 84px;
  }

  .pressure-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 420px) {
  .calc-form {
    padding: 18px;
  }

  .time-row {
    align-items: stretch;
    flex-direction: column;
  }

  .time-input {
    flex: none;
    max-width: none;
  }

  .time-row .btn {
    width: 100%;
  }

  .volume-field {
    max-width: none;
  }

  .calc-actions .btn {
    width: 100%;
  }

  .result-card {
    padding: 16px;
  }
}
</style>
