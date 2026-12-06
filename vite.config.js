import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/webprog-activity6-userdes-react/',
  plugins: [react(), tailwindcss()],
});
