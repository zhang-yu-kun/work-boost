import type { TableProps, MenuProps, FormInstance, ButtonProps } from "antd";
import { ComponentType, ReactElement, ReactNode } from "react";

/** PubTable 组件的属性接口 */
export interface PublicTableIF extends TableProps {
  /** 表格数据源 */
  data: TableProps["dataSource"];
  /** 分页配置，设为 false 则不显示分页 */
  pageOption: PageIF | false;
  /** 行选择配置 */
  rowOption?: RowIF;
  /** 表头配置 */
  header?: HeaderIF;
  /** 表格分页、排序、筛选变化回调 */
  tableChange?: TableProps["onChange"];
}

/** 分页配置 */
export interface PageIF {
  /** 是否自动分页（由组件内部处理分页逻辑） */
  isAuto: boolean;
  /** 当前页码 */
  current?: number;
  /** 每页条数 */
  pageSize?: number;
  /** 数据总数 */
  total?: number;
}

/** 行选择配置 */
export interface RowIF {
  /** 是否启用行选择 */
  isSelect: boolean;
  /** 行数据的唯一标识字段名 */
  rowKey?: string;
  /** 当前选中的行 key 数组 */
  rowSelects?: React.Key[];
  /** 设置选中行 key 的回调 */
  setRowSelects?: (rowKey: React.Key[]) => React.Key[];
  /** 设置选中行完整数据的回调 */
  setRowSelectsInfo?: (value: any) => void;
}

/** 表头配置 */
export interface HeaderIF {
  /** 是否显示表头，默认 true */
  isShow?: boolean;
  /** 表格标题，默认 "查询列表" */
  tableTitle?: string;
  /** 表头右侧操作按钮列表 */
  HeaderRender?: {
    /** 按钮类型，默认 "default" */
    type?: ButtonProps["type"];
    /** 按钮 HTML 类型，默认 "button" */
    htmlType?: ButtonProps["htmlType"];
    /** 按钮文本 */
    text: string;
    /** 点击回调 */
    onClick: () => void;
  }[];
}

/** PubForm 组件的属性接口 */
export interface PublicFormIF {
  /** antd Form 实例 */
  form: FormInstance;
  /** 表单名称，用于标识 */
  name: string;
  /** 表单项配置列表 */
  options: OptionItemIF[];
  /** 表单提交回调 */
  onFinish: (value: any) => void;
  /** 表单布局配置 */
  formlayout?: {
    labelCol?: {
      span: number;
    };
    wrapperCol?: {
      span: number;
    };
  };
  /** 表单列数，支持 1-4 列布局，默认 2 */
  column?: 1 | 2 | 3 | 4;
  /** 表单末尾追加的内容（如操作按钮区域） */
  children?: React.ReactNode;
}

/** 表单项配置 */
export interface OptionItemIF {
  /** 表单项渲染的组件 */
  component: React.ReactNode;
  /** 是否为弹性布局项（不包裹 Form.Item） */
  isFlex?: boolean;
  /** 表单项标签文本 */
  label?: string;
  /** 表单项字段名，对应 Form 的 name */
  field?: string;
  /** 校验规则 */
  rules?: { required: boolean; message?: string }[];
  /** 标签列布局配置 */
  labelCol?: { span: number };
  /** 内容列布局配置 */
  wrapperCol?: { span: number };
}

/** PubSearch 组件的属性接口 */
export interface PublicSearchIF {
  /** antd Form 实例 */
  form: FormInstance;
  /** 搜索项配置列表 */
  options: OptionItemIF[];
  /** 搜索提交回调 */
  onFinish: any;
  /** 是否启用折叠功能，开启后超过 7 项可折叠 */
  collapse?: boolean;
}

/** PubStepForm 组件的属性接口 */
export interface PublicStepFormIF {
  /** antd Form 实例 */
  form: FormInstance;
  /** 步骤配置，每步包含标题和表单项 */
  steps: { title: string; options: OptionItemIF[] }[];
  /** 点击上一步回调 */
  onPrev: () => void;
  /** 点击下一步/提交回调，携带当前步骤表单值 */
  onNext: (value: any) => void;
  /** 表单布局配置 */
  formlayout?: {
    labelCol?: {
      span: number;
    };
    wrapperCol?: {
      span: number;
    };
  };
  /** 每行列数，支持 1-4 列布局，默认 1 */
  column?: 1 | 2 | 3 | 4;
}

/** PubLayout 组件的属性接口 */
export interface PublicLayoutIF {
  /** 侧边栏菜单项配置 */
  menus: MenuProps["items"];
  /** 菜单点击导航回调 */
  navigate: (path: string) => void;
  /** 主内容区子元素 */
  children?: React.ReactNode;
  /** 标签页内容，显示在 Header 下方 */
  TabsContent?: ReactElement;
  /** 顶部 Header 右侧内容 */
  HeaderContent?: ReactElement;
  /** 侧边栏顶部 Logo 内容 */
  LogoContent?: ReactElement;
}

/** 登录表单字段类型 */
export type signTy = "input" | "password" | "phone" | "email";

/** 登录表单字段配置 */
export interface SignFieldItem {
  /** 字段标签（同时作为 placeholder） */
  label: string;
  /** 字段名，对应表单 name */
  field: string;
  /** 字段类型 */
  type: signTy;
  /** 自定义渲染组件，覆盖默认输入框 */
  component?: React.ReactNode;
  /** 自定义校验规则，不传则使用类型默认规则 */
  rules?: any[];
  /** email 类型的域名后缀选项，默认 ["@qq.com", "@163.com", ...] */
  suffix?: string[];
}

/** PubLoginForm 组件的属性接口 */
export interface PubLoginFormIF {
  /** 主题风格 */
  theme: "techno" | "natural" | "fire";
  /** 登录表单字段配置 */
  signInContent: SignFieldItem[];
  /** 注册表单字段配置 */
  signUpContent: SignFieldItem[];
  /** 表单提交回调，type 区分登录/注册 */
  onSubmit: (value: any, type: "signIn" | "signUp") => void | Promise<void>;
  /** 忘记密码点击回调 */
  onForgetPassword: () => void;
}

/** PubLoginForm 暴露的方法 */
export interface PubLoginFormRef {
  /** 切换到登录面板 */
  switchToLogin: () => void;
  /** 切换到注册面板 */
  switchToSignUp: () => void;
}
