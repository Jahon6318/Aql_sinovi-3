-- Reyting uchun kunlik va haftalik ustunlar
-- Supabase Dashboard → SQL Editor ga yopishtirib Run qiling

ALTER TABLE leaderboard
  ADD COLUMN IF NOT EXISTS daily_xp integer DEFAULT 0,
  ADD COLUMN IF NOT EXISTS daily_date date,
  ADD COLUMN IF NOT EXISTS weekly_xp integer DEFAULT 0,
  ADD COLUMN IF NOT EXISTS week_start date;

-- Indekslar (tezlik uchun)
CREATE INDEX IF NOT EXISTS idx_leaderboard_daily ON leaderboard (daily_date, daily_xp DESC);
CREATE INDEX IF NOT EXISTS idx_leaderboard_weekly ON leaderboard (week_start, weekly_xp DESC);
