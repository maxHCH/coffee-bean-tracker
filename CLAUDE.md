# Coffee Bean Tracker — AI 協作說明

行動端優先的咖啡豆品飲筆記 App，記錄豆子、沖煮參數，並用 Claude 分析口味偏好。

## 技術棧

- **Nuxt 4**（`app/` 為 srcDir，`server/` 在專案根目錄）
- **Tailwind CSS v4**（透過 `@tailwindcss/vite` plugin + `app/assets/css/main.css` 的 `@import "tailwindcss"`）
- **Supabase**（`@nuxtjs/supabase` module：Auth + Postgres + Storage）
- **Claude API**（`@anthropic-ai/sdk`，model `claude-sonnet-4-6`，僅在 `server/api/ai/**` 使用）
- 部署：Vercel

## 專案結構

```
app/
  pages/        index / beans/[id] / beans/new / brews/new / insights
  components/   BeanCard / BrewCard / FlavorPicker / BrewParamForm
  composables/  useBeans / useBrews / useAI
  types/        Bean / Brew 介面（對應 DB schema）
  assets/css/   main.css（Tailwind 入口）
server/api/
  ai/brew-suggestion.post.ts   沖煮參數建議
  ai/taste-analysis.post.ts    口味偏好分析
  upload-image.post.ts         豆袋照片上傳 → Supabase Storage
supabase/migrations/           DB schema SQL
```

## 慣例

- DB 欄位用 `snake_case`，與 Supabase 一致；TS 介面直接對應（不做 camelCase 轉換）。
- 資料存取一律走 `composables/use*.ts`，RLS 會自動以登入者過濾，故 client 端查詢不需手動加 `user_id` 篩選；新增資料時才補上 `user_id`。
- Claude API key 僅透過 `runtimeConfig.anthropicApiKey`（server-only），**絕不**暴露給 client。

## 設定備忘

- Auth 已接入：`nuxt.config.ts` 設定 `redirectOptions`（未登入導向 `/login`，OAuth/magic-link 落在 `/confirm`）。
- DB schema 與 storage 皆有 migration：`0001_init.sql`（beans/brews + RLS）、`0002_storage.sql`（`bean-images` bucket + 政策）。在 Supabase SQL Editor 依序執行。
- Supabase 型別手寫於 `app/types/database.types.ts`（schema 變動後請同步，或用 `supabase gen types` 重產）。
- 環境變數見 `.env.example`（`SUPABASE_URL` / `SUPABASE_KEY` / `ANTHROPIC_API_KEY`）。

## 開發

```bash
npm run dev      # 本機開發
npm run build    # 正式建置
```

## 目前進度

Phase 1 完成：豆子 CRUD（新增/編輯共用 `BeanForm`、含照片上傳）、詳情頁（完整資訊、標記已喝完、刪除、AI 沖煮建議）、沖煮紀錄表單（手法/時間齊全）、口味洞察頁（串接 `taste-analysis`）、Auth（login/confirm）皆可運作。`npm run build` 與 `nuxi typecheck` 皆通過。

下一步（Phase 2 候選）：沖煮紀錄的編輯/刪除 UI、洞察頁統計圖表、首頁搜尋/篩選、PWA 與離線。
