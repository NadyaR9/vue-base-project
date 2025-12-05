<script setup>
import { onMounted } from 'vue'
import { useHousesStore } from '@/stores/houses'

const housesStore = useHousesStore()

onMounted(() => {
  housesStore.fetchHouses()
})
</script>

<template>
  <div>
    <h2>Houses</h2>

    <p v-if="housesStore.isLoading">Loading...</p>

    <p v-if="housesStore.error" style="color: red">Error: {{ housesStore.error }}</p>

    <ul v-if="!housesStore.isLoading && !housesStore.error">
      <li v-for="house in housesStore.houses" :key="house.id">
        <router-link :to="`/house/${house.id}`">
          {{ house.name }}
        </router-link>
      </li>
    </ul>
  </div>
</template>
