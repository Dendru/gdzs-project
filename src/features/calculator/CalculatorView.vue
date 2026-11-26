<script setup lang="ts">
import { computed, ref } from 'vue'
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
  <section>
    <h2>Калькулятор ГДЗС</h2>

    <div class="calculator-form">
      <p class="time-row">
        <label for="time-on-inclusion">Время включения в СИЗОД:</label>
        <input
          id="time-on-inclusion"
          v-model="timeOnInclusion"
          type="time"
          class="time-input"
          required
        />
        <button type="button" class="btn small" @click="setCurrentTime">
          Сейчас
        </button>
      </p>

      <fieldset>
        <legend>
          Давление газодымозащитников при включении T<sub>включ</sub>, атм
        </legend>
        <div class="pressure-grid">
          <label>
            Пожарный 1
            <input
              v-model.number="pressure1"
              type="number"
              inputmode="numeric"
              min="260"
              max="300"
              placeholder="280"
            />
          </label>
          <label>
            Пожарный 2
            <input
              v-model.number="pressure2"
              type="number"
              inputmode="numeric"
              min="260"
              max="300"
              placeholder="270"
            />
          </label>
          <label>
            Пожарный 3
            <input
              v-model.number="pressure3"
              type="number"
              inputmode="numeric"
              min="260"
              max="300"
              placeholder="290"
            />
          </label>
        </div>
      </fieldset>

      <p class="volume-row">
        <label for="cylinder-volume">
          Объём баллона V<sub>бал.</sub>, л:
        </label>
        <input
          id="cylinder-volume"
          v-model.number="cylinderVolume"
          type="number"
          inputmode="decimal"
          min="0.1"
          step="0.1"
          placeholder="6.8"
        />
      </p>

      <button type="button" class="btn" @click="reset">Сбросить</button>
    </div>

    <div v-if="result" class="results" aria-live="polite">
      <p>
        <b>1. Максимальное падение давления</b> — давление, которое звено может
        максимально израсходовать при следовании к очагу и работе на месте
        пожара. Берётся минимальное давление из переданных газодымозащитниками.
      </p>
      <h3>P<sub>макс.пад.</sub> = P<sub>мин.давл.включ.</sub> ÷ 3</h3>
      <h3>
        P<sub>макс.пад.</sub> = {{ result.minPressure }} ÷ 3 =
        {{ result.maxPressureDrop }} атм
      </h3>

      <p>
        <b>2. Контрольное давление выхода из непригодной для дыхания среды</b>
      </p>
      <h3>
        P<sub>контр.давл.вых.</sub> = P<sub>мин.давл.включ.</sub> −
        P<sub>макс.пад.</sub>
      </h3>
      <h3>
        P<sub>контр.давл.вых.</sub> = {{ result.minPressure }} −
        {{ result.maxPressureDrop }} = {{ result.outletPressure }} атм
      </h3>

      <p>
        <b>
          3. Промежуток времени с момента включения в СИЗОД до подачи команды
          постовым поста безопасности ГДЗС на возвращение звена
        </b>
      </p>
      <h3>ΔT = P<sub>макс.пад.</sub> ∙ V<sub>бал.</sub> ÷ 45</h3>
      <h3>
        ΔT = {{ result.maxPressureDrop }} ∙ {{ cylinderVolume }} ÷ 45 =
        {{ result.deltaTime }} мин
      </h3>

      <p>
        <b>
          4. Время подачи команды на возвращение звена ГДЗС из непригодной для
          дыхания среды
        </b>
      </p>
      <h3>T<sub>вых</sub> = T<sub>включ</sub> + ΔT</h3>
      <h3>
        T<sub>вых</sub> = {{ timeOnInclusion }} + {{ result.deltaTime }} =
        {{ result.exitTime }}
        <span v-if="result.exitCrossesMidnight">(следующие сутки)</span>
      </h3>

      <p><b>5. Общее время работы</b></p>
      <h3>
        T<sub>общ.</sub> = P<sub>мин.давл.включ.</sub> ∙ V<sub>бал.</sub> ÷ 45
      </h3>
      <h3>
        T<sub>общ.</sub> = {{ result.minPressure }} ∙ {{ cylinderVolume }} ÷ 45
        = {{ result.totalWorkingTime }} мин
      </h3>

      <p><b>6. Ожидаемое время возвращения звена</b></p>
      <h3>T<sub>возвр.</sub> = T<sub>включ</sub> + T<sub>общ.</sub></h3>
      <h3>
        T<sub>возвр.</sub> = {{ timeOnInclusion }} + {{ result.totalWorkingTime }}
        = {{ result.timeToReturn }}
        <span v-if="result.returnCrossesMidnight">(следующие сутки)</span>
      </h3>
    </div>

    <p v-else class="hint">
      Введите время включения, три давления и объём баллона — расчёт появится
      здесь.
    </p>
  </section>
</template>

<style scoped>
.calculator-form {
  max-width: 720px;
  margin: 0 auto;
  text-align: left;
}

.time-row,
.volume-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.time-input {
  width: 120px;
}

fieldset {
  margin: 16px 0;
  padding: 12px 16px 16px;
  border: 1px solid #a9c4df;
  border-radius: 10px;
}

legend {
  padding: 0 6px;
  text-align: left;
}

.pressure-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.pressure-grid label {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

input {
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid #7f9cba;
  border-radius: 8px;
  font: inherit;
  color: inherit;
  background: #fff;
}

.results {
  margin-top: 24px;
  text-align: left;
}

.results p {
  text-align: left;
  line-height: 1.5;
}

.results h3 {
  line-height: 1.5;
}

.hint {
  margin-top: 24px;
  padding: 12px 16px;
  border-radius: 10px;
  background: #eaf3fc;
  text-align: left;
}

.btn.small {
  padding: 0.35rem 0.9rem;
  font-size: 12px;
}
</style>
