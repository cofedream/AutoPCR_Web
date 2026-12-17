// 由 vite.config.ts 在构建时根据 AUTOPCR_URL_PREFIX 注入（默认 /autopcr；根路径为空字符串）。
export const URL_PREFIX = __URL_PREFIX__;

export const API_BASE = `${URL_PREFIX}/api/`;

export function withPrefix(path: string): string {
    const suffix = path.startsWith('/') ? path : `/${path}`;
    return `${URL_PREFIX}${suffix}`;
}
