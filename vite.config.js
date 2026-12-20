import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  if (command === 'build' && !env.VITE_ADMIN_PATH) {
    throw new Error('VITE_ADMIN_PATH is not set. Add it in Netlify (Site configuration > Environment variables) or in .env.local. See ADMIN_SETUP.md.')
  }
  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
  }
})
