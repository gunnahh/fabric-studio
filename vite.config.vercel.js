import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  root: 'src/demo',  // กำหนด root ให้เป็นโฟลเดอร์ demo
  base: './',
  build: {
    outDir: '../../dist',  // ออกไปที่ root ของโปรเจกต์
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'src/demo/index.html')
      }
    }
  }
})