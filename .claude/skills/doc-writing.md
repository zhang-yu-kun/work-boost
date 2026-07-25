# 文档编写技能

## 技能描述

帮助编写和维护 Work-Boost 组件库的文档，使用 Dumi 的 Markdown 格式。集成 antd MCP 工具，提供实时组件文档和示例查询。

## 使用场景

当需要：
- 编写组件文档
- 更新 API 文档
- 创建使用示例
- 编写指南文档
- 查询 antd 组件文档
- 获取组件示例代码

## antd MCP 工具集成

### 可用的 MCP 工具

| 工具 | 功能 | 使用场景 |
|------|------|---------|
| `antd_doc` | 获取组件完整文档 | 编写文档参考 |
| `antd_demo` | 获取组件示例代码 | 创建使用示例 |
| `antd_info` | 获取组件 API 信息 | 编写 API 文档 |
| `antd_token` | 查询设计令牌 | 文档中说明主题定制 |
| `antd_design_md` | 获取设计语言文档 | 理解设计规范 |

### 使用示例

#### 1. 获取组件文档
```
使用 antd MCP 获取 Button 组件的完整文档
```

#### 2. 获取组件示例
```
获取 Table 组件的示例代码
```

#### 3. 查询组件 API
```
查询 Input 组件的 API 信息
```

## 文档结构

### 组件文档结构

每个组件的文档应包含：

1. **组件描述**：简要介绍组件的功能和使用场景
2. **基本用法**：最简单的使用示例
3. **API 文档**：完整的属性说明
4. **代码示例**：各种使用场景的示例
5. **设计令牌**：可定制的设计令牌
6. **注意事项**：使用时需要注意的问题

### 文档模板

```markdown
# ComponentName 组件名称

组件简介，描述组件的功能和适用场景。

## 基本用法

最简单的使用方式。

\`\`\`tsx
import { ComponentName } from 'work-boost';

export default () => <ComponentName />;
\`\`\`

## 不同尺寸

展示组件的不同尺寸。

\`\`\`tsx
import { ComponentName } from 'work-boost';

export default () => (
  <>
    <ComponentName size="small" />
    <ComponentName size="middle" />
    <ComponentName size="large" />
  </>
);
\`\`\`

## 自定义样式

如何自定义组件样式。

\`\`\`tsx
import { ComponentName } from 'work-boost';

export default () => (
  <ComponentName style={{ color: 'red' }} />
);
\`\`\`

## API

### ComponentName

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| size | 组件尺寸 | 'small' \| 'middle' \| 'large' | 'middle' |
| style | 自定义样式 | React.CSSProperties | - |
| className | 自定义类名 | string | - |

## 设计令牌

组件支持以下设计令牌：

| 令牌 | 说明 | 默认值 |
|------|------|--------|
| @primary-color | 主题色 | #1890ff |
| @font-size-base | 基础字号 | 14px |
| @border-radius-base | 基础圆角 | 4px |

## FAQ

### 常见问题解答

**问题：如何自定义组件样式？**

回答：可以通过 style 属性或 className 属性自定义样式。
```

## 代码示例规范

### 示例文件结构

```tsx
// examples/BasicExample.tsx
import React from 'react';
import { ComponentName } from 'work-boost';

const BasicExample: React.FC = () => {
  return <ComponentName />;
};

export default BasicExample;
```

### 在文档中引用示例

```markdown
## 基本用法

<code src="./examples/BasicExample.tsx" />
```

## API 文档规范

### 属性表格格式

| 属性 | 说明 | 类型 | 默认值 | 必填 |
|------|------|------|--------|------|
| propName | 属性说明 | type | default | 是/否 |

### 类型定义

对于复杂类型，使用代码块说明：

```markdown
## 类型定义

\`\`\`typescript
interface ComponentNameProps {
  size?: 'small' | 'middle' | 'large';
  style?: React.CSSProperties;
  className?: string;
}
\`\`\`
```

## 使用 antd MCP 工具编写文档

### 1. 获取组件文档参考

```
使用 antd_doc 获取 Button 组件的完整文档
```

### 2. 获取组件示例代码

```
使用 antd_demo 获取 Table 组件的示例代码
```

### 3. 查询组件 API

```
使用 antd_info 获取 Input 组件的 API 信息
```

### 4. 获取设计令牌

```
使用 antd_token 获取 Form 组件的设计令牌
```

## 最佳实践

1. **使用 antd MCP 工具**：获取最新的组件文档和示例
2. **简洁明了**：文档应简洁易懂，避免冗余
3. **示例完整**：每个功能都应有完整的代码示例
4. **类型准确**：API 文档中的类型应与代码一致
5. **更新及时**：代码变更时同步更新文档
6. **中英文混排**：中文和英文之间加空格
7. **设计令牌**：文档中说明可定制的设计令牌

## 常用命令

```bash
# 启动文档开发
npm run dev

# 构建文档
npm run docs:build

# 预览文档
npm run docs:preview

# 使用 antd CLI 查询文档
antd doc Button
antd demo Button
antd token Button
```

## 注意事项

- 使用 Dumi 的 Markdown 语法
- 代码示例应可直接运行
- API 文档应完整准确
- 文档应包含常见问题解答
- 使用 antd MCP 工具获取最新信息
- 文档中说明设计令牌的使用
