import path from 'path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { impstuffWorkspacePlugin } from './server/workspacePlugin';

export default defineConfig({
  plugins: [
    impstuffWorkspacePlugin(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo.png', 'wordmark.png'],
      manifest: {
        name: 'impstuff',
        short_name: 'impstuff',
        description: 'All-in-one task management, Pomodoro timer, Kanban boards, and notes.',
        theme_color: '#161615',
        background_color: '#f8f7f4',
        display: 'standalone',
        icons: [
          {
            src: '/logo.png',
            sizes: '1254x1254',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
