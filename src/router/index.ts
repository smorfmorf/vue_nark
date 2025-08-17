import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import Layout from '@/layout/Layout.vue'
// Ленивая загрузка компонентов
const Favorite = () => import('@/pages/Favorite.vue')
const Admin = () => import('@/pages/Admin.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Layout',
      component: Layout,
      children: [
        {
          path: '/',
          name: 'Home',
          component: Home,
        },
        {
          path: '/favorite',
          name: 'Favorite',
          component: Favorite,
        },
        {
          async beforeEnter(to, from, next) {
            if (true) {
              console.log('Тут будет гвард')
              next() // Переход к следующему маршруту next('/to')
            }
          },
          path: '/admin',
          name: 'Admin',
          component: Admin,
        },
      ],
    },
  ],
})

export default router
