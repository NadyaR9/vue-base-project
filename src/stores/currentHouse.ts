import { defineStore } from 'pinia'
import { getHouseById } from '@/services/api'
import type { House } from '@/types/House'

interface CurrentHouseState {
  currentHouse: House | null
  isLoading: boolean
  error: string | null
}

export const useCurrentHouseStore = defineStore('currentHouse', {
  state: (): CurrentHouseState => ({ currentHouse: null, isLoading: false, error: null }),

  actions: {
    async fetchHouseById(id: string) {
      try {
        this.isLoading = true
        const res = await getHouseById(id)
        this.currentHouse = res.data
        this.isLoading = false
      } catch (e: any) {
        this.isLoading = false
        this.error = e?.message
      }
    },
  },
})
