// Supabase client for real leaderboard (with basic anti-cheat + periods)

const SUPABASE_URL = 'https://dnzxxtvxhvmgystaydtc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_cXWFP0P-C9q53-lpx3bBwA_nVmwrQRk';

const headers = {
  'apikey': SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation',
};

const MAX_XP_DELTA = 250;
const MAX_NEW_USER_XP = 200;

export async function fetchLeaderboard(limit = 20, period = 'all') {
  try {
    let orderField = 'xp';
    let extra = '';
    if (period === 'daily') {
      orderField = 'daily_xp';
      extra = `&daily_date=eq.${new Date().toISOString().slice(0, 10)}`;
    } else if (period === 'weekly') {
      orderField = 'weekly_xp';
      // week filter is applied client-side if needed
    }
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/leaderboard?select=name,xp,daily_xp,weekly_xp,daily_date,week_start,telegram_id,username&order=${orderField}.desc&limit=${limit}${extra}`,
      { headers }
    );
    if (!res.ok) {
      // Columns may not exist yet — fall back to permanent
      const fallback = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?select=name,xp,telegram_id,username&order=xp.desc&limit=${limit}`,
        { headers }
      );
      if (!fallback.ok) return [];
      const rows = await fallback.json();
      return Array.isArray(rows) ? rows.filter(r => r.name && !String(r.name).startsWith('_')) : [];
    }
    return await res.json();
  } catch {
    return [];
  }
}

export async function upsertScore(name, xp, telegramId = null, username = null, periods = null) {
  if (!name || xp == null || xp < 0) return;

  try {
    let existing = null;

    if (telegramId) {
      const byTg = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?telegram_id=eq.${telegramId}&select=id,xp,name,daily_xp,weekly_xp,daily_date,week_start`,
        { headers }
      );
      const rows = await byTg.json();
      if (Array.isArray(rows) && rows.length > 0) existing = rows[0];
    }

    if (!existing) {
      const byName = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?name=eq.${encodeURIComponent(name)}&select=id,xp,name,daily_xp,weekly_xp,daily_date,week_start&order=xp.desc`,
        { headers }
      );
      const rows = await byName.json();
      if (Array.isArray(rows) && rows.length > 0) existing = rows[0];
    }

    const payload = { xp, name };
    if (telegramId) payload.telegram_id = telegramId;
    if (username) payload.username = username;

    // Period scores (only if caller provided them)
    if (periods) {
      payload.daily_xp = periods.daily || 0;
      payload.daily_date = periods.today;
      payload.weekly_xp = periods.weekly || 0;
      payload.week_start = periods.weekStart;
    }

    if (existing) {
      const oldXp = existing.xp || 0;
      const delta = xp - oldXp;

      if (delta > MAX_XP_DELTA) {
        payload.xp = oldXp + MAX_XP_DELTA;
      } else if (delta <= 0) {
        if (!telegramId && !username && !periods) return;
        delete payload.xp;
      }

      // Kunlik/haftalik doimiydan oshmasin
      const finalXp = payload.xp != null ? payload.xp : oldXp;
      if (payload.daily_xp != null) payload.daily_xp = Math.min(payload.daily_xp, finalXp);
      if (payload.weekly_xp != null) payload.weekly_xp = Math.min(payload.weekly_xp, finalXp);

      // Reset daily/weekly if the date changed on server
      if (periods && existing.daily_date && existing.daily_date !== periods.today) {
        payload.daily_xp = periods.daily || 0;
      }
      if (periods && existing.week_start && existing.week_start !== periods.weekStart) {
        payload.weekly_xp = periods.weekly || 0;
      }

      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?id=eq.${existing.id}`,
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify(payload),
        }
      );
      // If period columns don't exist yet, retry without them
      if (!res.ok && periods) {
        delete payload.daily_xp;
        delete payload.daily_date;
        delete payload.weekly_xp;
        delete payload.week_start;
        await fetch(
          `${SUPABASE_URL}/rest/v1/leaderboard?id=eq.${existing.id}`,
          { method: 'PATCH', headers, body: JSON.stringify(payload) }
        );
      }
    } else {
      payload.xp = Math.min(xp, MAX_NEW_USER_XP);
      const res = await fetch(`${SUPABASE_URL}/rest/v1/leaderboard`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
      if (!res.ok && periods) {
        delete payload.daily_xp;
        delete payload.daily_date;
        delete payload.weekly_xp;
        delete payload.week_start;
        await fetch(`${SUPABASE_URL}/rest/v1/leaderboard`, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
        });
      }
    }
  } catch (e) {
    console.warn('Leaderboard update failed', e);
  }
}
