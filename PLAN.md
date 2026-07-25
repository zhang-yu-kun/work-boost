# Work-Boost 改造规划

> 本文档为改造任务清单，后续据此输出设计文档。

---

## 一、清理 Wb 组件，统一为两种使用方式

### 目标

用户使用 work-boost 只有两种路径：
1. **直接使用 antd 原生组件** — `import { Button, Input } from 'work-boost/antd'`
2. **使用 Pub 业务组件** — `import { PubForm, PubTable } from 'work-boost'`

不再维护 Wb 系列封装组件。

### 待删除文件

| 路径 | 说明 |
|------|------|
| `src/Wb/` | 整个目录 |
| `src/Wb/index.ts` | Wb 入口文件 |
| `src/Wb/WbButton/` | WbButton 组件及所有 demo、测试、文档 |

### 待修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/index.ts` | 删除 `export * from './Wb'` |
| `package.json` | 确认 exports 中无需 Wb 相关条目 |

### 验收标准

- [x] `src/Wb/` 目录不存在
- [x] `npm run build` 构建成功
- [x] `npm run test` 测试通过（WbButton 相关测试一并删除）
- [x] 文档站点无 WbButton 相关页面

---

## 二、删除 Dumi 样式优化文档

### 目标

移除与组件库无关的 Dumi 样式指南文档。

### 待删除文件

| 路径 | 说明 |
|------|------|
| `docs/guide/dumi-style-guide.md` | Dumi 样式优化指南 |

### 验收标准

- [x] 文件已删除
- [x] 文档站点导航中无该页面入口
- [x] `npm run dev` 启动正常，无报错

---

## 三、为所有 Pub 组件添加 JSDoc

### 目标

每个 Pub 组件的 Props 接口和组件本身都有完整的 JSDoc 注释，IDE 中 hover 可见说明。

### 涉及组件

| 组件 | 文件 | 状态 |
|------|------|------|
| PubForm | `src/Pub/PubForm/index.tsx` | ✅ 已添加 |
| PubSearch | `src/Pub/PubSearch/index.tsx` | ✅ 已添加 |
| PubTable | `src/Pub/PubTable/index.tsx` | ✅ 已添加 |
| PubTitle | `src/Pub/PubTitle/index.tsx` | ✅ 已添加 |
| PubStepForm | `src/Pub/PubStepForm/index.tsx` | ✅ 已添加 |
| PubLayout | `src/Pub/PubLayout/index.tsx` | ✅ 已添加 |
| PubLoginForm | `src/Pub/PubLoginForm/index.tsx` | ✅ 已添加 |

### JSDoc 规范

```tsx
/**
 * PubForm - 通用业务表单组件
 *
 * 基于 antd Form 封装，支持多列布局和灵活配置。
 *
 * @example
 * ```tsx
 * <PubForm
 *   form={form}
 *   name="search"
 *   options={options}
 *   onFinish={handleSubmit}
 *   column={2}
 * />
 * ```
 */
```

Props 接口中每个字段：

```tsx
export interface PublicFormIF {
  /** antd Form 实例 */
  form: FormInstance;
  /** 表单名称，用于标识 */
  name: string;
  /** 表单项配置列表 */
  options: OptionItemIF[];
  /** 表单提交回调 */
  onFinish: (value: any) => void;
  /** ... */
}
```

### 验收标准

- [x] 每个 Pub 组件顶部有组件级 JSDoc（含 @example）
- [x] 每个 Props 接口字段有 `/** ... */` 注释
- [x] IDE 中 hover 组件名和属性名均显示说明文字

---

## 四、建立版本管理文档

### 目标

在 `docs/` 下建立 `version/` 目录，用于记录每个版本的变更内容。

### 目录结构

```
docs/
└── version/
    ├── index.md          # 版本总览页（导航入口）
    ├── changelog.md      # 完整变更日志
    └── migration.md      # 版本迁移指南（Breaking Changes）
```

### 文件内容规划

#### `docs/version/index.md`
- 版本列表导航
- 当前最新版本号
- 快速链接到 changelog 和 migration

#### `docs/version/changelog.md`
- 按版本号倒序排列
- 每个版本记录：新增、变更、废弃、移除、修复
- 遵循 [Keep a Changelog](https://keepachangelog.com/) 格式

#### `docs/version/migration.md`
- Breaking Changes 说明
- 升级步骤
- 代码变更示例（Before → After）

### 验收标准

- [x] `docs/version/` 目录及三个文件存在
- [x] 文档导航中出现「版本」入口
- [x] changelog 包含当前版本 1.0.0 的记录

---

## 执行顺序

1. **清理 Wb 组件** — 影响面最大，先做
2. **删除样式文档** — 简单操作，顺手处理
3. **添加 JSDoc** — 逐组件添加，不破坏功能
4. **建立版本文档** — 最后做，可把前面的变更记录进去

---

## 风险与注意

| 风险 | 应对 |
|------|------|
| 删除 WbButton 后其他地方引用 | 全局搜索确认无引用后再删 |
| JSDoc 与实际 Props 不一致 | 添加前先通读组件代码 |
| 文档构建报错 | 每步改动后跑一次 `npm run dev` 验证 |
