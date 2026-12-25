import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

// `vite` serves the demo; `--mode lib` builds the package; vitest runs from this folder.
export default defineConfig(({ mode }) => ({
  plugins: [vue()],
  root: mode === 'lib' || mode === 'test' ? '.' : 'demo',
  build:
    mode === 'lib'
      ? {
          lib: { entry: 'src/index.ts', formats: ['es'] as const, fileName: 'index' },
          rolldownOptions: { external: ['vue', 'luno-editor'] },
        }
      : { outDir: '../dist-demo', emptyOutDir: true },
  // The sibling packages are linked from the parent folder.
  server: { port: 5175, fs: { allow: ['..'] } },
  test: { environment: 'jsdom' },
}));
