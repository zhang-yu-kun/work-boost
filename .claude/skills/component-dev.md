# 组件开发技能

## 技能描述

帮助开发和维护 Work-Boost 组件库中的组件，遵循 Dumi + Ant Design 6 的最佳实践。集成 antd MCP 工具，提供实时组件信息和设计令牌查询。

## 使用场景

当需要：
- 创建新组件
- 修改现有组件
- 编写组件文档
- 编写组件测试
- 优化组件性能
- 查询 antd 组件 API
- 获取设计令牌

## 🎯 组件库命名规范

### 命名前缀

| 前缀 | 类型 | 说明 | 示例 |
|------|------|------|------|
| `Wb` | 简单组件 | 简化 antd API，降低使用门槛 | `WbButton`、`WbInput` |
| `Bis` | 业务组件 | 封装业务逻辑，开箱即用 | `BisTable`、`BisForm` |

### 目录结构

```
src/
├── Wb/                    # 简单组件
│   ├── WbButton/
│   │   ├── index.tsx
│   │   ├── index.md
│   │   └── __tests__/
│   ├── WbInput/
│   └── ...
├── Bis/                   # 业务组件
│   ├── BisTable/
│   │   ├── index.tsx
│   │   ├── index.md
│   │   └── __tests__/
│   ├── BisForm/
│   └── ...
└── index.ts               # 统一导出
```

### 导出示例

```tsx
// src/index.ts
// 简单组件
export { default as WbButton } from './Wb/WbButton';
export type { WbButtonProps } from './Wb/WbButton';

export { default as WbInput } from './Wb/WbInput';
export type { WbInputProps } from './Wb/WbInput';

// 业务组件
export { default as BisTable } from './Bis/BisTable';
export type { BisTableProps } from './Bis/BisTable';

export { default as BisForm } from './Bis/BisForm';
export type { BisFormProps } from './Bis/BisForm';
```

---

## 🎯 组件设计规范

### ⚠️ 重要规则：antdProps 属性

**所有封装后的组件（Wb 和 Bis）都必须提供 `antdProps` 属性**，用于直接透传原生 antd 组件的属性。

**设计目的**：
- 保持与 antd 的完全兼容性
- 允许用户使用 antd 的高级功能
- 渐进增强：简单用法用简化 API，复杂用法用 antdProps

**示例**：
```tsx
// 简化 API
<WbButton primary large>提交</WbButton>

// 使用 antdProps 透传原生属性
<WbButton
  antdProps={{
    type: 'primary',
    size: 'large',
    loading: true,
    icon: <SearchOutlined />,
    ghost: true,
    // ... 其他 antd Button 属性
  }}
>
  高级用法
</WbButton>
```

---

### 1. 简单组件（Wb 前缀）

**目标**：简化 antd 组件的使用，降低学习成本

**设计原则**：
- **语义化命名**：使用 `primary` 而不是 `type="primary"`
- **合理默认值**：最常用的配置作为默认值
- **保持兼容**：通过 `antdProps` 支持 antd 的所有高级用法
- **渐进增强**：简单用法简单写，复杂用法用 antdProps

**示例 - WbButton**：
```tsx
// antd 原生用法
<Button type="primary" size="large" loading={false}>
  提交
</Button>

// Work-Boost 简化用法
<WbButton primary large>
  提交
</WbButton>

// Work-Boost 高级用法（使用 antdProps）
<WbButton
  primary
  antdProps={{
    loading: true,
    icon: <SearchOutlined />,
    onClick: handleClick,
  }}
>
  高级用法
</WbButton>
```

**简单组件列表**：
- `WbButton` - 按钮
- `WbInput` - 输入框
- `WbSelect` - 选择器
- `WbDatePicker` - 日期选择器
- `WbSwitch` - 开关
- ...

### 2. 业务组件（Bis 前缀）

**目标**：封装常见业务场景，开箱即用

**设计原则**：
- **配置驱动**：通过配置对象控制行为
- **开箱即用**：提供合理的默认配置
- **可扩展性**：支持自定义渲染和回调
- **类型安全**：完整的 TypeScript 类型定义

**示例 - BisTable**：
```tsx
// antd 原生用法需要大量配置
<Table
  dataSource={data}
  columns={columns}
  pagination={{
    current: 1,
    pageSize: 10,
    total: 100,
    showSizeChanger: true,
  }}
  onChange={handleChange}
  title={() => <div>查询列表</div>}
/>

// Work-Boost 业务组件用法
<BisTable
  data={data}
  columns={columns}
  pageOption={{ current: 1, pageSize: 10, total: 100 }}
  header={{ tableTitle: '查询列表' }}
  tableChange={handleChange}
/>
```

**业务组件列表**：
- `BisTable` - 带分页、标题、操作按钮的表格
- `BisForm` - 表单组件
- `BisLoginForm` - 登录/注册表单
- `BisSearch` - 搜索表单
- `BisStepForm` - 步骤表单
- `BisTitle` - 标题组件
- `BisLayout` - 布局组件
- ...

---

## antd MCP 工具集成

### 可用的 MCP 工具

| 工具 | 功能 | 使用场景 |
|------|------|---------|
| `antd_list` | 列出所有 antd 组件 | 了解可用组件 |
| `antd_info` | 获取组件 API 信息 | 开发时查询 props |
| `antd_doc` | 获取组件完整文档 | 编写文档参考 |
| `antd_demo` | 获取组件示例代码 | 学习组件用法 |
| `antd_token` | 查询设计令牌 | 主题定制 |
| `antd_design_md` | 获取设计语言文档 | 理解设计规范 |
| `antd_semantic` | 查询语义化结构 | 自定义样式 |
| `antd_changelog` | 查询版本更新日志 | 了解 API 变化 |

### 使用示例

```
使用 antd MCP 获取 Button 组件的 API 信息
```

```
获取 Table 组件的示例代码
```

```
查询 Input 组件的设计令牌
```

---

## 工作流程

### 1. 创建简单组件（Wb 前缀）

**步骤**：
1. 使用 antd MCP 查询原生组件 API
2. 设计简化后的 API
3. 封装常用配置，提供默认值
4. 编写组件和文档

**目录结构**：
```
src/Wb/WbButton/
├── index.tsx
├── index.md
└── __tests__/
    └── index.test.tsx
```

**示例 - WbButton**：
```tsx
import React from 'react';
import { Button as AntButton } from 'antd';
import type { ButtonProps as AntButtonProps } from 'antd';

export interface WbButtonProps extends Omit<AntButtonProps, 'type'> {
  /** 主要按钮 */
  primary?: boolean;
  /** 危险按钮 */
  danger?: boolean;
  /** 幽灵按钮 */
  ghost?: boolean;
  /** 大尺寸 */
  large?: boolean;
  /** 小尺寸 */
  small?: boolean;
}

const WbButton: React.FC<WbButtonProps> = ({
  primary,
  danger,
  ghost,
  large,
  small,
  ...props
}) => {
  const type = primary ? 'primary' : undefined;
  const size = large ? 'large' : small ? 'small' : undefined;

  return (
    <AntButton
      type={type}
      danger={danger}
      ghost={ghost}
      size={size}
      {...props}
    />
  );
};

WbButton.displayName = 'WbButton';

export default WbButton;
```

### 2. 创建业务组件（Bis 前缀）

**步骤**：
1. 分析业务场景，提取共性需求
2. 设计组件 API（配置驱动）
3. 封装业务逻辑
4. 提供扩展点
5. 编写完整文档和示例

**目录结构**：
```
src/Bis/BisTable/
├── index.tsx
├── index.md
├── index.module.less  # 如需要样式
└── __tests__/
    └── index.test.tsx
```

**示例 - BisTable**：
```tsx
import React from 'react';
import { Table, Button } from 'antd';
import type { TableProps } from 'antd';

export interface BisTableProps<T> extends Omit<TableProps<T>, 'title'> {
  /** 表格数据 */
  data: T[];
  /** 表格列配置 */
  columns: TableProps<T>['columns'];
  /** 分页配置，false 则不显示分页 */
  pageOption?: {
    current: number;
    pageSize: number;
    total: number;
  } | false;
  /** 表头配置 */
  header?: {
    isShow?: boolean;
    tableTitle?: string;
    HeaderRender?: Array<{
      text: string;
      type?: 'primary' | 'default' | 'dashed' | 'text' | 'link';
      onClick?: () => void;
    }>;
  };
  /** 表格变化回调 */
  tableChange?: TableProps<T>['onChange'];
}

const BisTable = <T extends object>({
  data,
  columns,
  pageOption,
  header,
  tableChange,
  ...props
}: BisTableProps<T>) => {
  const { isShow = true, tableTitle = '查询列表', HeaderRender } = header || {};

  return (
    <div className="bis-table">
      {isShow && (
        <div className="bis-table-header">
          <h3>{tableTitle}</h3>
          <div className="bis-table-actions">
            {HeaderRender?.map((item, index) => (
              <Button key={index} type={item.type} onClick={item.onClick}>
                {item.text}
              </Button>
            ))}
          </div>
        </div>
      )}
      <Table
        dataSource={data}
        columns={columns}
        pagination={pageOption ? { ...pageOption, showSizeChanger: true } : false}
        onChange={tableChange}
        {...props}
      />
    </div>
  );
};

BisTable.displayName = 'BisTable';

export default BisTable;
```

### 3. 编写测试

使用 @testing-library/react 进行测试：

```tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import WbButton from '..';

describe('WbButton', () => {
  it('renders correctly', () => {
    render(<WbButton>Test</WbButton>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('renders with primary prop', () => {
    render(<WbButton primary>Primary</WbButton>);
    expect(screen.getByRole('button')).toHaveClass('ant-btn-primary');
  });
});
```

### 4. 样式编写（使用设计令牌）

使用 Less 模块化样式，并集成 antd 设计令牌：

```less
// index.module.less
@import '~antd/es/style/themes/default.less';

.container {
  // 使用 antd 设计令牌
  color: @text-color;
  font-size: @font-size-base;
  background: @component-background;
  
  // 自定义样式
  padding: 16px;
  border-radius: @border-radius-base;
}
```

---

## 最佳实践

### 1. 简单组件（Wb）设计原则

- **语义化命名**：使用 `primary` 而不是 `type="primary"`
- **合理默认值**：最常用的配置作为默认值
- **保持兼容**：支持 antd 的所有高级用法
- **渐进增强**：简单用法简单写，复杂用法也能支持

### 2. 业务组件（Bis）设计原则

- **配置驱动**：通过配置对象控制行为
- **开箱即用**：提供合理的默认配置
- **可扩展性**：支持自定义渲染和回调
- **类型安全**：完整的 TypeScript 类型定义

### 3. 使用 antd MCP 工具获取最新信息

- **开发前**：使用 `antd_info` 查询组件 API
- **开发中**：使用 `antd_demo` 参考示例代码
- **开发后**：使用 `antd_token` 优化设计令牌

### 4. TypeScript 类型

- 为所有 props 定义完整的类型接口
- 使用 antd 提供的类型定义
- 避免使用 `any` 类型

### 5. 设计令牌集成

- 使用 antd 设计令牌保持一致性
- 支持主题定制
- 遵循 Ant Design 6 设计规范

### 6. 性能优化

- 使用 `React.memo` 避免不必要的重渲染
- 使用 `useMemo` 和 `useCallback` 优化性能
- 支持 Tree Shaking

### 7. 无障碍支持

- 添加适当的 ARIA 属性
- 支持键盘导航
- 提供清晰的焦点状态

---

## 常用命令

```bash
# 启动文档开发
npm run dev

# 运行测试
npm run test

# 代码检查
npm run lint

# 构建组件库
npm run build

# 使用 antd CLI 查询组件
antd info Button
antd demo Button
antd token Button
```

---

## 注意事项

- 遵循 Ant Design 6 的设计规范
- 组件应支持 Tree Shaking
- 确保 TypeScript 类型定义完整
- 文档应包含完整的 API 说明
- 使用 antd MCP 工具获取最新信息
- 集成设计令牌保持一致性
- 简单组件（Wb）简化 API，业务组件（Bis）封装逻辑
