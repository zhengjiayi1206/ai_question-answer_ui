import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    VueSetupExtend()
  ],
    // 添加 server 配置，允许局域网访问
  server: {
    host: '0.0.0.0', // 关键：监听所有网络接口（包括局域网）
    port: 80,      // 可选：固定端口（默认 5173，可自定义）
    open: false      // 可选：是否自动打开浏览器（局域网访问时建议设为 false）
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
