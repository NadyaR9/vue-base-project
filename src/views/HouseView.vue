<script setup>
import { onMounted } from 'vue'
import { useCurrentHouseStore } from '@/stores/currentHouse'
import { useRoute } from 'vue-router'

const houseStore = useCurrentHouseStore()

const route = useRoute()

const id = route.params.id

onMounted(() => {
  houseStore.fetchHouseById(id)
})
</script>

<template>
  <div>
    <p v-if="houseStore.isLoading">Loading...</p>

    <p v-if="houseStore.error" style="color: red">Error: {{ houseStore.error }}</p>

    <div v-if="!houseStore.isLoading && !houseStore.error && houseStore.currentHouse">
      <h2>{{ houseStore.currentHouse.name }}</h2>
      <p><strong>Founder:</strong> {{ houseStore.currentHouse.founder }}</p>
      <p><strong>Colors:</strong> {{ houseStore.currentHouse.houseColours }}</p>
      <p><strong>Animal:</strong> {{ houseStore.currentHouse.animal }}</p>
      <p><strong>Element:</strong> {{ houseStore.currentHouse.element }}</p>
      <p><strong>Ghost:</strong> {{ houseStore.currentHouse.ghost }}</p>
      <p><strong>CommonRoom:</strong> {{ houseStore.currentHouse.commonRoom }}</p>
    </div>
  </div>
</template>
