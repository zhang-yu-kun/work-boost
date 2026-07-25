# antd MCP 工具技能

## 技能描述

帮助使用 antd MCP 工具查询 Ant Design 6 组件信息、文档、示例和设计令牌。提供实时、准确的组件数据。

## 使用场景

当需要：
- 查询组件 API 信息
- 获取组件文档
- 查看组件示例代码
- 查询设计令牌
- 了解组件语义化结构
- 查询版本更新日志

## 可用的 MCP 工具

### 1. antd_list - 列出所有组件

**功能**：列出所有可用的 antd 组件，包含名称、分类和描述。

**使用示例**：
```
列出所有 antd 组件
```

**输出示例**：
```json
[
  {
    "name": "Button",
    "nameZh": "按钮",
    "description": "To trigger an operation.",
    "descriptionZh": "用来触发一个操作。",
    "since": "4.0.0",
    "category": "Data Entry"
  }
]
```

### 2. antd_info - 获取组件 API 信息

**功能**：获取组件的 API 信息，包括 props、类型和默认值。

**参数**：
- `component`：组件名称（必填）
- `detail`：是否包含详细信息（可选）

**使用示例**：
```
获取 Button 组件的 API 信息
```

**输出包含**：
- 组件名称和描述
- 所有 props 定义
- 类型和默认值
- 使用场景（detail=true）
- FAQ（detail=true）

### 3. antd_doc - 获取组件文档

**功能**：获取组件的完整 Markdown 文档。

**参数**：
- `component`：组件名称（必填）

**使用示例**：
```
获取 Button 组件的完整文档
```

**输出**：完整的 Markdown 格式文档

### 4. antd_demo - 获取组件示例

**功能**：获取组件的示例源代码。

**参数**：
- `component`：组件名称（必填）
- `name`：示例名称（可选，不填则列出所有示例）

**使用示例**：
```
获取 Button 组件的示例代码
```

**输出**：示例代码或示例列表

### 5. antd_token - 查询设计令牌

**功能**：查询设计令牌。不指定组件则返回全局令牌，指定组件则返回组件级令牌。

**参数**：
- `component`：组件名称（可选）

**使用示例**：
```
查询 Button 组件的设计令牌
```

**输出**：设计令牌列表，包含名称、类型和描述

### 6. antd_design_md - 获取设计语言文档

**功能**：获取 antd 设计语言文档（design.md），包含颜色、排版、圆角、间距等设计规范。

**使用示例**：
```
获取 antd 设计语言文档
```

**输出**：设计语言文档（YAML 格式）

### 7. antd_semantic - 查询语义化结构

**功能**：查询组件的语义化定制结构（classNames/styles）。

**参数**：
- `component`：组件名称（必填）

**使用示例**：
```
获取 Button 组件的语义化结构
```

**输出**：语义化结构定义

### 8. antd_changelog - 查询更新日志

**功能**：查询版本更新日志或对比两个版本的 API 差异。

**参数**：
- `version`：版本或版本范围（可选）
- `v1`：起始版本（可选）
- `v2`：结束版本（可选）
- `component`：组件名称（可选）

**使用示例**：
```
查询 Button 组件在 5.18.0 到 5.20.0 之间的变化
```

**输出**：更新日志或 API 差异

## 使用场景示例

### 场景 1：开发新组件

1. **查询组件 API**
   ```
   使用 antd_info 获取 Table 组件的 API 信息
   ```

2. **查看组件示例**
   ```
   使用 antd_demo 获取 Table 组件的示例代码
   ```

3. **获取设计令牌**
   ```
   使用 antd_token 获取 Table 组件的设计令牌
   ```

4. **编写组件**
   - 根据 API 信息定义 props
   - 参考示例代码实现功能
   - 使用设计令牌保持一致性

### 场景 2：编写文档

1. **获取组件文档**
   ```
   使用 antd_doc 获取 Button 组件的完整文档
   ```

2. **获取组件示例**
   ```
   使用 antd_demo 获取 Button 组件的示例代码
   ```

3. **编写文档**
   - 参考 antd 文档结构
   - 包含完整的 API 说明
   - 提供使用示例

### 场景 3：编写测试

1. **查询组件 API**
   ```
   使用 antd_info 获取 Input 组件的 API 信息
   ```

2. **获取组件示例**
   ```
   使用 antd_demo 获取 Input 组件的示例代码
   ```

3. **编写测试**
   - 根据 API 编写属性测试
   - 根据示例编写功能测试
   - 测试各种使用场景

### 场景 4：主题定制

1. **查询设计令牌**
   ```
   使用 antd_token 获取全局设计令牌
   ```

2. **查询组件令牌**
   ```
   使用 antd_token 获取 Button 组件的设计令牌
   ```

3. **定制主题**
   - 修改设计令牌值
   - 应用到组件库

### 场景 5：版本升级

1. **查询更新日志**
   ```
   使用 antd_changelog 查询 5.18.0 到 5.20.0 的变化
   ```

2. **查询组件变化**
   ```
   使用 antd_changelog 查询 Button 组件在 5.18.0 到 5.20.0 的变化
   ```

3. **更新代码**
   - 根据更新日志修改代码
   - 测试兼容性

## 最佳实践

### 1. 使用准确的组件名称

- 使用 PascalCase 命名（如 `Button`、`Table`）
- 避免使用缩写或别名

### 2. 组合使用多个工具

- 开发时：`antd_info` + `antd_demo` + `antd_token`
- 文档时：`antd_doc` + `antd_demo`
- 测试时：`antd_info` + `antd_demo`

### 3. 定期查询最新信息

- antd 版本更新时查询 `antd_changelog`
- 开发新功能时查询 `antd_info`
- 编写文档时查询 `antd_doc`

### 4. 结合本地开发

- 使用 MCP 工具获取信息
- 在本地项目中实现
- 参考 antd 最佳实践

## 常用命令

```bash
# 使用 antd CLI 查询组件
antd list                          # 列出所有组件
antd info Button                   # 获取 Button API
antd doc Button                    # 获取 Button 文档
antd demo Button                   # 获取 Button 示例
antd token Button                  # 获取 Button 设计令牌
antd semantic Button               # 获取 Button 语义化结构
antd changelog 5.18.0..5.20.0      # 查询版本变化
```

## 注意事项

- MCP 工具提供实时数据，确保使用最新版本
- 组件名称区分大小写
- 复杂查询可能需要较长处理时间
- 结合本地开发环境使用效果最佳
- 定期更新 antd CLI 以获取最新功能
