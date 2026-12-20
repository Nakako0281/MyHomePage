import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const accent = z.enum(['sky', 'yellow', 'pink', 'mint', 'orange', 'purple']).default('sky');

/** 受託案件などの実績 */
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    period: z.coerce.string().optional(),     // 例: 2025.04 - 2025.09
    role: z.string().optional(),      // 担当範囲
    kind: z.string().optional(),      // 例: 業務委託 / 個人開発
    tech: z.array(z.string()).default([]),
    client: z.string().optional(),    // 守秘義務がある場合は「某〇〇企業」など
    cover: z.string().optional(),     // public/ 配下の画像パス
    coverFit: z.enum(['cover', 'contain']).default('cover'),
    url: z.string().url().optional(),
    accent,
    order: z.number().default(100),   // 小さいほど上に表示
    featured: z.boolean().default(false),
  }),
});

/** 自作ゲーム・個人開発 */
const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    catchcopy: z.string(),
    genre: z.string(),
    platforms: z.array(z.string()),
    status: z.enum(['released', 'developing', 'prototype']).default('released'),
    releaseDate: z.coerce.string().optional(),
    tech: z.array(z.string()),
    cover: z.string().optional(),
    coverFit: z.enum(['cover', 'contain']).default('cover'),
    links: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .default([]),
    accent,
    order: z.number().default(100),
    featured: z.boolean().default(false),
  }),
});

export const collections = { works, games };
