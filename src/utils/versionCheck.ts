// React 版本检查工具
declare function require(id: string): any;

/**
 * 检查 React 版本是否满足要求
 * @param requiredVersion 要求的最低版本，默认为 '18.0.0'
 * @returns 是否满足版本要求
 */
export function checkReactVersion(requiredVersion: string = '18.0.0'): boolean {
  try {
    const React = require('react');
    const currentVersion = React.version;

    if (!currentVersion) {
      console.warn('Unable to detect React version.');
      return false;
    }

    const current = parseVersion(currentVersion);
    const required = parseVersion(requiredVersion);

    if (compareVersions(current, required) < 0) {
      console.warn(
        `work-boost requires React ${requiredVersion} or higher. ` +
        `You are using React ${currentVersion}. ` +
        `Please upgrade React to use work-boost.`
      );
      return false;
    }

    return true;
  } catch (error) {
    console.warn('Unable to check React version:', error);
    return false;
  }
}

/**
 * 获取当前 React 版本
 * @returns React 版本字符串
 */
export function getReactVersion(): string | null {
  try {
    const React = require('react');
    return React.version || null;
  } catch (error) {
    return null;
  }
}

/**
 * 检查是否为 React 18+
 * @returns 是否为 React 18 或更高版本
 */
export function isReact18Plus(): boolean {
  return checkReactVersion('18.0.0');
}

/**
 * 检查是否为 React 19+
 * @returns 是否为 React 19 或更高版本
 */
export function isReact19Plus(): boolean {
  return checkReactVersion('19.0.0');
}

/**
 * 解析版本字符串
 * @param version 版本字符串，如 '18.3.1'
 * @returns 版本对象 { major, minor, patch }
 */
function parseVersion(version: string): { major: number; minor: number; patch: number } {
  const parts = version.replace(/^v/, '').split('.').map(Number);
  return {
    major: parts[0] || 0,
    minor: parts[1] || 0,
    patch: parts[2] || 0,
  };
}

/**
 * 比较两个版本
 * @param v1 版本1
 * @param v2 版本2
 * @returns 负数表示 v1 < v2，0 表示相等，正数表示 v1 > v2
 */
function compareVersions(
  v1: { major: number; minor: number; patch: number },
  v2: { major: number; minor: number; patch: number }
): number {
  if (v1.major !== v2.major) return v1.major - v2.major;
  if (v1.minor !== v2.minor) return v1.minor - v2.minor;
  return v1.patch - v2.patch;
}

/**
 * 获取版本兼容性信息
 * @returns 版本兼容性信息对象
 */
export function getVersionCompatibility(): {
  currentVersion: string | null;
  isCompatible: boolean;
  requiredVersion: string;
  react18Plus: boolean;
  react19Plus: boolean;
} {
  const currentVersion = getReactVersion();
  const isCompatible = checkReactVersion();
  const react18Plus = isReact18Plus();
  const react19Plus = isReact19Plus();

  return {
    currentVersion,
    isCompatible,
    requiredVersion: '18.0.0',
    react18Plus,
    react19Plus,
  };
}
