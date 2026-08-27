import { defineConfig } from 'vite';

export default defineConfig({
  // Base URL – change if deploying to a subfolder, e.g. '/pureessence/'
  base: '/',

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Modern target for better tree-shaking / smaller bundles
    target: 'es2020',
    // Inline assets smaller than 4 KB
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // Consistent chunk naming
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },

  server: {
    port: 5173,
    open: true,
  },

  preview: {
    port: 4173,
  },
});
