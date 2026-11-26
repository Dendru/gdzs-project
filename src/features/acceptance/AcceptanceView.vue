<script setup lang="ts">
import { acceptance } from './acceptance.data'
</script>

<template>
  <section>
    <h2>Приём дежурства</h2>
    <div v-for="role in acceptance" :key="role.name">
      <h3>{{ role.name }}</h3>
      <p>{{ role.body }}</p>
    </div>
  </section>
</template>

<style scoped>
p {
  text-align: left;
  line-height: 1.5em;
}
</style>
