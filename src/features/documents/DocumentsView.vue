<script setup lang="ts">
import { documents } from './documents.data'
</script>

<template>
  <section>
    <h2>Документы</h2>
    <div
      v-for="decree in documents"
      :key="decree.numAndDate"
      class="divblock"
    >
      <h4>{{ decree.numAndDate }}</h4>
      <p>
        <strong>{{ decree.name }}</strong> {{ decree.body }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.divblock {
  margin-top: 40px;
}

p {
  text-align: left;
  line-height: 1.5em;
}
</style>
