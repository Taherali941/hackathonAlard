import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    proxy:{
      '/summary':'http://localhost:3000',
      '/addperson':'http://localhost:3000',
      '/addexpense':'http://localhost:3000',
    },
  }
})
