import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react({
        // Enable React Fast Refresh
        fastRefresh: true,
      }),
    ],

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@components': path.resolve(__dirname, './src/components'),
        '@pages': path.resolve(__dirname, './src/pages'),
        '@store': path.resolve(__dirname, './src/store'),
        '@hooks': path.resolve(__dirname, './src/hooks'),
        '@services': path.resolve(__dirname, './src/services'),
        '@utils': path.resolve(__dirname, './src/utils'),
      },
    },

    server: {
      port: 5173,
      strictPort: false,
      host: true,
      open: false,
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL || 'http://localhost:4000',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },

    build: {
      target: 'es2020',
      outDir: 'dist',
      sourcemap: mode === 'development',
      minify: mode === 'production' ? 'esbuild' : false,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks: {
            // Vendor chunk: React ecosystem
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            // Vendor chunk: Redux
            'vendor-redux': ['@reduxjs/toolkit', 'react-redux'],
            // Vendor chunk: Charts
            'vendor-charts': ['recharts'],
            // Vendor chunk: Utils
            'vendor-utils': ['axios', 'date-fns', 'clsx', 'tailwind-merge'],
          },
        },
      },
    },

    preview: {
      port: 4173,
      host: true,
    },

    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        '@reduxjs/toolkit',
        'react-redux',
        'recharts',
        'axios',
        'lucide-react',
        'date-fns',
      ],
    },

    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
      __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
    },
  };
});

// Updated: 2023-09-29

// Updated: 2023-12-18

// Updated: 2023-12-26

// Updated: 2024-04-29

// Updated: 2024-05-27

// Updated: 2024-07-07

// Updated: 2024-07-29

// Updated: 2024-09-17

// Updated: 2024-11-15

// Updated: 2024-12-03

// Updated: 2025-03-03

// Updated: 2025-07-15

// Updated: 2025-07-16

// Updated: 2025-08-08

// Updated: 2025-08-29

// Updated: 2025-10-15

// Updated: 2025-12-27

// Updated: 2026-01-01

// Updated: 2026-03-02

// Updated: 2026-03-12
