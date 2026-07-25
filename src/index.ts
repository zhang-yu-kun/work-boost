// Work-Boost 组件库入口文件

// 版本检查
export { checkReactVersion, getReactVersion, isReact18Plus, isReact19Plus, getVersionCompatibility } from './utils/versionCheck';

// 导出 Pub 组件（业务组件）
export * from './Pub';

// 导出类型定义
export type {
  PublicTableIF,
  PublicFormIF,
  PublicSearchIF,
  PublicStepFormIF,
  PublicLayoutIF,
  PubLoginFormIF,
  PubLoginFormRef,
  PageIF,
  RowIF,
  HeaderIF,
  OptionItemIF,
  SignFieldItem,
  signTy,
} from './common/types';
