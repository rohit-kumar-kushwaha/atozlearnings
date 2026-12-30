import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base, so the built site works on any host or sub-folder.
// export default defineConfig({ base: './', plugins: [react()] })
export default defineConfig({ plugins: [react()], base: '/atozlearnings/', })