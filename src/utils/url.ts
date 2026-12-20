/**
 * サイト内リンクにベースパスを付ける。
 * GitHub Pages（/MyHomePage/ 配下）でも、独自ドメイン（ルート直下）でも同じコードで動くようにするため。
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const u = (path: string) => (/^(https?:|mailto:)/.test(path) ? path : `${base}${path}`);
