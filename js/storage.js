// Local persistence v2.0 for scores, streaks, Brain Age, EQ, leagues, achievements & settings

const STORAGE_KEY = 'miya_sinovi_v1';

export const GAME_IDS = [
  'calc', 'memory', 'attention', 'visual', 'reaction',
  'pairs', 'anagram', 'schulte', 'flanker', 'flycatcher', 'rabbitpath', 'mimic', 'cubes',
];

export const CATEGORY_MAP = {
  calc: 'calc',
  memory: 'memory',
  pairs: 'memory',
  anagram: 'logic',
  attention: 'attention',
  schulte: 'attention',
  visual: 'visual',
  reaction: 'reaction',
  flanker: 'reaction',
  flycatcher: 'attention',
  rabbitpath: 'memory',
  mimic: 'logic',
  cubes: 'logic',
};

export const CATEGORIES = [
  { id: 'all', label: 'Barchasi', short: 'Barchasi', color: '#4F46E5' },
  { id: 'calc', label: 'Hisob-kitob', short: 'Hisob', color: '#F59E0B' },
  { id: 'memory', label: 'Xotira', short: 'Xotira', color: '#3B82F6' },
  { id: 'logic', label: 'Mantiq', short: 'Mantiq', color: '#8B5CF6' },
  { id: 'attention', label: 'Diqqat', short: 'Diqqat', color: '#10B981' },
  { id: 'visual', label: 'Vizual', short: 'Vizual', color: '#06B6D4' },
  { id: 'reaction', label: 'Reaksiya', short: 'Reaksiya', color: '#F43F5E' },
];

export const CORE_RADAR_CATEGORIES = CATEGORIES.slice(1);

export const RANKS = [
  { minXp: 0, title: 'Yangi boshlovchi', league: 'Bronza' },
  { minXp: 300, title: 'Qiziquvchan', league: 'Bronza' },
  { minXp: 800, title: 'Zukko', league: 'Kumush' },
  { minXp: 1600, title: 'Bilimdon', league: 'Oltin' },
  { minXp: 2800, title: 'Strateg', league: 'Platina' },
  { minXp: 4500, title: 'Daho', league: 'Olmos' },
  { minXp: 7000, title: 'Afsona', league: 'Afsona' },
];

export const ACHIEVEMENTS = [
  { id: 'first_game', icon: '★', title: 'Birinchi qadam', desc: 'Istalgan mashqni yakunlang' },
  { id: 'try_all', icon: '◈', title: 'Har tomonlama', desc: '6 ta asosiy mashqni sinang' },
  { id: 'try_ten', icon: '🎯', title: 'To‘liq kolleksiya', desc: 'Barcha 10 ta mini-o‘yinni o‘ynang' },
  { id: 'combo_8', icon: '⚡', title: 'Tezkor aql', desc: '8× kombo seriyasiga erishing' },
  { id: 'streak_3', icon: '🔥', title: 'Barqarorlik', desc: '3 kun ketma-ket mashq qiling' },
  { id: 'streak_7', icon: '🏅', title: 'Temir intizom', desc: '7 kun ketma-ket mashq qiling' },
  { id: 'daily_done', icon: '☀', title: 'Kunlik g‘olib', desc: 'Kunlik mashg‘ulotni tugating' },
  { id: 'brain_test', icon: '🧠', title: 'Miya yoshi', desc: 'To‘liq Miya Testini topshiring' },
  { id: 'stress_ok', icon: '🛡', title: 'Temir asab', desc: 'Stress Testida 60%+ oling' },
  { id: 'eq_done', icon: '💜', title: 'EQ ustasi', desc: 'EQ Testini yakunlang' },
  { id: 'pairs_win', icon: '🃏', title: 'Juftlik qiroli', desc: 'Juftini Top da 500+ ball oling' },
  { id: 'anagram_win', icon: '🔤', title: 'So‘z zargari', desc: 'So‘z Anagrammada 450+ ball oling' },
  { id: 'schulte_win', icon: '🔢', title: 'Shulte chempioni', desc: 'Raqam Tartibida 500+ ball oling' },
  { id: 'high_power', icon: '👑', title: 'Miya ustasi', desc: '1500+ XP to‘plang' },
];

export const DAILY_REWARDS = [30, 45, 60, 80, 100, 125, 160];

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayKey(d);
}

export function weekStartKey(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay(); // 0 = Sunday
  const diff = day === 0 ? 6 : day - 1; // Monday
  d.setDate(d.getDate() - diff);
  return todayKey(d);
}

export function getPeriodXp() {
  const today = todayKey();
  const weekStart = weekStartKey();
  const daily = (state.dailyLog && state.dailyLog[today] && state.dailyLog[today].xp) || 0;
  let weekly = 0;
  if (state.dailyLog) {
    Object.keys(state.dailyLog).forEach((k) => {
      if (k >= weekStart) weekly += state.dailyLog[k].xp || 0;
    });
  }
  return { daily, weekly, today, weekStart };
}

function defaultBestScores() {
  const map = {};
  GAME_IDS.forEach((id) => { map[id] = 0; });
  return map;
}

function defaultState() {
  return {
    playerName: '',
    xp: 0,
    gamesPlayed: 0,
    streak: 0,
    lastPlayDate: null,
    dailyCompletedDate: null,
    dailyScore: 0,
    lastClaimedRewardDate: null,
    rewardDayIndex: 0,
    brainAge: null,
    bestBrainPct: null,
    bestStress: 0,
    bestEq: null,
    brainTestDate: null,
    stressTestDate: null,
    eqTestDate: null,
    eqProfile: null,
    maxComboEver: 0,
    bestScores: defaultBestScores(),
    invitedFriends: 0,
    unlockedGames: {},
    categoryPower: {
      calc: 0,
      memory: 0,
      logic: 0,
      attention: 0,
      visual: 0,
      reaction: 0,
    },
    recentRuns: [], // [{ gameId, title, score, accuracy, date }]
    dailyLog: {},
    achievements: [],
    settings: {
      sound: true,
      haptics: true,
      theme: 'auto',
      difficulty: 'medium',
    },
  };
}

let state = loadState();

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      bestScores: { ...base.bestScores, ...(parsed.bestScores || {}) },
      invitedFriends: parsed.invitedFriends || 0,
      unlockedGames: {
        ...(parsed.unlockedGames || {}),
        ...((parsed.invitedFriends || 0) > 0 ? { flycatcher: true } : {}),
      },
      categoryPower: { ...base.categoryPower, ...(parsed.categoryPower || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) },
      recentRuns: Array.isArray(parsed.recentRuns) ? parsed.recentRuns : [],
      dailyLog: parsed.dailyLog || {},
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
    };
  } catch {
    return defaultState();
  }
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

export function getState() {
  return state;
}

export function resetState() {
  const keepName = state.playerName;
  const keepTheme = state.settings.theme;
  state = defaultState();
  state.playerName = keepName;
  state.settings.theme = keepTheme;
  saveState();
  return state;
}

export function updateSettings(partial) {
  state.settings = { ...state.settings, ...partial };
  saveState();
}

export function setPlayerName(name) {
  state.playerName = String(name || '').trim().slice(0, 28);
  saveState();
}

export function getRank(xp = state.xp) {
  let current = RANKS[0];
  let next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  return { current, next };
}

export function getBrainPower() {
  const ids = CORE_RADAR_CATEGORIES.map((c) => c.id);
  const sum = ids.reduce((a, id) => a + (state.categoryPower[id] || 0), 0);
  return Math.round(sum / ids.length);
}

export function getWeakestCategory() {
  const ids = CORE_RADAR_CATEGORIES.map((c) => c.id);
  const played = ids.filter((id) => state.categoryPower[id] > 0);
  if (played.length < 2) {
    return ids.find((id) => !state.categoryPower[id]) || 'calc';
  }
  return ids.reduce((weakest, id) =>
    (state.categoryPower[id] || 0) < (state.categoryPower[weakest] || 0) ? id : weakest,
    ids[0]
  );
}

export function getDailyGamesSeeded(dateStr = todayKey()) {
  // Qulfli o'yinlarsiz, sana bo'yicha har kuni boshqa 3 ta
  const locked = new Set(['flycatcher', 'mimic', 'rabbitpath']);
  const pool = GAME_IDS.filter((id) => !locked.has(id));
  let seed = 0;
  for (let i = 0; i < dateStr.length; i++) {
    seed = (seed * 33 + dateStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, 3);
}

export function canClaimDailyReward() {
  return state.lastClaimedRewardDate !== todayKey();
}

export function claimDailyReward() {
  const t = todayKey();
  if (state.lastClaimedRewardDate === t) return { ok: false, xp: 0, day: state.rewardDayIndex };
  const idx = state.rewardDayIndex % DAILY_REWARDS.length;
  const reward = DAILY_REWARDS[idx];
  state.lastClaimedRewardDate = t;
  state.rewardDayIndex = (idx + 1) % DAILY_REWARDS.length;
  state.xp += reward;
  if (!state.dailyLog[t]) state.dailyLog[t] = { games: 0, xp: 0 };
  state.dailyLog[t].xp += reward;
  saveState();
  return { ok: true, xp: reward, day: idx + 1 };
}

function touchStreakAndLog(xpEarned) {
  const t = todayKey();
  if (state.lastPlayDate !== t) {
    if (state.lastPlayDate === yesterdayKey()) {
      state.streak = (state.streak || 0) + 1;
    } else {
      state.streak = 1;
    }
    state.lastPlayDate = t;
  }
  if (!state.dailyLog[t]) state.dailyLog[t] = { games: 0, xp: 0 };
  state.dailyLog[t].games += 1;
  state.dailyLog[t].xp += xpEarned;
}

function unlockAchievement(id, newlyUnlocked) {
  if (!state.achievements.includes(id)) {
    state.achievements.push(id);
    newlyUnlocked.push(id);
  }
}

function checkGeneralAchievements(newlyUnlocked) {
  const core6 = ['calc', 'memory', 'logic', 'attention', 'visual', 'reaction'];
  if (state.gamesPlayed >= 1) unlockAchievement('first_game', newlyUnlocked);
  if (core6.every((id) => state.bestScores[id] > 0)) unlockAchievement('try_all', newlyUnlocked);
  if (GAME_IDS.every((id) => state.bestScores[id] > 0)) unlockAchievement('try_ten', newlyUnlocked);
  if (state.maxComboEver >= 8) unlockAchievement('combo_8', newlyUnlocked);
  if (state.streak >= 3) unlockAchievement('streak_3', newlyUnlocked);
  if (state.streak >= 7) unlockAchievement('streak_7', newlyUnlocked);
  if (state.dailyCompletedDate) unlockAchievement('daily_done', newlyUnlocked);
  if (state.brainAge !== null) unlockAchievement('brain_test', newlyUnlocked);
  if (state.bestStress >= 60) unlockAchievement('stress_ok', newlyUnlocked);
  if (state.bestEq !== null) unlockAchievement('eq_done', newlyUnlocked);
  if ((state.bestScores.pairs || 0) >= 500) unlockAchievement('pairs_win', newlyUnlocked);
  if ((state.bestScores.anagram || 0) >= 450) unlockAchievement('anagram_win', newlyUnlocked);
  if ((state.bestScores.schulte || 0) >= 500) unlockAchievement('schulte_win', newlyUnlocked);
  if (state.xp >= 1500) unlockAchievement('high_power', newlyUnlocked);
}

export function normalizeScoreToPercent(gameId, score, difficulty = 'medium') {
  const mult = difficulty === 'easy' ? 0.85 : difficulty === 'hard' ? 1.15 : 1;
  const target = ({
    calc: 1200,
    memory: 900,
    logic: 900,
    attention: 1200,
    visual: 1000,
    reaction: 1000,
    pairs: 1000,
    anagram: 850,
    schulte: 950,
    flanker: 1150,
  }[gameId] || 1000) * mult;
  return Math.max(5, Math.min(100, Math.round((score / target) * 100)));
}

export function recordSingleGame(gameId, result, difficulty = 'medium', gameTitle = '', skipXp = false) {
  const prevBest = state.bestScores[gameId] || 0;
  const isNewRecord = result.score > prevBest;
  if (isNewRecord) state.bestScores[gameId] = result.score;

  const pct = normalizeScoreToPercent(gameId, result.score, difficulty);
  const catId = CATEGORY_MAP[gameId] || 'calc';
  const oldPow = state.categoryPower[catId] || 0;
  state.categoryPower[catId] = oldPow === 0 ? pct : Math.round(oldPow * 0.62 + pct * 0.38);

  // XP faqat yangi rekordda, va faqat oshgan qismdan
  const gained = Math.max(0, result.score - prevBest);
  const xpEarned = (!skipXp && isNewRecord) ? Math.max(1, Math.round(gained / 10)) : 0;
  state.xp += xpEarned;
  state.gamesPlayed += 1;
  if ((result.maxCombo || 0) > state.maxComboEver) state.maxComboEver = result.maxCombo;

  state.recentRuns.unshift({
    gameId,
    title: gameTitle || gameId,
    score: result.score,
    accuracy: result.accuracy || 0,
    date: todayKey(),
  });
  state.recentRuns = state.recentRuns.slice(0, 12);

  touchStreakAndLog(xpEarned);
  const newlyUnlocked = [];
  checkGeneralAchievements(newlyUnlocked);
  saveState();

  return { isNewRecord, xpEarned, pct, newlyUnlocked };
}

export function recordDailyWorkout(breakdown, totalScore) {
  const avgPct = Math.round(breakdown.reduce((a, b) => a + b.pct, 0) / Math.max(1, breakdown.length));
  const t = todayKey();
  const firstToday = state.dailyCompletedDate !== t;
  state.dailyCompletedDate = t;
  state.dailyScore = avgPct;

  // Kuniga faqat 1 marta XP
  const xpEarned = firstToday ? (120 + Math.round(totalScore / 15)) : 0;
  state.xp += xpEarned;

  touchStreakAndLog(xpEarned);
  const newlyUnlocked = [];
  checkGeneralAchievements(newlyUnlocked);
  saveState();

  return { avgPct, xpEarned, firstToday, newlyUnlocked };
}

export function recordBrainTest(breakdown) {
  const avgPct = Math.round(breakdown.reduce((a, b) => a + b.pct, 0) / Math.max(1, breakdown.length));
  const brainAge = Math.max(20, Math.min(62, Math.round(62 - avgPct * 0.42)));
  const hadPlayed = state.brainAge != null;
  state.brainAge = brainAge;

  if (avgPct > (state.bestBrainPct || 0)) state.bestBrainPct = avgPct;
  // Kuniga faqat 1 marta XP
  const today = todayKey();
  let xpEarned = 0;
  if (state.brainTestDate !== today) {
    state.brainTestDate = today;
    xpEarned = 180;
  }
  state.xp += xpEarned;
  touchStreakAndLog(xpEarned);
  const newlyUnlocked = [];
  checkGeneralAchievements(newlyUnlocked);
  saveState();

  return { avgPct, brainAge, xpEarned, newlyUnlocked };
}

export function recordStressTest(score, accuracy, composurePct) {
  const isNewRecord = composurePct > state.bestStress;
  if (isNewRecord) state.bestStress = composurePct;
  const today = todayKey();
  let xpEarned = 0;
  if (state.stressTestDate !== today) {
    state.stressTestDate = today;
    xpEarned = 80 + Math.round(score / 12);
  }
  state.xp += xpEarned;
  state.gamesPlayed += 1;
  touchStreakAndLog(xpEarned);
  const newlyUnlocked = [];
  checkGeneralAchievements(newlyUnlocked);
  saveState();
  return { isNewRecord, xpEarned, newlyUnlocked };
}

export function recordEqTest(scorePct, profileTitle) {
  const isNewRecord = state.bestEq === null || scorePct > state.bestEq;
  if (isNewRecord) {
    state.bestEq = scorePct;
    state.eqProfile = profileTitle;
  }
  const today = todayKey();
  let xpEarned = 0;
  if (state.eqTestDate !== today) {
    state.eqTestDate = today;
    xpEarned = 110;
  }
  state.xp += xpEarned;
  touchStreakAndLog(xpEarned);
  const newlyUnlocked = [];
  checkGeneralAchievements(newlyUnlocked);
  saveState();
  return { isNewRecord, xpEarned, newlyUnlocked };
}

export function getLast7Days() {
  const dayNames = ['Yak', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];
  const list = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = todayKey(d);
    const entry = state.dailyLog[key] || { games: 0, xp: 0 };
    list.push({
      key,
      label: dayNames[d.getDay()],
      games: entry.games,
      xp: entry.xp,
    });
  }
  return list;
}

// Local virtual league benchmarks (honestly labeled as benchmark rivals inside UI)
export function getLeagueStandings(playerName, playerXp) {
  const rivals = [
    { name: 'Sardorbek', xp: 4820, tag: 'Olmos' },
    { name: 'Madina', xp: 3940, tag: 'Platina' },
    { name: 'Azizjon', xp: 3180, tag: 'Platina' },
    { name: 'Nilufar', xp: 2450, tag: 'Oltin' },
    { name: 'Jasurbek', xp: 1890, tag: 'Oltin' },
    { name: 'Diyora', xp: 1320, tag: 'Kumush' },
    { name: 'Bobur', xp: 940, tag: 'Kumush' },
    { name: 'Zarina', xp: 520, tag: 'Bronza' },
    { name: 'Shohruh', xp: 210, tag: 'Bronza' },
  ];
  const { current } = getRank(playerXp);
  const list = [
    ...rivals,
    { name: playerName || 'Siz', xp: playerXp, tag: current.league, isMe: true },
  ];
  list.sort((a, b) => b.xp - a.xp);
  return list.map((item, idx) => ({ ...item, rank: idx + 1 }));
}

export function addInvitedFriend(gameId) {
  state.invitedFriends = (state.invitedFriends || 0) + 1;
  if (!state.unlockedGames) state.unlockedGames = {};
  if (gameId) state.unlockedGames[gameId] = true;
  saveState();
  return state.invitedFriends;
}

export function isGameUnlocked(gameId) {
  return !!(state.unlockedGames && state.unlockedGames[gameId]);
}

export function getInvitedFriends() {
  return state.invitedFriends || 0;
}
