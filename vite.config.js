import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/master-zone/", // 👈 السطر ده هو السر، لازم يكون نفس اسم الـ Repository بتاعك على جيت هب
})