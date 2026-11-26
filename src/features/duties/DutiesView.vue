<script setup lang="ts">
import { duties } from './duties.data'
</script>

<template>
  <section>
    <h2>Обязанности</h2>
    <div v-for="duty in duties" :key="duty.name">
      <h3>{{ duty.name }}</h3>
      <ul>
        <li v-for="(item, index) in duty.body" :key="index">
          <p class="space">{{ item }}</p>
        </li>
      </ul>
    </div>
    <p class="thanks">
      Спасибо товарищу Борейко, что не забывает напоминать о том, что
      обязанности обновились
    </p>
  </section>
</template>

<style scoped>
h3 {
  padding-top: 1em;
}

ul {
  margin-left: -25px;
}

p {
  text-align: left;
  line-height: 1.5em;
}

.space {
  white-space: pre-line;
}

.thanks {
  font-size: 10px;
}
</style>
