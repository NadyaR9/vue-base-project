import { createRouter, createWebHistory } from 'vue-router'
import HousesView from '@/views/HousesView.vue'
import HouseView from '@/views/HouseView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Houses',
      component: HousesView,
    },
    {
      path: '/house/:id',
      name: 'House',
      component: HouseView,
    },
  ],
})

export default router
