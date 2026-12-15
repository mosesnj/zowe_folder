import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/zowe_folder/', // Replace with your exact repository name
  plugins: [
    react(),
    tailwindcss(),
  ],
});