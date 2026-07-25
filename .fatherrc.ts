import { defineConfig } from 'father';

export default defineConfig({
  // more father config: https://fatherjs.umijs.org/config
  platform: 'browser',
  esm: {
    output: 'dist',
    transformer: 'babel',
  },
  cjs: {
    output: 'dist',
    transformer: 'babel',
  },
  prebundle: {
    deps: {
      antd: '6.5.1',
    },
  },
  // 配置额外的入口文件
  extraBabelPlugins: [],
});
