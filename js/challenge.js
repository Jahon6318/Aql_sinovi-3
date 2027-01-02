// Do'stlar bilan bellashuv (havola orqali)

const PENDING_KEY = 'miya_pending_challenge';

export function parseChallengeFromUrl() {
  try {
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

export function buildChallengeLink(gameId, score, name, tid) {
  const u = new URL(location.origin + location.pathname);
  u.searchParams.set('c', gameId);
  u.searchParams.set('n', name);
  u.searchParams.set('s', String(Math.round(score)));
  if (tid) u.searchParams.set('t', String(tid));
  return u.toString();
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
