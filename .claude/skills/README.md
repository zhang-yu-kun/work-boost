# Claude Skills 技能库

本目录包含为 Work-Boost 组件库项目定制的 Claude 技能，集成 antd MCP 工具，提供全面的开发支持。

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
│   ├── WbInput/
│   └── ...
├── Bis/                   # 业务组件
│   ├── BisTable/
│   ├── BisForm/
│   └── ...
└── index.ts               # 统一导出
```

---

## 组件设计理念

### 简单组件（Wb 前缀）

**目标**：简化 antd 组件的使用，降低学习成本

**特点**：
- 语义化命名：使用 `primary` 而不是 `type="primary"`
- 合理默认值：最常用的配置作为默认值
- 保持兼容：支持 antd 的所有高级用法
- 渐进增强：简单用法简单写，复杂用法也能支持

**示例**：
```tsx
// antd 原生用法
<Button type="primary" size="large" loading={false}>
  提交
</Button>

// Work-Boost 简化用法
<WbButton primary large>
  提交
</WbButton>
```

### 业务组件（Bis 前缀）

**目标**：封装常见业务场景，开箱即用

**特点**：
- 配置驱动：通过配置对象控制行为
- 开箱即用：提供合理的默认配置
- 可扩展性：支持自定义渲染和回调
- 类型安全：完整的 TypeScript 类型定义

**示例**：
```tsx
// antd 原生用法需要大量配置
<Table
  dataSource={data}
  columns={columns}
  pagination={{ current: 1, pageSize: 10, total: 100 }}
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

---

## 可用技能

### 1. 组件开发技能 (`component-dev.md`)

帮助开发和维护组件库中的组件，遵循 Dumi + Ant Design 6 的最佳实践。

**核心功能：**
- 创建简单组件（Wb 前缀）
- 创建业务组件（Bis 前缀）
- 修改现有组件
- 优化组件性能

**集成 antd MCP 工具：**
- 查询组件 API
- 获取组件示例
- 查询设计令牌

### 2. 文档编写技能 (`doc-writing.md`)

帮助编写和维护组件库的文档，使用 Dumi 的 Markdown 格式。

**核心功能：**
- 编写组件文档
- 更新 API 文档
- 创建使用示例
- 编写指南文档

**集成 antd MCP 工具：**
- 获取组件文档参考
- 获取组件示例代码
- 查询组件 API

### 3. 测试编写技能 (`testing.md`)

帮助编写和维护组件库的测试，使用 Jest + @testing-library/react。

**核心功能：**
- 编写单元测试
- 编写集成测试
- 优化测试覆盖率
- 调试测试问题

**集成 antd MCP 工具：**
- 查询组件 API 用于测试
- 获取组件示例用于测试用例
- 查询设计令牌用于测试

### 4. antd MCP 工具技能 (`antd-mcp.md`)

帮助使用 antd MCP 工具查询 Ant Design 6 组件信息。

**核心功能：**
- 查询组件 API 信息
- 获取组件文档
- 查看组件示例代码
- 查询设计令牌
- 了解组件语义化结构
- 查询版本更新日志

---

## 技能组合使用

在实际开发中，通常需要组合使用多个技能：

### 1. 创建简单组件（Wb）

```
1. 使用 antd-mcp 技能查询原生组件 API
2. 使用 component-dev 技能设计简化 API
3. 使用 component-dev 技能实现组件
4. 使用 doc-writing 技能编写文档
5. 使用 testing 技能编写测试
```

### 2. 创建业务组件（Bis）

```
1. 分析业务场景，提取共性需求
2. 使用 antd-mcp 技能查询相关组件 API
3. 使用 component-dev 技能设计业务组件 API
4. 使用 component-dev 技能实现业务逻辑
5. 使用 doc-writing 技能编写文档和示例
6. 使用 testing 技能编写测试
```

### 3. 修改现有组件

```
1. 使用 antd-mcp 技能查询最新 API
2. 使用 component-dev 技能修改组件代码
3. 使用 doc-writing 技能更新文档
4. 使用 testing 技能更新测试
```

### 4. 代码审查

```
1. 使用 component-dev 技能检查代码规范
2. 使用 testing 技能检查测试覆盖率
3. 使用 antd-mcp 技能验证 API 使用
```

### 5. 版本升级

```
1. 使用 antd-mcp 技能查询版本变化
2. 使用 component-dev 技能更新组件
3. 使用 doc-writing 技能更新文档
4. 使用 testing 技能更新测试
```

---

## 如何使用技能

在 Claude Code 中，你可以通过以下方式使用技能：

### 1. 直接调用技能

在对话中提及技能名称，例如：
```
使用组件开发技能创建一个新组件
```

### 2. 使用斜杠命令

输入 `/skill-name` 调用特定技能，例如：
```
/component-dev
```

### 3. 描述需求

描述你的需求，Claude 会自动选择合适的技能，例如：
```
我需要创建一个带有搜索功能的表格组件
```

---

## antd MCP 工具集成

所有技能都集成了 antd MCP 工具，提供以下功能：

### 可用的 MCP 工具

| 工具 | 功能 |
|------|------|
| `antd_list` | 列出所有 antd 组件 |
| `antd_info` | 获取组件 API 信息 |
| `antd_doc` | 获取组件完整文档 |
| `antd_demo` | 获取组件示例代码 |
| `antd_token` | 查询设计令牌 |
| `antd_design_md` | 获取设计语言文档 |
| `antd_semantic` | 查询语义化结构 |
| `antd_changelog` | 查询版本更新日志 |

### 使用示例

```
使用 antd MCP 获取 Button 组件的 API 信息
```

```
查询 Table 组件的设计令牌
```

```
获取 Form 组件的示例代码
```

---

## 自定义技能

你可以根据项目需求创建新的技能：

1. 在 `.claude/skills/` 目录下创建新的 `.md` 文件
2. 按照现有技能的格式编写技能描述
3. 定义技能的使用场景和工作流程
4. 集成 antd MCP 工具（如需要）

---

## 技能更新

随着项目的发展，技能也需要更新：

1. 定期审查技能内容
2. 根据项目变化更新技能
3. 添加新的使用场景和最佳实践
4. 更新 antd MCP 工具集成

---

## 相关资源

- [Claude Code 文档](https://docs.anthropic.com/claude-code)
- [Dumi 官方文档](https://d.umijs.org/)
- [Ant Design 6 文档](https://ant.design/)
- [Jest 测试框架](https://jestjs.io/)
- [Testing Library](https://testing-library.com/)
- [antd MCP 工具](https://github.com/ant-design/ant-design-cli)
