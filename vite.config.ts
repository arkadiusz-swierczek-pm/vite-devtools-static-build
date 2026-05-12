import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { DevTools } from '@vitejs/devtools';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    DevTools({
      build: {
        withApp: true,
        outDir: 'custom-dir', 
      },
    }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
   build: {
    rolldownOptions: {
      devtools: {},
    },
  },
})
