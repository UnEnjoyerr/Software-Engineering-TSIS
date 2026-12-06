import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base path so the static build works on InfinityFree root or any subpath
export default defineConfig({
  plugins: [react()],
  base: './',
});
