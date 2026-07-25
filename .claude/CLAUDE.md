# Work-Boost 组件库

## 项目概述

这是一个基于 **Dumi + Ant Design 6** 的 React 组件库项目。

## 技术栈

- **框架**: React 18 + TypeScript
- **UI 库**: Ant Design 6
- **文档工具**: Dumi
- **构建工具**: Father
- **代码规范**: ESLint + Prettier + Stylelint
- **测试**: Jest + @testing-library/react

## 项目结构

```
src/
├── index.ts              # 入口文件
├── PubForm/              # 表单组件
├── PubLayout/            # 布局组件
├── PubLoginForm/         # 登录表单组件
├── PubSearch/            # 搜索组件
├── PubStepForm/          # 步骤表单组件
├── PubTable/             # 表格组件
└── PubTitle/             # 标题组件
```

## 开发规范

### 代码风格

- 使用 TypeScript 严格模式
- 组件使用函数式组件 + Hooks
- 样式使用 Less 模块（.module.less）
- 遵循 Ant Design 6 的设计规范

### 组件开发

每个组件应包含：
- `index.tsx` - 组件主文件
- `index.md` - 组件文档（Dumi 格式）
- `index.module.less` - 组件样式（如需要）
- `__tests__/` - 测试文件目录

### 命名规范

- 组件文件夹：PascalCase（如 PubForm）
- 组件文件：index.tsx
- 样式文件：index.module.less
- 文档文件：index.md
- 测试文件：组件名.test.tsx

### 文档编写

使用 Dumi 的 Markdown 格式编写文档，支持：
- 组件描述
- 代码示例
- API 文档
- 属性说明

## 构建和发布

### 开发命令

```bash
# 启动文档开发服务器
npm run dev

# 构建组件库
npm run build

# 构建文档
npm run docs:build

# 运行测试
npm run test

# 代码检查
npm run lint
```

### 发布流程

1. 运行 `npm run lint` 确保代码规范
2. 运行 `npm run test` 确保测试通过
3. 运行 `npm run build` 构建组件库
4. 更新 package.json 版本号
5. 运行 `npm publish` 发布

## 注意事项

- 组件应支持 Tree Shaking
- 确保 TypeScript 类型定义完整
- 文档应包含完整的 API 说明
- 测试覆盖率应达到 80% 以上

## 相关文档

- [Dumi 官方文档](https://d.umijs.org/)
- [Father 官方文档](https://fatherjs.umijs.org/)
- [Ant Design 6 文档](https://ant.design/)
