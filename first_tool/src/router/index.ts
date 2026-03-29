import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '../layout/MainLayout.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '',
          redirect: '/dashboard',
        },
        {
          path: 'dashboard',
          component: () => import('../views/dashboard/index.vue'),
        },
        {
          path: 'records',
          component: () => import('../views/records/index.vue'),
        },
        {
          path: 'timeline',
          component: () => import('../views/timeline/index.vue'),
        },
        {
          path: 'calendar',
          component: () => import('../views/calendar/index.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      component: () => import('../views/not-found/index.vue'),
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
