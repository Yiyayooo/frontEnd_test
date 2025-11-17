
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Tasks from '../pages/Tasks.vue'
import Weather from '../pages/Weather.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/tasks', name: 'Tasks', component: Tasks },
  { path: '/weather', name: 'Weather', component: Weather }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
