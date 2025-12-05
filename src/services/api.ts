import type { House } from '@/types/House'
import { api } from './axios'

export function getHouses(): Promise<{ data: House[] }> {
  return api.get(`/Houses`)
}

export function getHouseById(id: string): Promise<{ data: House }> {
  return api.get(`/Houses/${id}`)
}
