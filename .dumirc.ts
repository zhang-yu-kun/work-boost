import { defineConfig } from 'dumi';
import path from 'path';

export default defineConfig({
  outputPath: 'docs-dist',
  alias: {
    'work-boost': path.resolve(__dirname, 'src'),
  },
  themeConfig: {
    logo: false,
    name: 'work-boost',
    nav: [
      { title: '指南', link: '/guide' },
      { title: '关于', link: '/about' },
    ],
    footer: '© 2026 work-boost',
    // 启用暗色模式切换
    prefersColor: {
      default: 'light',
      switch: true,
    },
    // 社交链接
    socialLinks: {
      github: 'https://github.com/your-username/work-boost',
    },
    // 搜索功能
    search: true,
    // 最后更新时间
    lastUpdated: true,
    // 编辑链接
    editLink: 'https://github.com/your-username/work-boost/edit/master/docs/',
  },
  // 启用哈希路由
  hash: true,
  // 启用自动标题锚点
  autoAlias: false,
});
