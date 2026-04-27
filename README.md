
```
trade
├─ backend
│  ├─ current-upload.d.ts
│  ├─ current-upload.js
│  ├─ current-upload.js.map
│  ├─ get-db.d.ts
│  ├─ get-db.js
│  ├─ get-db.js.map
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
│  ├─ test-extract.d.ts
│  ├─ test-extract.js
│  ├─ test-extract.js.map
│  ├─ test-parse.d.ts
│  ├─ test-parse.js
│  ├─ test-parse.js.map
│  ├─ test-pdf.d.ts
│  ├─ test-pdf.js
│  ├─ test-pdf.js.map
│  ├─ test-regex.d.ts
│  ├─ test-regex.js
│  ├─ test-regex.js.map
│  ├─ test-regex2.d.ts
│  ├─ test-regex2.js
│  ├─ test-regex2.js.map
│  ├─ tsconfig.json
│  └─ tsconfig.tsbuildinfo
├─ frontend
│  ├─ .next
│  │  ├─ app-build-manifest.json
│  │  ├─ build-manifest.json
│  │  ├─ cache
│  │  │  ├─ .tsbuildinfo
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
│  │  │     │  ├─ 13.pack.gz
│  │  │     │  ├─ 14.pack.gz
│  │  │     │  ├─ 15.pack.gz
│  │  │     │  ├─ 16.pack.gz
│  │  │     │  ├─ 17.pack.gz
│  │  │     │  ├─ 18.pack.gz
│  │  │     │  ├─ 19.pack.gz
│  │  │     │  ├─ 2.pack.gz
│  │  │     │  ├─ 20.pack.gz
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
│  │  │     ├─ client-production
│  │  │     │  ├─ 0.pack
│  │  │     │  └─ index.pack
│  │  │     ├─ edge-server-production
│  │  │     │  ├─ 0.pack
│  │  │     │  └─ index.pack
│  │  │     ├─ server-development
│  │  │     │  ├─ 0.pack.gz
│  │  │     │  ├─ 1.pack.gz
│  │  │     │  ├─ 10.pack.gz
│  │  │     │  ├─ 11.pack.gz
│  │  │     │  ├─ 12.pack.gz
│  │  │     │  ├─ 13.pack.gz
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
│  │  │     └─ server-production
│  │  │        ├─ 0.pack
│  │  │        └─ index.pack
│  │  ├─ fallback-build-manifest.json
│  │  ├─ package.json
│  │  ├─ react-loadable-manifest.json
│  │  ├─ server
│  │  │  ├─ app
│  │  │  │  ├─ dashboard
│  │  │  │  │  ├─ page.js
│  │  │  │  │  └─ page_client-reference-manifest.js
│  │  │  │  ├─ login
│  │  │  │  │  ├─ page.js
│  │  │  │  │  └─ page_client-reference-manifest.js
│  │  │  │  ├─ page.js
│  │  │  │  ├─ page_client-reference-manifest.js
│  │  │  │  ├─ transactions
│  │  │  │  │  ├─ page.js
│  │  │  │  │  └─ page_client-reference-manifest.js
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
│  │  │  │  ├─ @babel.js
│  │  │  │  ├─ @supabase.js
│  │  │  │  ├─ @swc.js
│  │  │  │  ├─ clsx.js
│  │  │  │  ├─ cookie.js
│  │  │  │  ├─ d3-array.js
│  │  │  │  ├─ d3-color.js
│  │  │  │  ├─ d3-format.js
│  │  │  │  ├─ d3-interpolate.js
│  │  │  │  ├─ d3-path.js
│  │  │  │  ├─ d3-scale.js
│  │  │  │  ├─ d3-shape.js
│  │  │  │  ├─ d3-time-format.js
│  │  │  │  ├─ d3-time.js
│  │  │  │  ├─ decimal.js-light.js
│  │  │  │  ├─ eventemitter3.js
│  │  │  │  ├─ fast-equals.js
│  │  │  │  ├─ iceberg-js.js
│  │  │  │  ├─ internmap.js
│  │  │  │  ├─ lodash.js
│  │  │  │  ├─ next.js
│  │  │  │  ├─ object-assign.js
│  │  │  │  ├─ prop-types.js
│  │  │  │  ├─ ramda.js
│  │  │  │  ├─ react-is.js
│  │  │  │  ├─ react-smooth.js
│  │  │  │  ├─ react-transition-group.js
│  │  │  │  ├─ recharts-scale.js
│  │  │  │  ├─ recharts.js
│  │  │  │  ├─ tiny-invariant.js
│  │  │  │  ├─ tslib.js
│  │  │  │  └─ victory-vendor.js
│  │  │  ├─ webpack-runtime.js
│  │  │  └─ _error.js
│  │  ├─ static
│  │  │  ├─ chunks
│  │  │  │  ├─ app
│  │  │  │  │  ├─ dashboard
│  │  │  │  │  │  └─ page.js
│  │  │  │  │  ├─ layout.js
│  │  │  │  │  ├─ login
│  │  │  │  │  │  └─ page.js
│  │  │  │  │  ├─ page.js
│  │  │  │  │  ├─ transactions
│  │  │  │  │  │  └─ page.js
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
│  │  │     ├─ 08b8bdd61da27971.webpack.hot-update.json
│  │  │     ├─ 129cb5f08119a6f5.webpack.hot-update.json
│  │  │     ├─ 17afaf002f2465f1.webpack.hot-update.json
│  │  │     ├─ 20b69b6b0d775992.webpack.hot-update.json
│  │  │     ├─ 47096e90eea985f3.webpack.hot-update.json
│  │  │     ├─ 633457081244afec._.hot-update.json
│  │  │     ├─ 63b2230bdb713779.webpack.hot-update.json
│  │  │     ├─ 7012ec5b2f87b2c3.webpack.hot-update.json
│  │  │     ├─ 729d1d17fb49c564.webpack.hot-update.json
│  │  │     ├─ 82d175a28bf409a7.webpack.hot-update.json
│  │  │     ├─ 8b10f78c937ad6a3.webpack.hot-update.json
│  │  │     ├─ 8f0341ba53cacaaa.webpack.hot-update.json
│  │  │     ├─ 92d8dfc01d731eb6.webpack.hot-update.json
│  │  │     ├─ a620080d2829f3da.webpack.hot-update.json
│  │  │     ├─ app
│  │  │     │  ├─ dashboard
│  │  │     │  │  ├─ page.729d1d17fb49c564.hot-update.js
│  │  │     │  │  ├─ page.8f0341ba53cacaaa.hot-update.js
│  │  │     │  │  ├─ page.a620080d2829f3da.hot-update.js
│  │  │     │  │  ├─ page.d3e4f2a73ee5e2a0.hot-update.js
│  │  │     │  │  └─ page.ff91684dcf60c209.hot-update.js
│  │  │     │  ├─ layout.129cb5f08119a6f5.hot-update.js
│  │  │     │  ├─ layout.20b69b6b0d775992.hot-update.js
│  │  │     │  ├─ layout.47096e90eea985f3.hot-update.js
│  │  │     │  ├─ layout.63b2230bdb713779.hot-update.js
│  │  │     │  ├─ layout.729d1d17fb49c564.hot-update.js
│  │  │     │  ├─ layout.82d175a28bf409a7.hot-update.js
│  │  │     │  ├─ layout.d3e4f2a73ee5e2a0.hot-update.js
│  │  │     │  ├─ layout.ff91684dcf60c209.hot-update.js
│  │  │     │  ├─ login
│  │  │     │  │  ├─ page.20b69b6b0d775992.hot-update.js
│  │  │     │  │  └─ page.82d175a28bf409a7.hot-update.js
│  │  │     │  ├─ transactions
│  │  │     │  │  └─ page.d3e4f2a73ee5e2a0.hot-update.js
│  │  │     │  └─ upload
│  │  │     │     ├─ page.8f0341ba53cacaaa.hot-update.js
│  │  │     │     └─ page.d3e4f2a73ee5e2a0.hot-update.js
│  │  │     ├─ d3e4f2a73ee5e2a0.webpack.hot-update.json
│  │  │     ├─ f4a9118d0f99f9e8.webpack.hot-update.json
│  │  │     ├─ ff91684dcf60c209.webpack.hot-update.json
│  │  │     ├─ webpack.08b8bdd61da27971.hot-update.js
│  │  │     ├─ webpack.129cb5f08119a6f5.hot-update.js
│  │  │     ├─ webpack.17afaf002f2465f1.hot-update.js
│  │  │     ├─ webpack.20b69b6b0d775992.hot-update.js
│  │  │     ├─ webpack.47096e90eea985f3.hot-update.js
│  │  │     ├─ webpack.63b2230bdb713779.hot-update.js
│  │  │     ├─ webpack.7012ec5b2f87b2c3.hot-update.js
│  │  │     ├─ webpack.729d1d17fb49c564.hot-update.js
│  │  │     ├─ webpack.82d175a28bf409a7.hot-update.js
│  │  │     ├─ webpack.8b10f78c937ad6a3.hot-update.js
│  │  │     ├─ webpack.8f0341ba53cacaaa.hot-update.js
│  │  │     ├─ webpack.92d8dfc01d731eb6.hot-update.js
│  │  │     ├─ webpack.a620080d2829f3da.hot-update.js
│  │  │     ├─ webpack.d3e4f2a73ee5e2a0.hot-update.js
│  │  │     ├─ webpack.f4a9118d0f99f9e8.hot-update.js
│  │  │     └─ webpack.ff91684dcf60c209.hot-update.js
│  │  ├─ trace
│  │  └─ types
│  │     ├─ app
│  │     │  ├─ dashboard
│  │     │  │  └─ page.ts
│  │     │  ├─ layout.ts
│  │     │  ├─ login
│  │     │  │  └─ page.ts
│  │     │  ├─ page.ts
│  │     │  ├─ transactions
│  │     │  │  └─ page.ts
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
│  │  ├─ AppShell.tsx
│  │  ├─ DemoProvider.tsx
│  │  └─ UserBlock.tsx
│  ├─ data
│  │  └─ demoData.ts
│  ├─ global.d.ts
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