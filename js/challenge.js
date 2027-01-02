// Do'stlar bilan bellashuv — Telegram Mini App havolasi

const PENDING_KEY = 'miya_pending_challenge';
const BOT = 'AqlSinovi_bot';

function toB64(str) {
  try {
    return btoa(unescape(encodeURIComponent(str)))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  } catch {
    return 'RA';
  }
}

function fromB64(s) {
  try {
    let t = String(s).replace(/-/g, '+').replace(/_/g, '/');
    while (t.length % 4) t += '=';
    return decodeURIComponent(escape(atob(t)));
  } catch {
    return '';
  }
}

function parseParam(param) {
  if (!param || !param.startsWith('c_')) return null;
  const parts = param.split('_');
  if (parts.length < 4) return null;
  const gameId = parts[1];
  const score = Number(parts[2]);
  const name = fromB64(parts.slice(3).join('_')).slice(0, 28) || 'Do‘st';
  if (!gameId || !Number.isFinite(score) || score < 0) return null;
  return { gameId, name, score: Math.round(score), tid: null };
}

export function parseChallengeFromUrl() {
  try {
    const start = window.Telegram?.WebApp?.initDataUnsafe?.start_param;
    const fromTg = parseParam(start);
    if (fromTg) return fromTg;

    const p = new URLSearchParams(location.search);
    const gameId = p.get('c');
    const name = p.get('n');
    const score = Number(p.get('s'));
    if (!gameId || !name || !Number.isFinite(score) || score < 0) return null;
    return {
      gameId,
      name: decodeURIComponent(name).slice(0, 28),
      score: Math.round(score),
      tid: p.get('t') || null,
    };
  } catch {
    return null;
  }
}

export function savePending(ch) {
  try { sessionStorage.setItem(PENDING_KEY, JSON.stringify(ch)); } catch {}
}

export function getPending() {
  try { return JSON.parse(sessionStorage.getItem(PENDING_KEY) || 'null'); } catch { return null; }
}

export function clearPending() {
  try { sessionStorage.removeItem(PENDING_KEY); } catch {}
}

export function buildChallengeLink(gameId, score, name) {
  const slug = toB64(String(name || 'Do‘st').slice(0, 24));
  let param = `c_${gameId}_${Math.round(score)}_${slug}`;
  if (param.length > 64) param = param.slice(0, 64);
  return `https://t.me/${BOT}?startapp=${encodeURIComponent(param)}`;
}

export function challengeInviteText(gameTitle, name, score) {
  return `${name} sizni «${gameTitle}» o‘yinida chaqirdi!\nUning balli: ${score}\nYenga olasizmi? 🧠🔥`;
}

export function challengeResultText(gameTitle, myName, myScore, oppName, oppScore) {
  const won = myScore > oppScore;
  const tie = myScore === oppScore;
  const line = tie ? 'Durrang!' : won ? 'Men yutdim!' : 'Siz yutdingiz!';
  return `Miya Sinovi — ${gameTitle}\n${line}\n${myName}: ${myScore}  vs  ${oppName}: ${oppScore}`;
}
