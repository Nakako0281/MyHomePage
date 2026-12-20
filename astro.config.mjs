// @ts-check
import { defineConfig } from 'astro/config';

// 本番は Cloudflare Pages（https://nakako.dev）。サブフォルダ配下に置くときだけ BASE_PATH を渡す。
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://nakako.dev',
  base: process.env.BASE_PATH ?? '/',
});
