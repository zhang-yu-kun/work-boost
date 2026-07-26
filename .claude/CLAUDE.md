# Work-Boost 组件库

## 项目概述

基于 **Dumi + Ant Design 6** 的 React 组件库，需支持**双线独立部署**。

## 核心部署目标（关键约束）

本项目必须严格区分以下两种构建形态，且互不污染：

1. **文档站点（Docs）**：由 Dumi 驱动，构建为静态 HTML。
   - **托管平台**：Vercel。
   - **构建输出目录**：`docs-dist/`。
   - **构建命令**：`dumi build`（开启 SSG）。

2. **组件库（Library）**：由 Father 驱动，构建为 Npm 包。
   - **托管平台**：Npm Registry。
   - **构建输出目录**：`dist/`（或 `es/`、`lib/`）。
   - **构建命令**：`father build`。

## 构建模式切换机制

Claude 在生成配置或脚本时，请遵循以下约定：
- 通过环境变量 **`BUILD_MODE`** 来区分模式。
- 当 `BUILD_MODE=docs` 或未定义时，Dumi 配置走文档模式（`ssr: {}`）。
- 当 `BUILD_MODE=lib` 时，Dumi 配置走库模式（`resolve.mode: 'lib'`），此时 Dumi 只负责解析，实际编译由 Father 执行。

## 发包与部署的黑白名单规则

- **Npm 发包**：`package.json` 的 `files` 字段**只允许**包含构建产物目录（如 `dist`、`es`、`lib`、`types`）。必须**排除** `docs/`、`.dumirc.ts`、`src/` 等源码目录。
- **Vercel 部署**：根目录下的 `vercel.json` 必须指定 `outputDirectory` 为 `docs-dist`，且 `buildCommand` 强制指向 `npm run docs:build`。

## 开发规范

### 代码风格

- TypeScript 严格模式。
- 函数式组件 + Hooks。
- 样式使用 Less 模块（.module.less）。
- 遵循 Ant Design 6 设计规范。

### 组件目录结构

每个组件（如 `src/PubForm/`）必须包含：
- `index.tsx` - 组件源码
- `index.module.less` - 样式（可选）
- `__tests__/` - 单元测试

### 命名规范

- 组件文件夹：PascalCase（如 `PubForm`）。
- 文件统一使用 `index` 命名（`index.tsx`, `index.md`）。

## 常用脚本约定

在 `package.json` 中，Claude 需确保以下脚本存在且职责单一：

- `npm run dev` → 启动 Dumi 开发服务器。
- `npm run docs:build` → 构建文档到 `docs-dist/`（供 Vercel 使用）。
- `npm run build` → 执行 `father build`（供 Npm 发布使用）。
- `npm run docs:build` → 执行 `dumi build`（供 VERCEL 部署使用）。
- `npm run prepublishOnly` → 发布前自动执行 `npm run build`。

## 相关文档

- [Dumi](https://d.umijs.org/)
- [Father](https://fatherjs.umijs.org/)
- [Ant Design 6](https://ant.design/)