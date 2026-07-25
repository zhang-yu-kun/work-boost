# 测试编写技能

## 技能描述

帮助编写和维护 Work-Boost 组件库的测试，使用 Jest + @testing-library/react。集成 antd MCP 工具，提供组件 API 和示例查询。

## 使用场景

当需要：
- 编写单元测试
- 编写集成测试
- 优化测试覆盖率
- 调试测试问题
- 查询组件 API 用于测试
- 获取组件示例用于测试用例

## antd MCP 工具集成

### 可用的 MCP 工具

| 工具 | 功能 | 使用场景 |
|------|------|---------|
| `antd_info` | 获取组件 API 信息 | 编写测试用例 |
| `antd_demo` | 获取组件示例代码 | 创建测试场景 |
| `antd_list` | 列出所有组件 | 了解可用组件 |
| `antd_token` | 查询设计令牌 | 测试主题定制 |

### 使用示例

#### 1. 查询组件 API 用于测试
```
使用 antd MCP 获取 Button 组件的 API 信息
```

#### 2. 获取组件示例用于测试
```
获取 Table 组件的示例代码
```

#### 3. 查询设计令牌用于测试
```
查询 Input 组件的设计令牌
```

## 测试结构

### 测试文件位置

```
src/ComponentName/
├── __tests__/
│   ├── index.test.tsx      # 主测试文件
│   ├── utils.test.ts       # 工具函数测试（如需要）
│   └── fixtures/           # 测试数据（如需要）
```

### 测试文件命名

- 测试文件以 `.test.tsx` 或 `.test.ts` 结尾
- 测试文件名应与被测文件对应

## 测试模板

### 组件测试模板

```tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ComponentName from '..';

describe('ComponentName', () => {
  // 基本渲染测试
  it('renders correctly', () => {
    render(<ComponentName />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  // 属性测试
  it('applies custom className', () => {
    render(<ComponentName className="custom-class" />);
    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });

  // 事件测试
  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<ComponentName onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // 状态测试
  it('renders with different sizes', () => {
    const { rerender } = render(<ComponentName size="small" />);
    expect(screen.getByRole('button')).toHaveClass('size-small');

    rerender(<ComponentName size="large" />);
    expect(screen.getByRole('button')).toHaveClass('size-large');
  });
});
```

## 使用 antd MCP 工具编写测试

### 1. 查询组件 API 用于测试

```
使用 antd_info 获取 Button 组件的 API 信息
```

然后根据 API 信息编写测试：

```tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Button } from 'antd';

describe('Button', () => {
  it('renders with different types', () => {
    render(<Button type="primary">Primary</Button>);
    expect(screen.getByRole('button')).toHaveClass('ant-btn-primary');
  });

  it('renders with different sizes', () => {
    render(<Button size="large">Large</Button>);
    expect(screen.getByRole('button')).toHaveClass('ant-btn-lg');
  });
});
```

### 2. 获取组件示例用于测试

```
使用 antd_demo 获取 Table 组件的示例代码
```

然后根据示例编写测试：

```tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Table } from 'antd';

describe('Table', () => {
  it('renders with basic data', () => {
    const dataSource = [
      { key: '1', name: 'John', age: 32 },
      { key: '2', name: 'Jane', age: 28 },
    ];
    
    const columns = [
      { title: 'Name', dataIndex: 'name', key: 'name' },
      { title: 'Age', dataIndex: 'age', key: 'age' },
    ];

    render(<Table dataSource={dataSource} columns={columns} />);
    
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
  });
});
```

### 3. 查询设计令牌用于测试

```
使用 antd_token 获取 Input 组件的设计令牌
```

然后编写主题定制测试：

```tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { ConfigProvider, Input } from 'antd';

describe('Input with custom theme', () => {
  it('applies custom theme tokens', () => {
    render(
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#00b96b',
          },
        }}
      >
        <Input placeholder="Custom theme" />
      </ConfigProvider>
    );

    const input = screen.getByPlaceholderText('Custom theme');
    expect(input).toBeInTheDocument();
  });
});
```

## 测试最佳实践

### 1. 测试行为而非实现

```tsx
// ✅ 好的做法：测试行为
it('shows error message when form is invalid', () => {
  render(<LoginForm />);
  fireEvent.click(screen.getByText('Submit'));
  expect(screen.getByText('请输入用户名')).toBeInTheDocument();
});

// ❌ 不好的做法：测试实现细节
it('sets error state to true', () => {
  const { container } = render(<LoginForm />);
  // 不要测试内部状态
});
```

### 2. 使用 data-testid

```tsx
// 组件中
<div data-testid="custom-component">...</div>

// 测试中
it('renders custom component', () => {
  render(<ComponentName />);
  expect(screen.getByTestId('custom-component')).toBeInTheDocument();
});
```

### 3. 测试异步操作

```tsx
it('loads data asynchronously', async () => {
  render(<AsyncComponent />);
  
  // 等待加载完成
  await screen.findByText('数据已加载');
  
  expect(screen.getByText('数据已加载')).toBeInTheDocument();
});
```

### 4. 测试用户交互

```tsx
it('handles user input', () => {
  render(<InputComponent />);
  
  const input = screen.getByRole('textbox');
  fireEvent.change(input, { target: { value: 'test' } });
  
  expect(input).toHaveValue('test');
});
```

## 测试覆盖率

### 查看覆盖率

```bash
# 运行测试并生成覆盖率报告
npm run test -- --coverage

# 查看详细覆盖率报告
open coverage/lcov-report/index.html
```

### 覆盖率目标

- **语句覆盖率**: >= 80%
- **分支覆盖率**: >= 70%
- **函数覆盖率**: >= 80%
- **行覆盖率**: >= 80%

## Mock 技巧

### Mock 外部依赖

```tsx
// Mock 外部模块
jest.mock('external-module', () => ({
  someFunction: jest.fn(),
}));

// Mock CSS 模块
jest.mock('./index.module.less', () => ({
  container: 'container',
}));
```

### Mock API 调用

```tsx
// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ data: 'test' }),
  })
);

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;
```

## 常用命令

```bash
# 运行所有测试
npm run test

# 运行特定测试文件
npm run test -- ComponentName.test.tsx

# 运行测试并监听变化
npm run test -- --watch

# 运行测试并生成覆盖率
npm run test -- --coverage

# 运行测试并显示详细输出
npm run test -- --verbose

# 使用 antd CLI 查询组件
antd info Button
antd demo Button
antd token Button
```

## 调试测试

### 使用 console.log

```tsx
it('debug test', () => {
  const { container } = render(<ComponentName />);
  console.log(container.innerHTML);
});
```

### 使用 debug 方法

```tsx
it('debug test', () => {
  const { debug } = render(<ComponentName />);
  debug(); // 打印当前 DOM
});
```

### 使用 screen.debug

```tsx
it('debug test', () => {
  render(<ComponentName />);
  screen.debug(); // 打印整个文档
});
```

## 注意事项

- 测试应独立且可重复
- 避免测试实现细节
- 使用 describe 分组相关测试
- 为每个测试用例编写清晰的描述
- 定期运行测试确保代码质量
- 使用 antd MCP 工具获取最新组件信息
- 根据组件 API 编写全面的测试用例
