import { createRouter, createWebHistory } from 'vue-router'
import AIChat from '@/pages/AIChat.vue'
import Photos from '@/pages/Photos.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/aichat',
    },
    {
      path: '/aichat',
      component: AIChat,
    },
    {
      path: '/photos',
      component: Photos,
    },
  ],
})

export default router
