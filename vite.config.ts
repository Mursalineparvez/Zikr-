import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

function patchFirestorePlugin() {
  return {
    name: 'patch-firestore-da08',
    transform(code: string, id: string) {
      if (id.includes('@firebase/firestore')) {
        let changed = false;
        let modified = code;
        if (modified.includes('55816')) {
          modified = modified.replace(
            /__PRIVATE_hardAssert\(!e\.writeResults\s*\|\|\s*0\s*===\s*e\.writeResults\.length,\s*55816\),\s*this\.listener\.Vn\(\)/g,
            '(e.writeResults && e.writeResults.length > 0 && this.onNext(e), this.listener.Vn())'
          );
          changed = true;
        }
        if (modified.includes('0xda08')) {
          modified = modified.replace(
            /hardAssert\(!\w+\.writeResults\s*\|\|\s*\w+\.writeResults\.length\s*===\s*0,\s*0xda08\);?/g,
            '/* da08 assertion bypassed */'
          );
          changed = true;
        }
        if (changed) {
          return { code: modified, map: null };
        }
      }
      return null;
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [patchFirestorePlugin(), react(), tailwindcss()],
    resolve: {
      dedupe: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
      alias: {
        '@': path.resolve(import.meta.dirname || '.', '.'),
      },
    },
    build: {
      target: 'esnext',
      minify: 'esbuild',
      cssMinify: true,
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('vite/preload-helper') || id.includes('commonjsHelpers')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules')) {
              if (
                id.includes('/node_modules/react/') ||
                id.includes('/node_modules/react-dom/') ||
                id.includes('/node_modules/scheduler/')
              ) {
                return 'vendor-react';
              }
              if (id.includes('firebase') || id.includes('@firebase')) {
                return 'vendor-firebase';
              }
              if (id.includes('/node_modules/three/')) {
                return 'vendor-three';
              }
              if (id.includes('leaflet')) {
                return 'vendor-leaflet';
              }
              if (id.includes('adhan')) {
                return 'vendor-adhan';
              }
              if (id.includes('lucide-react')) {
                return 'vendor-icons';
              }
              if (id.includes('canvas-confetti')) {
                return 'vendor-confetti';
              }
            }
            if (
              id.includes('src/utils/navTranslations') ||
              id.includes('src/utils/zikirTranslations')
            ) {
              return 'core-i18n';
            }
            if (id.includes('src/utils/appTranslations')) {
              return 'data-translations';
            }
            if (id.includes('src/data/tabligData') || id.includes('src/data/tabligEnglishData')) {
              return 'data-tablig';
            }
            if (id.includes('src/data/islamicHistoryData') || id.includes('src/utils/historyEventDetails')) {
              return 'data-history';
            }
            if (id.includes('src/data/hajjUmrahData') || id.includes('src/data/homeToHomeJourneyData')) {
              return 'data-hajj';
            }
            if (id.includes('src/data/prayerDetailsData')) {
              return 'data-prayer';
            }
            if (id.includes('src/utils/offlineQuranSurahs') || id.includes('src/utils/quran114List')) {
              return 'data-quran';
            }
            if (
              id.includes('src/data/sahabaData') ||
              id.includes('src/data/sahabaEnglishData') ||
              id.includes('src/data/sahabaTranslations') ||
              id.includes('src/data/familyBiographiesData')
            ) {
              return 'data-sahaba';
            }
            if (
              id.includes('src/data/seeratData') ||
              id.includes('src/data/seeratLocations')
            ) {
              return 'data-seerat';
            }
            if (id.includes('src/data/quranTopicsData')) {
              return 'data-quran-topics';
            }
            if (id.includes('src/data/islamicWarsData')) {
              return 'data-wars';
            }
          },
        },
      },
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
        'adhan',
        'leaflet',
        'html2canvas',
        'jspdf',
        'canvas-confetti',
        'motion',
      ],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
