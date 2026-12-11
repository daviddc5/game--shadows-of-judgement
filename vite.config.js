import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  // Base public path: '/' when the server serves the game from the domain root;
  // relative for the itch.io build (`npm run build:itch`), which sits in a subfolder.
  base: mode === 'itch' ? './' : '/',

  // Build options
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Generate source maps for debugging in production
    sourcemap: false,
    // Rollup options
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          phaser: ['phaser'],
        },
      },
    },
  },
  
  // Server options for development
  server: {
    port: 5173,
    strictPort: false,
    host: true,
  },
  
  // Preview server options
  preview: {
    port: 4173,
  },
}));
