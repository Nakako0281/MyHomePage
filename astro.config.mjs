// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages では SITE_URL / BASE_PATH を GitHub Actions から渡す（.github/workflows/deploy.yml）。
// 独自ドメイン（Cloudflare など）で公開するときは、site をそのドメインに書き換えて base は '/' のまま。
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://nakako.dev',
  base: process.env.BASE_PATH ?? '/',
});
