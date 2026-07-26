import { defineConfig } from 'father';

export default defineConfig({
  // more father config: https://fatherjs.umijs.org/config
  platform: 'browser',
  esm: {
    output: 'dist/esm',
    transformer: 'babel',
    ignores: ['**/__tests__/**', '**/demo/**', '**/setupTests.*'],
  },
  cjs: {
    output: 'dist/cjs',
    transformer: 'babel',
    ignores: ['**/__tests__/**', '**/demo/**', '**/setupTests.*'],
  },
  prebundle: {
    deps: {
      antd: '6.5.1',
    },
  },
});
