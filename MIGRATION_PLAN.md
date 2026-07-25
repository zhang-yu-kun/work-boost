# Work-Boost 迁移计划

## 迁移目标

将以下两个项目的代码迁移到当前项目 (D:\demos\project\new\work-boost):

1. **work-boost** (D:\demos\project\work-boost) - 组件库源代码
2. **work-boost-lib** (D:\demos\project\work-boost-lib) - 文档站点

## 迁移内容

### 1. 组件代码迁移

从 work-boost 迁移以下组件：

| 组件名称 | 源路径 | 目标路径 | 说明 |
|---------|--------|----------|------|
| PubForm | src/lib/PubForm/ | src/Pub/ | 表单组件 |
| PubSearch | src/lib/PubSearch/ | src/Pub/ | 搜索组件 |
| PubTable | src/lib/PubTable/ | src/Pub/ | 表格组件 |
| PubTitle | src/lib/PubTitle/ | src/Pub/ | 标题组件 |
| PubStepForm | src/lib/PubStepForm/ | src/Pub/ | 步骤表单组件 |
| PubLayout | src/lib/PubLayout/ | src/Pub/ | 布局组件 |
| PubLoginForm | src/lib/PubLoginForm/ | src/Pub/ | 登录表单组件 |

### 2. 公共代码迁移

| 文件/目录 | 源路径 | 目标路径 | 说明 |
|----------|--------|----------|------|
| types.ts | src/common/types.ts | src/common/ | 类型定义 |
| constant.ts | src/common/constant.ts | src/common/ | 常量定义 |
| utils.ts | src/common/utils.ts | src/common/ | 工具函数 |
| Provider.tsx | src/common/Provider.tsx | src/common/ | 主题提供者 |

### 3. 文档迁移

从 work-boost-lib 迁移以下文档：

| 文档文件 | 源路径 | 目标路径 | 说明 |
|---------|--------|----------|------|
| index.md | docs/index.md | docs/ | 文档首页 |
| guide/index.md | docs/guide/index.md | docs/guide/ | 指南首页 |
| guide/form.md | docs/guide/form.md | docs/guide/ | 表单文档 |
| guide/table.md | docs/guide/table.md | docs/guide/ | 表格文档 |
| guide/search.md | docs/guide/search.md | docs/guide/ | 搜索文档 |
| guide/title.md | docs/guide/title.md | docs/guide/ | 标题文档 |
| guide/stepForm.md | docs/guide/stepForm.md | docs/guide/ | 步骤表单文档 |
| guide/layout.md | docs/guide/layout.md | docs/guide/ | 布局文档 |
| guide/login.md | docs/guide/login.md | docs/guide/ | 登录文档 |
| about/index.md | docs/about/index.md | docs/about/ | 关于首页 |
| about/log.md | docs/about/log.md | docs/about/ | 更新日志 |

### 4. 测试文件迁移

从 work-boost 迁移以下测试文件：

| 测试文件 | 源路径 | 目标路径 | 说明 |
|---------|--------|----------|------|
| PubForm.test.tsx | src/__test__/ | src/Pub/PubForm/__tests__/ | 表单测试 |
| PubSearch.test.tsx | src/__test__/ | src/Pub/PubSearch/__tests__/ | 搜索测试 |
| PubTable.test.tsx | src/__test__/ | src/Pub/PubTable/__tests__/ | 表格测试 |
| PubTitle.test.tsx | src/__test__/ | src/Pub/PubTitle/__tests__/ | 标题测试 |
| PubStepForm.test.tsx | src/__test__/ | src/Pub/PubStepForm/__tests__/ | 步骤表单测试 |
| PubLoginForm.test.tsx | src/__test__/ | src/Pub/PubLoginForm/__tests__/ | 登录测试 |
| utils.test.ts | src/__test__/ | src/common/__tests__/ | 工具函数测试 |

### 5. 配置文件迁移

需要更新的配置文件：

| 配置文件 | 说明 | 操作 |
|---------|------|------|
| package.json | 更新依赖和脚本 | 更新 |
| tsconfig.json | 更新 TypeScript 配置 | 更新 |
| .fatherrc.ts | 更新构建配置 | 更新 |
| jest.config.js | 更新测试配置 | 更新 |
| .dumirc.ts | 添加文档配置 | 新增 |

## 迁移步骤

### 步骤 1: 准备工作
1. 创建目标目录结构
2. 备份当前项目

### 步骤 2: 迁移组件代码
1. 复制组件源代码到目标目录
2. 更新导入路径
3. 调整代码以适配 Ant Design 6

### 步骤 3: 迁移公共代码
1. 复制类型定义、常量、工具函数
2. 更新导入路径

### 步骤 4: 迁移文档
1. 复制文档文件
2. 更新文档中的导入路径
3. 调整文档格式

### 步骤 5: 迁移测试文件
1. 复制测试文件
2. 更新测试导入路径
3. 调整测试配置

### 步骤 6: 更新配置文件
1. 更新 package.json 依赖
2. 更新 tsconfig.json 配置
3. 更新 jest.config.js 配置
4. 添加 .dumirc.ts 配置

### 步骤 7: 测试验证
1. 运行测试确保测试通过
2. 运行构建确保构建成功
3. 运行文档开发服务器确保文档正常

## 目录结构

迁移完成后的目录结构：

```
src/
├── index.ts                    # 入口文件
├── setupTests.ts              # 测试配置
├── common/                    # 公共代码
│   ├── types.ts              # 类型定义
│   ├── constant.ts           # 常量定义
│   ├── utils.ts              # 工具函数
│   ├── Provider.tsx          # 主题提供者
│   └── __tests__/            # 测试文件
├── Wb/                        # 简单组件
│   ├── index.ts
│   └── WbButton/             # 按钮组件
│       ├── index.tsx
│       ├── index.md
│       ├── demo/
│       └── __tests__/
└── Pub/                       # 业务组件
    ├── index.ts
    ├── PubForm/              # 表单组件
    │   ├── index.tsx
    │   ├── index.md
    │   ├── demo/
    │   └── __tests__/
    ├── PubSearch/            # 搜索组件
    │   ├── index.tsx
    │   ├── index.md
    │   ├── demo/
    │   └── __tests__/
    ├── PubTable/             # 表格组件
    │   ├── index.tsx
    │   ├── index.md
    │   ├── demo/
    │   └── __tests__/
    ├── PubTitle/             # 标题组件
    │   ├── index.tsx
    │   ├── index.md
    │   ├── demo/
    │   └── __tests__/
    ├── PubStepForm/          # 步骤表单组件
    │   ├── index.tsx
    │   ├── index.md
    │   ├── demo/
    │   └── __tests__/
    ├── PubLayout/            # 布局组件
    │   ├── index.tsx
    │   ├── index.md
    │   ├── demo/
    │   └── __tests__/
    └── PubLoginForm/         # 登录表单组件
        ├── index.tsx
        ├── index.module.less
        ├── index.md
        ├── demo/
        └── __tests__/

docs/
├── index.md                  # 文档首页
├── guide/                   # 指南文档
│   ├── index.md
│   ├── form.md
│   ├── table.md
│   ├── search.md
│   ├── title.md
│   ├── stepForm.md
│   ├── layout.md
│   └── login.md
└── about/                   # 关于文档
    ├── index.md
    └── log.md
```

## 注意事项

1. **版本兼容性**
   - 当前项目使用 Ant Design 6，work-boost 使用 Ant Design 5
   - 需要检查并更新不兼容的 API

2. **导入路径更新**
   - 所有导入路径需要更新为新的目录结构
   - 使用相对路径或别名路径

3. **样式处理**
   - PubLoginForm 使用 Less 模块，需要确保样式正确加载
   - 其他组件使用内联样式，无需特殊处理

4. **测试配置**
   - 需要更新 jest.config.js 以支持新的目录结构
   - 确保测试覆盖率要求 >= 80%

5. **文档配置**
   - 需要添加 .dumirc.ts 配置文件
   - 确保文档正确显示

## 验证清单

- [ ] 所有组件代码迁移完成
- [ ] 所有文档迁移完成
- [ ] 所有测试文件迁移完成
- [ ] 配置文件更新完成
- [ ] 所有测试通过
- [ ] 构建成功
- [ ] 文档正常显示
- [ ] 组件功能正常

## 时间安排

预计迁移时间：2-3 小时

1. 准备工作：15 分钟
2. 组件代码迁移：45 分钟
3. 公共代码迁移：15 分钟
4. 文档迁移：30 分钟
5. 测试文件迁移：20 分钟
6. 配置文件更新：20 分钟
7. 测试验证：30 分钟

---

**计划制定时间**: 2026-07-15
**计划制定人**: Claude