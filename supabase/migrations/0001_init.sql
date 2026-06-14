-- Coffee Bean Tracker — 初始 schema
-- 在 Supabase Dashboard 的 SQL Editor 執行，或使用 supabase CLI migrate。

-- ─────────────────────────────────────────────
-- beans 表 — 豆子資料庫
-- ─────────────────────────────────────────────
create table if not exists beans (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users not null,
  brand       text not null,          -- 品牌名，e.g. "Blue Bottle"
  name        text not null,          -- 豆名，e.g. "Bella Donovan"
  origin      text,                   -- 產區
  process     text,                   -- 處理法（水洗 / 日曬 / 蜜處理）
  roast_level text default '淺焙',    -- 烘焙度
  roast_date  date,                   -- 烘焙日期
  buy_date    date,                   -- 購買日期
  price       numeric,                -- 購買價格
  source      text,                   -- 購買來源
  flavor_tags text[],                 -- 風味標籤陣列
  image_url   text,                   -- 豆袋照片（Supabase Storage）
  is_finished boolean default false,  -- 是否喝完
  notes       text,                   -- 自由備註
  created_at  timestamptz default now()
);

alter table beans enable row level security;

drop policy if exists "user owns beans" on beans;
create policy "user owns beans" on beans
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- brews 表 — 沖煮紀錄
-- ─────────────────────────────────────────────
create table if not exists brews (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references auth.users not null,
  bean_id      uuid references beans(id) on delete cascade,
  brewed_at    timestamptz default now(),
  water_temp   numeric,               -- 水溫 (°C)
  ratio        text,                  -- 水粉比，e.g. "1:15"
  grind_size   text,                  -- 研磨度，e.g. "中細 #18"
  brew_time    interval,              -- 總沖煮時間
  coffee_dose  numeric,               -- 粉量 (g)
  water_amount numeric,               -- 用水量 (ml)
  method       text default '手沖',   -- 沖煮手法
  bloom_time   integer,               -- 燜蒸時間 (秒)
  rating       numeric check (rating >= 1 and rating <= 5),
  flavor_notes text,                  -- 風味感受自由輸入
  created_at   timestamptz default now()
);

alter table brews enable row level security;

drop policy if exists "user owns brews" on brews;
create policy "user owns brews" on brews
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- 索引
-- ─────────────────────────────────────────────
create index if not exists beans_user_finished_idx on beans (user_id, is_finished);
create index if not exists brews_bean_idx on brews (bean_id);
create index if not exists brews_user_brewed_idx on brews (user_id, brewed_at desc);
