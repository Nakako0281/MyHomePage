/**
 * サイト全体のプロフィール・事業者情報・スキルなど。
 */

export const profile = {
  handle: 'nakako',
  nameJa: '中村 洸輝',
  nameKana: 'なかむら こうき',
  nameEn: 'Koki Nakamura',
  title: 'フリーランスエンジニア / ゲーム開発者',
  catch: ['Webもゲームも、', 'たのしく、ちゃんと', 'つくります。'],
  lead:
    'フリーランスでWebアプリケーションの開発をしながら、個人でゲームやWebサービスを作って公開しています。これまでの実績とつくったものを紹介します。',
  intro: [
    'AIをどうやって使いこなすか？ということに興味があります！',
    'ゲームをするのも好きだし、作るのも好き。妻がブラウザゲームにはまったのをきっかけに、ちいさなゲームもたくさん作っています。',
    'リスが好きで、いつもリスが出る公園に散歩しに行っています。',
  ],
  location: '北海道札幌市',
  email: 'nakakobiz0281@gmail.com',
  social: [
    { label: 'GitHub', url: 'https://github.com/Nakako0281' },
    { label: 'X', url: 'https://x.com/nakako_FE' },
    { label: 'Qiita', url: 'https://qiita.com/nakakobiz0281' },
    { label: 'note', url: 'https://note.com/nakako_0281' },
  ],
};

/** 事業者情報（銀行の口座開設審査で見られるページ） */
export const business = {
  tradeName: 'nakako', // 屋号
  representative: profile.nameJa,
  established: '2024年（令和6年）2月2日', // 開業日
  address: '北海道札幌市',
  email: profile.email,
  description: [
    'Webアプリケーションの開発（業務委託）',
    'Webサービスの企画・開発・運営（TemotoBox）',
    'ブラウザゲームの企画・開発・運営（Connect Corners など）',
  ],
};

/** スキルセット。level: 1〜3（3が得意） */
export const skills = [
  {
    category: 'Frontend',
    accent: 'sky',
    items: [
      { name: 'React', level: 3 },
      { name: 'JavaScript', level: 2 },
      { name: 'TypeScript', level: 2 },
      { name: 'Next.js', level: 2 },
      { name: 'Astro', level: 2 },
      { name: 'Tailwind CSS', level: 2 },
    ],
  },
  {
    category: 'Backend',
    accent: 'mint',
    items: [
      { name: 'Python / FastAPI', level: 2 },
      { name: 'Java', level: 2 },
      { name: 'PHP / Laravel', level: 2 },
      { name: 'Firebase', level: 2 },
      { name: 'Cloudflare', level: 1 },
    ],
  },
  {
    category: 'Game & AI',
    accent: 'pink',
    items: [
      { name: 'ブラウザゲーム開発', level: 2 },
      { name: 'P2P通信（PeerJS）', level: 1 },
      { name: '生成AIの活用', level: 2 },
    ],
  },
] as const;

/** 経歴（新しい順） */
export const career = [
  {
    period: '2024.02 〜',
    title: 'フリーランスエンジニアとして開業（屋号: nakako）',
    body: '業務委託でWebアプリケーションの開発に参加しながら、個人でブラウザゲームやWebサービスを開発・運営しています。',
  },
  {
    period: '約1年半',
    title: 'IT企業（会社員）',
    body: 'エンジニアとしてシステム開発に従事。',
  },
  {
    period: '約1年半',
    title: '小売業（会社員）',
    body: '小売の現場で勤務。',
  },
];

export const marquee = [
  'React', 'TypeScript', 'Next.js', 'Astro', 'Python', 'FastAPI', 'Java', 'Laravel', 'Firebase', 'Cloudflare', 'Game Dev', 'Generative AI',
];
