import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ShowDetailView from '@/views/ShowDetailView.vue'
import ShowActorsView from '@/views/ShowActorsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/show/:id',
      name: 'show-detail',
      component: ShowDetailView,
      props: true,
    },
    {
      path: '/show/:id/actors',
      name: 'show-actors',
      component: ShowActorsView,
      props: true,
    },
  ],
})

export default router
