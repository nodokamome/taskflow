# TaskFlow

![CI](https://github.com/nodokamome/taskflow/actions/workflows/ci.yml/badge.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

ドラッグ&ドロップ対応のカンバン式タスク管理 Web アプリです。

**🔗 [https://taskflow-five-rouge.vercel.app/](https://taskflow-five-rouge.vercel.app/)**

## Features

- **カンバンボード** — Todo / In Progress / Done の 3 列
- **ドラッグ&ドロップ** — @dnd-kit によるスムーズな並び替え・列移動
- **タスク追加** — タイトル・説明・優先度・ステータスを設定
- **優先度バッジ** — 高 / 中 / 低 を色分け表示
- **進捗バー** — 完了率をヘッダーにリアルタイム表示
- **永続化** — localStorage に自動保存（リロードしてもデータが残る）

## Tech Stack

| Category | Library |
|----------|---------|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| State | [Zustand](https://github.com/pmndrs/zustand) + localStorage persist |
| DnD | [@dnd-kit](https://dndkit.com/) |
| Testing | [Vitest](https://vitest.dev/) + Testing Library |
| CI | GitHub Actions |

## Architecture

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── KanbanBoard.tsx  # DnD コンテキスト・レイアウト全体
│   ├── Column.tsx       # ドロップゾーン + SortableContext
│   ├── TaskCard.tsx     # ドラッグ可能なタスクカード
│   └── AddTaskModal.tsx # タスク追加モーダル
├── store/
│   └── useTaskStore.ts  # Zustand store（CRUD + 並び替え）
├── types/
│   └── index.ts         # 共通型定義
└── __tests__/
    └── useTaskStore.test.ts
```

## Getting Started

```bash
git clone https://github.com/nodokamome/taskflow.git
cd taskflow
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いてください。

## Testing

```bash
npm run test
```

## License

MIT


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
