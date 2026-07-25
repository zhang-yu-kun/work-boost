---
group:
  title: 组件
  order: 6
---

# 布局组件

## PubLayout-组件介绍

在中后台系统中，布局组件通常用于搭建页面框架，用以承载其他业务组件。work-boost 选择 antd 的混合布局，能够满足绝大多数的业务场景。

work-boost 的布局组件结合 react-router 7 能够完成路由的跳转，并且能够根据路由的变化动态渲染对应的组件。

对于用户而言只需要传入路由信息与菜单信息。

## 用法

最新版推荐搭配 Naiad-router 使用，可以有 tabs 标签效果。

```jsx | pure
import PubLayout from '../lib/PubLayout';
import { TabsRouter, Outlet, useNavigate } from 'naiad-router';

const A0 = () => {
  const navigete = useNavigate();
  const menu = [
    {
      key: '/a1',
      label: 'a1',
    },
    {
      key: '/a2',
      label: 'a2',
    },
  ];

  return (
    <PubLayout menus={menu} navigete={navigete}>
      <Outlet />
    </PubLayout>
  );
};

const routeronfig = {
  page: {
    '/a1': {
      path: '/a1',
      loader: () => import('./A1'),
      label: 'a1',
    },
  },
  content: {
    '/a2': {
      path: '/a2',
      loader: () => import('./a2'),
      label: 'a2',
    },
    '/a2/b1': {
      path: '/a2/b1',
      loader: () => import('./a2/b1'),
      label: 'b1',
    },
  },
};

export default function App() {
  return <NaiadRouter mode="tabs" layout={<A0 />} routerConfig={routeronfig} />;
}
```

## API

| 属性          | 说明                                          | 类型                 | 默认值 | 版本 |
| ------------- | --------------------------------------------- | -------------------- | ------ | ---- |
| menus         | 与 antd 所需要的一致                          | `MenuProps["items"]` | 必选   |      |
| children      | 子组件，配合 React-Router `<Outlet />`        | `React.ReactNode`    | 必选   |      |
| navigate      | React-Router `useNavigate`                    |                      | 必选   |      |
| TabsContent   | TabsRouter 的内容，配合 naiad-router 使用     | `React.ReactElement` |        |      |
| HeaderContent | Header 的内容，一般用来放置用户信息与退出按钮 | `React.ReactElement` |        |      |
| LogoContent   | Logo 的内容                                   | `React.ReactElement` |        |      |
