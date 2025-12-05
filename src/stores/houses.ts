import { defineStore } from 'pinia'
import { getHouses } from '@/services/api'
import type { House } from '@/types/House'

interface HouseState {
  houses: House[] | null
  isLoading: boolean
  error: string | null
}

export const useHousesStore = defineStore('houses', {
  state: (): HouseState => ({ houses: [], isLoading: false, error: null }),

  actions: {
    async fetchHouses() {
      try {
        this.isLoading = true
        const res = await getHouses()
        this.houses = res.data
        this.isLoading = false
      } catch (e: any) {
        this.isLoading = false
        this.error = e?.message
      }
    },
  },
})
