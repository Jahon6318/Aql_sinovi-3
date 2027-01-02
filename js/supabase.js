// Supabase client for real leaderboard (with basic anti-cheat)

const SUPABASE_URL = 'https://dnzxxtvxhvmgystaydtc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_cXWFP0P-C9q53-lpx3bBwA_nVmwrQRk';

const headers = {
  'apikey': SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation',
};

// Bir chaqiruvda maksimal XP oshishi (oddiy aldashni to'xtatadi)
const MAX_XP_DELTA = 250;
const MAX_NEW_USER_XP = 200;

export async function fetchLeaderboard(limit = 20) {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/leaderboard?select=name,xp,telegram_id,username&order=xp.desc&limit=${limit}`,
      { headers }
    );
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function upsertScore(name, xp, telegramId = null, username = null) {
  if (!name || xp == null || xp < 0) return;

  try {
    let existing = null;

    // Avval Telegram ID bo'yicha qidir (bir odam = bitta qator)
    if (telegramId) {
      const byTg = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?telegram_id=eq.${telegramId}&select=id,xp,name`,
        { headers }
      );
      const rows = await byTg.json();
      if (rows && rows.length > 0) existing = rows[0];
    }

    // Agar topilmasa, ism bo'yicha
    if (!existing) {
      const byName = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?name=eq.${encodeURIComponent(name)}&select=id,xp,name`,
        { headers }
      );
      const rows = await byName.json();
      if (rows && rows.length > 0) existing = rows[0];
    }

    const payload = { xp, name };
    if (telegramId) payload.telegram_id = telegramId;
    if (username) payload.username = username;

    if (existing) {
      const oldXp = existing.xp || 0;
      const delta = xp - oldXp;

      // Juda katta sakrashni kesib tashlaymiz
      if (delta > MAX_XP_DELTA) {
        payload.xp = oldXp + MAX_XP_DELTA;
      } else if (delta <= 0) {
        // Pasayish yoki teng — faqat telegram/username yangilansin
        if (!telegramId && !username) return;
        delete payload.xp;
      }

      await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?id=eq.${existing.id}`,
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify(payload),
        }
      );
    } else {
      // Yangi foydalanuvchi — birinchi XP ni cheklaymiz
      payload.xp = Math.min(xp, MAX_NEW_USER_XP);
      await fetch(`${SUPABASE_URL}/rest/v1/leaderboard`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
    }
  } catch (e) {
    console.warn('Leaderboard update failed', e);
  }
}
