
console.log('Vite config loaded. CWD:', process.cwd());
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5138,
  },
  resolve: {
    alias: {
      'isperience-ui-components': path.resolve(__dirname, '../node_modules/isperience-ui-components/dist'),
    },
  },
});
