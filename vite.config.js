import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // define: {
  //   global: {},
  // },
  server: {
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // 백엔드 서버 주소
        changeOrigin: true,
      },
      // '/ws-chat': {
      //   target: 'http://localhost:8080',
      //   ws: true, // WebSocket 지원 필수
      //   changeOrigin: true,
      // },
    },
  },
})
