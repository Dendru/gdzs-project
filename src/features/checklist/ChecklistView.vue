<script setup lang="ts">
import { checklist } from './checklist.data'
</script>

<template>
  <section>
    <h2>Проверка №1</h2>
    <ol>
      <template v-for="(item, index) in checklist" :key="index">
        <li v-if="typeof item === 'string'">
          <p>{{ item }}</p>
        </li>
        <li v-else>
          <p>{{ item.title }}</p>
          <ul v-if="item.subList.length" class="custom-list">
            <li v-for="(sub, subIndex) in item.subList" :key="subIndex">
              <p>{{ sub }}</p>
            </li>
          </ul>
        </li>
      </template>
    </ol>
  </section>
</template>

<style scoped>
ol {
  margin-left: -20px;
}

li {
  text-align: left;
}

.custom-list {
  list-style-type: disc;
  padding-left: 10px;
}
</style>
