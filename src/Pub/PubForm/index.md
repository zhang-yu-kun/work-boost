---
group:
  title: 业务组件
  order: 2
title: PubForm 表单
description: 简化版表单组件，支持数据驱动渲染。
---

# PubForm 表单

简化版表单组件，基于 antd Form 封装，支持数据驱动渲染表单并且统一了样式。

## 基本用法

最简单的使用方式。

<code src="./demo/basic.tsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| form | 通过 antd 的 Form 组件获取到的 form 实例 | FormInstance | - |
| name | 表单名称 | string | - |
| options | 负责数据驱动的参数 | OptionItemIF[] | - |
| onFinish | 表单提交的方法 | (value) => void | - |
| formlayout | 表单布局配置 | object | - |
| column | 列数 | 1 \| 2 \| 3 \| 4 | 2 |
| children | 可传递 JSX | ReactNode | - |

## OptionItemIF 类型

| 属性 | 说明 | 类型 |
|------|------|------|
| component | 输入组件，Input，Select 等组件 | ReactNode |
| isFlex | 是否为灵活组件 | boolean |
| label | 表单项标签名称 | string |
| field | 表单项字段名称 | string |
| rules | 规则 | 与 antd 中的一致 |
| labelCol | 标签分布距离 | object |
| wrapperCol | 组件分布距离 | object |
