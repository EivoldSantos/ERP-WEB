import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Otimizações do React
      fastRefresh: true
    })
  ],
  server: {
    port: 3000,
    open: true,
    host: true,
    // Otimizações do servidor
    hmr: {
      overlay: false
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false, // Desabilitar sourcemaps em produção
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // Chunks otimizados por funcionalidade
          'react-vendor': ['react', 'react-dom'],
          'router-vendor': ['react-router-dom'],
          'firebase-vendor': ['firebase/auth', 'firebase/app'],
          'ui-vendor': ['lucide-react', 'react-hot-toast'],
          'forms-vendor': ['react-hook-form'],
          'charts-vendor': ['recharts']
        },
        // Otimização de nomes de arquivos
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    },
    // Otimizações de build
    target: 'esnext',
    cssCodeSplit: true,
    reportCompressedSize: false
  },
  css: {
    postcss: './postcss.config.js',
    devSourcemap: true
  },
  // Otimizações de dependências
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'firebase/auth',
      'firebase/app',
      'lucide-react',
      'react-hot-toast',
      'react-hook-form',
      'recharts'
    ],
    exclude: ['@vite/client', '@vite/env']
  },
  // Configurações de performance
  esbuild: {
    target: 'esnext',
    format: 'esm'
  }
})
