# Trade Republic Dashboard

Analyse your Trade Republic account statements with AI-powered insights, risk scoring, and portfolio tracking.

## Stack
- **Frontend**: Next.js 14 (App Router) + Tailwind CSS + Recharts
- **Backend**: NestJS + pdf-parse + Claude AI
- **Database**: Supabase (PostgreSQL + Storage + Auth)
- **AI**: Anthropic Claude (claude-sonnet-4-20250514)

## Features
- PDF upload & automatic parsing of Trade Republic statements
- Multi-period comparison dashboard
- Portfolio analytics (P&L, allocation, volatility)
- AI chat for personalised advice (FR/EN)
- Risk scoring per asset & overall portfolio
- Good/bad decisions detector
- Interactive charts (balance over time, asset allocation, cash flows)

## Quick Start

### 1. Supabase setup
Create a project at [supabase.com](https://supabase.com), then run the SQL in `supabase/schema.sql`.

### 2. Environment variables

**Backend** (`backend/.env`):
```
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
ANTHROPIC_API_KEY=sk-ant-...
PORT=3001
FRONTEND_URL=http://localhost:3000
```

**Frontend** (`frontend/.env.local`):
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Install & run

```bash
# Backend
cd backend
npm install
npm run start:dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure
```
├── frontend/          # Next.js app
│   ├── app/           # App Router pages
│   ├── components/    # React components
│   ├── lib/           # API client, utils
│   ├── hooks/         # Custom React hooks
│   └── types/         # TypeScript types
├── backend/           # NestJS API
│   └── src/
│       └── modules/
│           ├── pdf/          # PDF parsing
│           ├── transactions/ # CRUD
│           ├── analytics/    # KPI calculations
│           ├── portfolio/    # Holdings tracker
│           └── ai/           # Claude proxy
└── supabase/
    └── schema.sql     # Database schema
```

```
trade
├─ backend
│  ├─ .env
│  ├─ dist
│  │  ├─ app.module.d.ts
│  │  ├─ app.module.js
│  │  ├─ app.module.js.map
│  │  ├─ main.d.ts
│  │  ├─ main.js
│  │  ├─ main.js.map
│  │  └─ modules
│  │     ├─ ai
│  │     │  ├─ ai.controller.d.ts
│  │     │  ├─ ai.controller.js
│  │     │  ├─ ai.controller.js.map
│  │     │  ├─ ai.module.d.ts
│  │     │  ├─ ai.module.js
│  │     │  ├─ ai.module.js.map
│  │     │  ├─ ai.service.d.ts
│  │     │  ├─ ai.service.js
│  │     │  └─ ai.service.js.map
│  │     ├─ analytics
│  │     │  ├─ analytics.controller.d.ts
│  │     │  ├─ analytics.controller.js
│  │     │  ├─ analytics.controller.js.map
│  │     │  ├─ analytics.module.d.ts
│  │     │  ├─ analytics.module.js
│  │     │  ├─ analytics.module.js.map
│  │     │  ├─ analytics.service.d.ts
│  │     │  ├─ analytics.service.js
│  │     │  └─ analytics.service.js.map
│  │     ├─ pdf
│  │     │  ├─ pdf-parser.service.d.ts
│  │     │  ├─ pdf-parser.service.js
│  │     │  ├─ pdf-parser.service.js.map
│  │     │  ├─ pdf.controller.d.ts
│  │     │  ├─ pdf.controller.js
│  │     │  ├─ pdf.controller.js.map
│  │     │  ├─ pdf.module.d.ts
│  │     │  ├─ pdf.module.js
│  │     │  └─ pdf.module.js.map
│  │     ├─ portfolio
│  │     │  ├─ portfolio.module.d.ts
│  │     │  ├─ portfolio.module.js
│  │     │  └─ portfolio.module.js.map
│  │     ├─ supabase
│  │     │  ├─ supabase.module.d.ts
│  │     │  ├─ supabase.module.js
│  │     │  └─ supabase.module.js.map
│  │     └─ transactions
│  │        ├─ transactions.controller.d.ts
│  │        ├─ transactions.controller.js
│  │        ├─ transactions.controller.js.map
│  │        ├─ transactions.module.d.ts
│  │        ├─ transactions.module.js
│  │        └─ transactions.module.js.map
│  ├─ nest-cli.json
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ src
│  │  ├─ app.module.ts
│  │  ├─ main.ts
│  │  └─ modules
│  │     ├─ ai
│  │     │  ├─ ai.controller.ts
│  │     │  ├─ ai.module.ts
│  │     │  └─ ai.service.ts
│  │     ├─ analytics
│  │     │  ├─ analytics.controller.ts
│  │     │  ├─ analytics.module.ts
│  │     │  └─ analytics.service.ts
│  │     ├─ pdf
│  │     │  ├─ pdf-parser.service.ts
│  │     │  ├─ pdf.controller.ts
│  │     │  └─ pdf.module.ts
│  │     ├─ portfolio
│  │     │  └─ portfolio.module.ts
│  │     ├─ supabase
│  │     │  └─ supabase.module.ts
│  │     └─ transactions
│  │        ├─ transactions.controller.ts
│  │        └─ transactions.module.ts
│  ├─ tsconfig.json
│  └─ tsconfig.tsbuildinfo
├─ frontend
│  ├─ .env.local
│  ├─ .next
│  │  ├─ app-build-manifest.json
│  │  ├─ build-manifest.json
│  │  ├─ cache
│  │  │  ├─ swc
│  │  │  │  └─ plugins
│  │  │  │     └─ v7_windows_x86_64_0.106.15
│  │  │  └─ webpack
│  │  │     ├─ client-development
│  │  │     │  ├─ 0.pack.gz
│  │  │     │  ├─ 1.pack.gz
│  │  │     │  ├─ 10.pack.gz
│  │  │     │  ├─ 11.pack.gz
│  │  │     │  ├─ 12.pack.gz
│  │  │     │  ├─ 2.pack.gz
│  │  │     │  ├─ 3.pack.gz
│  │  │     │  ├─ 4.pack.gz
│  │  │     │  ├─ 5.pack.gz
│  │  │     │  ├─ 6.pack.gz
│  │  │     │  ├─ 7.pack.gz
│  │  │     │  ├─ 8.pack.gz
│  │  │     │  ├─ 9.pack.gz
│  │  │     │  ├─ index.pack.gz
│  │  │     │  └─ index.pack.gz.old
│  │  │     ├─ client-development-fallback
│  │  │     │  ├─ 0.pack.gz
│  │  │     │  └─ index.pack.gz
│  │  │     └─ server-development
│  │  │        ├─ 0.pack.gz
│  │  │        ├─ 1.pack.gz
│  │  │        ├─ 10.pack.gz
│  │  │        ├─ 11.pack.gz
│  │  │        ├─ 2.pack.gz
│  │  │        ├─ 3.pack.gz
│  │  │        ├─ 4.pack.gz
│  │  │        ├─ 5.pack.gz
│  │  │        ├─ 6.pack.gz
│  │  │        ├─ 7.pack.gz
│  │  │        ├─ 8.pack.gz
│  │  │        ├─ 9.pack.gz
│  │  │        ├─ index.pack.gz
│  │  │        └─ index.pack.gz.old
│  │  ├─ fallback-build-manifest.json
│  │  ├─ package.json
│  │  ├─ react-loadable-manifest.json
│  │  ├─ server
│  │  │  ├─ app
│  │  │  │  ├─ upload
│  │  │  │  │  ├─ page.js
│  │  │  │  │  └─ page_client-reference-manifest.js
│  │  │  │  └─ _not-found
│  │  │  │     ├─ page.js
│  │  │  │     └─ page_client-reference-manifest.js
│  │  │  ├─ app-paths-manifest.json
│  │  │  ├─ interception-route-rewrite-manifest.js
│  │  │  ├─ middleware-build-manifest.js
│  │  │  ├─ middleware-manifest.json
│  │  │  ├─ middleware-react-loadable-manifest.js
│  │  │  ├─ next-font-manifest.js
│  │  │  ├─ next-font-manifest.json
│  │  │  ├─ pages
│  │  │  │  ├─ _app.js
│  │  │  │  ├─ _document.js
│  │  │  │  └─ _error.js
│  │  │  ├─ pages-manifest.json
│  │  │  ├─ server-reference-manifest.js
│  │  │  ├─ server-reference-manifest.json
│  │  │  ├─ vendor-chunks
│  │  │  │  ├─ @supabase.js
│  │  │  │  ├─ @swc.js
│  │  │  │  ├─ clsx.js
│  │  │  │  ├─ cookie.js
│  │  │  │  ├─ iceberg-js.js
│  │  │  │  ├─ next.js
│  │  │  │  ├─ ramda.js
│  │  │  │  └─ tslib.js
│  │  │  └─ webpack-runtime.js
│  │  ├─ static
│  │  │  ├─ chunks
│  │  │  │  ├─ app
│  │  │  │  │  ├─ layout.js
│  │  │  │  │  ├─ upload
│  │  │  │  │  │  └─ page.js
│  │  │  │  │  └─ _not-found
│  │  │  │  │     └─ page.js
│  │  │  │  ├─ app-pages-internals.js
│  │  │  │  ├─ fallback
│  │  │  │  │  ├─ amp.js
│  │  │  │  │  ├─ main.js
│  │  │  │  │  ├─ pages
│  │  │  │  │  │  ├─ _app.js
│  │  │  │  │  │  └─ _error.js
│  │  │  │  │  ├─ react-refresh.js
│  │  │  │  │  └─ webpack.js
│  │  │  │  ├─ main-app.js
│  │  │  │  ├─ main.js
│  │  │  │  ├─ pages
│  │  │  │  │  ├─ _app.js
│  │  │  │  │  └─ _error.js
│  │  │  │  ├─ polyfills.js
│  │  │  │  ├─ react-refresh.js
│  │  │  │  ├─ webpack.js
│  │  │  │  └─ _error.js
│  │  │  ├─ css
│  │  │  │  └─ css-app_globals_css.css
│  │  │  ├─ development
│  │  │  │  ├─ _buildManifest.js
│  │  │  │  └─ _ssgManifest.js
│  │  │  └─ webpack
│  │  │     ├─ 184d0d7eadfe482d.webpack.hot-update.json
│  │  │     ├─ 1c21c5e0f35e737d.webpack.hot-update.json
│  │  │     ├─ 1dcc123a64c4693b.webpack.hot-update.json
│  │  │     ├─ 353aff7c689e829b.webpack.hot-update.json
│  │  │     ├─ 3569a1c71d22c56b.webpack.hot-update.json
│  │  │     ├─ 3b9d6d7a4b27f32b.webpack.hot-update.json
│  │  │     ├─ 48cddb81d961d75b.webpack.hot-update.json
│  │  │     ├─ 4cdc0f90ecd192a3.webpack.hot-update.json
│  │  │     ├─ 540f280d4f7349df.webpack.hot-update.json
│  │  │     ├─ 559dc492292222fe.webpack.hot-update.json
│  │  │     ├─ 59f908cd0427d818.webpack.hot-update.json
│  │  │     ├─ 61d26843510b1395.webpack.hot-update.json
│  │  │     ├─ 633457081244afec._.hot-update.json
│  │  │     ├─ 652432b15c5c6301.webpack.hot-update.json
│  │  │     ├─ 6feed4228e6600ec.webpack.hot-update.json
│  │  │     ├─ 7d56b39218cbc2f2.webpack.hot-update.json
│  │  │     ├─ 88b22f128d50dc28.webpack.hot-update.json
│  │  │     ├─ 897deeb31313c907.webpack.hot-update.json
│  │  │     ├─ 91b7803c7be58e08.webpack.hot-update.json
│  │  │     ├─ 9aa36da0466377f9.webpack.hot-update.json
│  │  │     ├─ 9d5a2dea3b71e418.webpack.hot-update.json
│  │  │     ├─ 9ebf6b9421a94129.webpack.hot-update.json
│  │  │     ├─ a0d350929dfc7748.webpack.hot-update.json
│  │  │     ├─ a324bf5abb3cb1d1.webpack.hot-update.json
│  │  │     ├─ app
│  │  │     │  ├─ layout.184d0d7eadfe482d.hot-update.js
│  │  │     │  ├─ layout.1c21c5e0f35e737d.hot-update.js
│  │  │     │  ├─ layout.3569a1c71d22c56b.hot-update.js
│  │  │     │  ├─ layout.3b9d6d7a4b27f32b.hot-update.js
│  │  │     │  ├─ layout.48cddb81d961d75b.hot-update.js
│  │  │     │  ├─ layout.540f280d4f7349df.hot-update.js
│  │  │     │  ├─ layout.559dc492292222fe.hot-update.js
│  │  │     │  ├─ layout.59f908cd0427d818.hot-update.js
│  │  │     │  ├─ layout.61d26843510b1395.hot-update.js
│  │  │     │  ├─ layout.6feed4228e6600ec.hot-update.js
│  │  │     │  ├─ layout.7d56b39218cbc2f2.hot-update.js
│  │  │     │  ├─ layout.88b22f128d50dc28.hot-update.js
│  │  │     │  ├─ layout.897deeb31313c907.hot-update.js
│  │  │     │  ├─ layout.91b7803c7be58e08.hot-update.js
│  │  │     │  ├─ layout.9aa36da0466377f9.hot-update.js
│  │  │     │  ├─ layout.9d5a2dea3b71e418.hot-update.js
│  │  │     │  ├─ layout.9ebf6b9421a94129.hot-update.js
│  │  │     │  ├─ layout.a0d350929dfc7748.hot-update.js
│  │  │     │  ├─ layout.a324bf5abb3cb1d1.hot-update.js
│  │  │     │  ├─ layout.b11e37b5038a8820.hot-update.js
│  │  │     │  ├─ layout.c73ab6344942d177.hot-update.js
│  │  │     │  ├─ layout.c873a35471528685.hot-update.js
│  │  │     │  ├─ layout.ce7cfd1ef05cf76f.hot-update.js
│  │  │     │  ├─ layout.d2f490c93581ed47.hot-update.js
│  │  │     │  ├─ layout.d385ac7f7d4edd71.hot-update.js
│  │  │     │  ├─ layout.f7181e6cd4d2daa8.hot-update.js
│  │  │     │  ├─ layout.f7898806b0655212.hot-update.js
│  │  │     │  ├─ layout.f902049bdcff5998.hot-update.js
│  │  │     │  ├─ layout.f99905932fb0edbd.hot-update.js
│  │  │     │  └─ upload
│  │  │     │     ├─ page.48cddb81d961d75b.hot-update.js
│  │  │     │     ├─ page.61d26843510b1395.hot-update.js
│  │  │     │     └─ page.c73ab6344942d177.hot-update.js
│  │  │     ├─ b11e37b5038a8820.webpack.hot-update.json
│  │  │     ├─ c73ab6344942d177.webpack.hot-update.json
│  │  │     ├─ c873a35471528685.webpack.hot-update.json
│  │  │     ├─ ce7cfd1ef05cf76f.webpack.hot-update.json
│  │  │     ├─ d2f490c93581ed47.webpack.hot-update.json
│  │  │     ├─ d385ac7f7d4edd71.webpack.hot-update.json
│  │  │     ├─ d494793b2799a2ea.webpack.hot-update.json
│  │  │     ├─ e527ac4e4e3e7af0.webpack.hot-update.json
│  │  │     ├─ f7181e6cd4d2daa8.webpack.hot-update.json
│  │  │     ├─ f7898806b0655212.webpack.hot-update.json
│  │  │     ├─ f902049bdcff5998.webpack.hot-update.json
│  │  │     ├─ f99905932fb0edbd.webpack.hot-update.json
│  │  │     ├─ fc02bf885fbea84f.webpack.hot-update.json
│  │  │     ├─ webpack.184d0d7eadfe482d.hot-update.js
│  │  │     ├─ webpack.1c21c5e0f35e737d.hot-update.js
│  │  │     ├─ webpack.1dcc123a64c4693b.hot-update.js
│  │  │     ├─ webpack.353aff7c689e829b.hot-update.js
│  │  │     ├─ webpack.3569a1c71d22c56b.hot-update.js
│  │  │     ├─ webpack.3b9d6d7a4b27f32b.hot-update.js
│  │  │     ├─ webpack.48cddb81d961d75b.hot-update.js
│  │  │     ├─ webpack.4cdc0f90ecd192a3.hot-update.js
│  │  │     ├─ webpack.540f280d4f7349df.hot-update.js
│  │  │     ├─ webpack.559dc492292222fe.hot-update.js
│  │  │     ├─ webpack.59f908cd0427d818.hot-update.js
│  │  │     ├─ webpack.61d26843510b1395.hot-update.js
│  │  │     ├─ webpack.652432b15c5c6301.hot-update.js
│  │  │     ├─ webpack.6feed4228e6600ec.hot-update.js
│  │  │     ├─ webpack.7d56b39218cbc2f2.hot-update.js
│  │  │     ├─ webpack.88b22f128d50dc28.hot-update.js
│  │  │     ├─ webpack.897deeb31313c907.hot-update.js
│  │  │     ├─ webpack.91b7803c7be58e08.hot-update.js
│  │  │     ├─ webpack.9aa36da0466377f9.hot-update.js
│  │  │     ├─ webpack.9d5a2dea3b71e418.hot-update.js
│  │  │     ├─ webpack.9ebf6b9421a94129.hot-update.js
│  │  │     ├─ webpack.a0d350929dfc7748.hot-update.js
│  │  │     ├─ webpack.a324bf5abb3cb1d1.hot-update.js
│  │  │     ├─ webpack.b11e37b5038a8820.hot-update.js
│  │  │     ├─ webpack.c73ab6344942d177.hot-update.js
│  │  │     ├─ webpack.c873a35471528685.hot-update.js
│  │  │     ├─ webpack.ce7cfd1ef05cf76f.hot-update.js
│  │  │     ├─ webpack.d2f490c93581ed47.hot-update.js
│  │  │     ├─ webpack.d385ac7f7d4edd71.hot-update.js
│  │  │     ├─ webpack.d494793b2799a2ea.hot-update.js
│  │  │     ├─ webpack.e527ac4e4e3e7af0.hot-update.js
│  │  │     ├─ webpack.f7181e6cd4d2daa8.hot-update.js
│  │  │     ├─ webpack.f7898806b0655212.hot-update.js
│  │  │     ├─ webpack.f902049bdcff5998.hot-update.js
│  │  │     ├─ webpack.f99905932fb0edbd.hot-update.js
│  │  │     └─ webpack.fc02bf885fbea84f.hot-update.js
│  │  ├─ trace
│  │  └─ types
│  │     ├─ app
│  │     │  ├─ layout.ts
│  │     │  └─ upload
│  │     │     └─ page.ts
│  │     └─ package.json
│  ├─ app
│  │  ├─ chat
│  │  │  └─ page.tsx
│  │  ├─ dashboard
│  │  │  └─ page.tsx
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  ├─ login
│  │  │  └─ page.tsx
│  │  ├─ page.tsx
│  │  ├─ portfolio
│  │  │  └─ page.tsx
│  │  ├─ risk
│  │  │  └─ page.tsx
│  │  ├─ transactions
│  │  │  └─ page.tsx
│  │  └─ upload
│  │     └─ page.tsx
│  ├─ components
│  │  └─ UserBlock.tsx
│  ├─ hooks
│  │  └─ useUser.ts
│  ├─ lib
│  │  ├─ api.ts
│  │  ├─ supabase.ts
│  │  └─ utils.ts
│  ├─ next-env.d.ts
│  ├─ next.config.js
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ postcss.config.js
│  ├─ tailwind.config.js
│  ├─ tsconfig.json
│  └─ types
│     └─ index.ts
└─ README.md

```