import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import MillasView from '../views/MillasView.vue'


const routes = [
  {
    path: '/lol',
    name: 'home',
    component: HomeView
  },
   {
    path: '/',
    name: 'LoginView',
    component: LoginView
  },
   {
    path: '/millas/:id',
    name: 'MillasView',
    component: MillasView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
