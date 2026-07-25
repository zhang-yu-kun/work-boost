---
group:
  title: 业务组件
  order: 3
title: PubTable 表格
description: 简化版表格组件，支持分页和多选。
---

# PubTable 表格

简化版表格组件，基于 antd Table 封装，支持分页和多选操作。

## 基本用法

最简单的使用方式。

<code src="./demo/basic.tsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|------|
| data | antd 的 dataSource | object[] | - |
| columns | 与 antd 一致 | ColumnsType[] | - |
| pageOption | 分页参数 | PageIF \| false | - |
| rowOption | 多选参数 | RowIF | - |
| header | 头部参数 | HeaderIF | - |
| loading | 加载状态 | boolean | false |

## PageIF 类型

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|------|
| isAuto | 是否自动分页 | boolean | true |
| current | 当前页码 | number | - |
| pageSize | 每页数量 | number | - |
| total | 总条数 | number | - |

## RowIF 类型

| 属性 | 说明 | 类型 |
|------|------|------|
| isSelect | 是否有选择框 | boolean |
| rowKey | 键 | string |
| rowSelects | 已选择的 key 值 | React.Key[] |
| setRowSelects | 设置 key 值 | (rowKey: React.Key[]) => void |
| setRowSelectsInfo | 设置 key 值的信息 | (value: any) => void |

## HeaderIF 类型

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|------|
| isShow | 是否展示头部 | boolean | true |
| tableTitle | 头部标题 | string | '查询列表' |
| HeaderRender | 按钮数组 | object[] | - |
