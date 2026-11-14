// src/router/index.js
import MainLayout from '@/layouts/MainLayout.vue'
import Dashboard from '@/views/Dashboard.vue'
import LoginView from '@/views/LoginView.vue'
import SheepDetail from '@/views/SheepDetail.vue'

import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      component: LoginView,
    },
    // {
    //   path: '/reset-password',
    //   name: 'reset-password',
    //   component: ResetPassword,
    //   meta: {
    //     title: 'Reset Password - Sheep Breeding',
    //     requiresGuest: true,
    //   },
    // },
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '/',
          name: 'dashboard',
          component: Dashboard,
          meta: { title: 'Dashboard - Breeding Management by Nusaqu' },
        },
        {
          path: '/invest/:kode_investasi',
          name: 'invest-detail',
          component: () => import('@/views/InvestDetail.vue'),
          meta: { title: 'Detail Investasi - Informasi Kemitraan' },
        },
        {
          path: '/goats/:kode_product',
          name: 'sheep-detail',
          component: SheepDetail,
          meta: { title: 'Detail Domba - Informasi Hewan' },
        },
        {
          path: '/health/:kode_kesehatan',
          name: 'health-detail',
          component: () => import('@/views/HealthDetail.vue'),
          meta: { title: 'Detail Domba - Kesehatan Hewan' },
        },
        {
          path: '/breed/:kode_breeding',
          name: 'breed-detail',
          component: () => import('@/views/BreedDetail.vue'),
          meta: { title: 'Detail Domba - Informasi Breeding' },
        },
        {
          path: '/offspring/:kode_product',
          name: 'offspring-detail',
          component: () => import('@/views/OffSpringDetail.vue'),
          meta: { title: 'Detail Domba - Informasi Anakan' },
        },
      ],
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: () => import('@/views/ForgotPassword.vue'),
      meta: { title: 'Lupa Password - Dashboard Mitra' },
    },
    {
      path: '/reset-password',
      name: 'reset-password',
      component: () => import('@/views/ResetPassword.vue'),
      meta: { title: 'Reset Password - Dashboard Mitra' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

// Navigation guard untuk update page title
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'App Breeding Mitra'
  next()
})

export default router
