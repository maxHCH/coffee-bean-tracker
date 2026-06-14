-- Coffee Bean Tracker — 豆袋照片儲存
-- 建立 bean-images bucket 並設定政策（在 Supabase SQL Editor 執行）。

-- ─────────────────────────────────────────────
-- bucket — 公開讀取（豆卡需直接顯示圖片）
-- ─────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('bean-images', 'bean-images', true)
on conflict (id) do nothing;

-- ─────────────────────────────────────────────
-- 政策 — 任何人可讀；僅登入者可上傳/更新/刪除
-- ─────────────────────────────────────────────
drop policy if exists "bean-images public read" on storage.objects;
create policy "bean-images public read" on storage.objects
  for select using (bucket_id = 'bean-images');

drop policy if exists "bean-images authenticated insert" on storage.objects;
create policy "bean-images authenticated insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'bean-images');

drop policy if exists "bean-images authenticated update" on storage.objects;
create policy "bean-images authenticated update" on storage.objects
  for update to authenticated
  using (bucket_id = 'bean-images');

drop policy if exists "bean-images authenticated delete" on storage.objects;
create policy "bean-images authenticated delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'bean-images');
