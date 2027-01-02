// Main Application Controller for "Miya Sinovi" v2.0 Telegram Mini App

import {
  initTelegram,
  getTelegramUser,
  getTelegramTheme,
  syncTelegramChrome,
  setBackButton,
  setHapticsEnabled,
  haptic,
  shareResult,
  isTelegramApp,
} from './telegram.js';
import { sfx, setSoundEnabled } from './audio.js';
import {
  getState,
  updateSettings,
  setPlayerName,
  resetState,
  getRank,
  getBrainPower,
  getWeakestCategory,
  getDailyGamesSeeded,
  canClaimDailyReward,
  claimDailyReward,
  DAILY_REWARDS,
  todayKey,
  recordSingleGame,
  recordDailyWorkout,
  recordBrainTest,
  recordStressTest,
  recordEqTest,
  normalizeScoreToPercent,
  getLast7Days,
  getLeagueStandings,
  getPeriodXp,
  ACHIEVEMENTS,
  CATEGORIES,
  CORE_RADAR_CATEGORIES,
  addInvitedFriend,
  isGameUnlocked,
} from './storage.js';
import { fetchLeaderboard, upsertScore } from './supabase.js';
import {
  parseChallengeFromUrl,
  savePending,
  getPending,
  clearPending,
  buildChallengeLink,
  challengeInviteText,
  challengeResultText,
} from './challenge.js';
import { GAMES_META, FOLDERS, getGameMeta, mountMiniGame, mountStressTest } from './games.js';
import { EQ_QUESTIONS, evaluateEqResult } from './eq.js';
import { downloadShareCard } from './sharecard.js';
import {
  ICONS,
  coachAvatarSVG,
  buildRadarSVG,
  showToast,
  openModal,
} from './ui.js';

const viewRoot = document.getElementById('view-root');
const bottomNav = document.getElementById('bottom-nav');
const btnBack = document.getElementById('btn-back');
const headerBrand = document.getElementById('header-brand');
const headerPageTitle = document.getElementById('header-page-title');
const btnSound = document.getElementById('btn-sound');
const btnTheme = document.getElementById('btn-theme');

let currentTab = 'home';
let pendingChallenge = null;
let selectedCategory = 'all';
let currentFolder = null;
let statsSubTab = 'overview'; // 'overview' | 'league' | 'badges'
let leaguePeriod = 'all'; // 'daily' | 'weekly' | 'all'
let homePeriod = 'all';
let activeRunner = null;
let sessionTimer = null;

function stopActiveGame() {
  if (sessionTimer) {
    clearInterval(sessionTimer);
    clearTimeout(sessionTimer);
    sessionTimer = null;
  }
  if (activeRunner) {
    activeRunner.destroy();
    activeRunner = null;
  }
}

function resolveTheme() {
  const pref = getState().settings.theme;
  if (pref === 'light' || pref === 'dark') return pref;
  return getTelegramTheme();
}

function applyTheme() {
  const theme = resolveTheme();
  document.documentElement.setAttribute('data-theme', theme);
  syncTelegramChrome(theme);
  btnTheme.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
}

function applyAudioAndHaptics() {
  const s = getState().settings;
  setSoundEnabled(s.sound);
  setHapticsEnabled(s.haptics);
  btnSound.innerHTML = s.sound ? ICONS.soundOn : ICONS.soundOff;
}

function getDisplayName() {
  const tgUser = getTelegramUser();
  if (tgUser?.firstName) return tgUser.firstName;
  const saved = getState().playerName;
  if (saved) return saved;
  return 'Chempion';
}

function setHeaderMode({ showBack = false, title = '', hideNav = false, gameMode = false, onBack = null }) {
  btnBack.classList.toggle('hidden', !showBack);
  headerBrand.classList.toggle('hidden', Boolean(title));
  headerPageTitle.classList.toggle('hidden', !title);
  headerPageTitle.textContent = title;
  bottomNav.classList.toggle('hidden', hideNav);
  viewRoot.classList.toggle('game-active', gameMode);
  btnBack.onclick = onBack || (() => navigateTab('home'));
  setBackButton(showBack, onBack || (() => navigateTab('home')));
}

function setActiveNavTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.nav-tab').forEach((el) => {
    el.classList.toggle('active', el.dataset.tab === tab);
  });
}

function getCoachTip() {
  const st = getState();
  const weakId = getWeakestCategory();
  const weakMeta = GAMES_META.find((g) => g.catId === weakId) || GAMES_META[0];

  if (st.gamesPlayed === 0) {
    return {
      mood: 'happy',
      text: 'Miya Sinovi v2.0 ga xush kelibsiz! Endi 10 ta mini-o‘yin va EQ Testi mavjud.',
    };
  }
  if (st.bestEq === null) {
    return {
      mood: 'think',
      text: 'Yangi EQ Testini topshirib ko‘ring — hissiy intellekt darajangizni bilib oling!',
    };
  }
  if (st.dailyCompletedDate !== todayKey()) {
    return {
      mood: 'think',
      text: `Kunlik mashg‘ulot sizni kutmoqda! Bugun «${weakMeta.short}» yo‘nalishini kuchaytirish foydali.`,
    };
  }
  if (st.streak >= 3) {
    return {
      mood: 'wow',
      text: `Barakalla! ${st.streak} kunlik seriya! Reytingda yuqoriga ko‘tarilishda davom eting.`,
    };
  }
  return {
    mood: 'happy',
    text: `Ajoyib sur’at! Bugungi tavsiyam: «${weakMeta.title}» mashqida rekordni yangilang.`,
  };
}

function formatDiffLabel(diff) {
  return diff === 'easy' ? 'Oson' : diff === 'hard' ? 'Qiyin' : 'O‘rta';
}

// ============================================================================
// TAB ROUTING
// ============================================================================
function navigateTab(tab) {
  stopActiveGame();
  setActiveNavTab(tab);
  viewRoot.scrollTop = 0;
  if (tab === 'home') renderHome();
  else if (tab === 'games') renderGamesList();
  else if (tab === 'stats') renderStats();
  else if (tab === 'settings') renderSettings();
}

// ============================================================================
// HOME VIEW
// ============================================================================
function renderHome() {
  setHeaderMode({ showBack: false, title: '', hideNav: false, gameMode: false });
  const st = getState();
  const name = getDisplayName();
  const { current: rank } = getRank(st.xp);
  const power = getBrainPower();
  const dailyIds = getDailyGamesSeeded();
  const dailyDone = st.dailyCompletedDate === todayKey();
  const coach = getCoachTip();
  const rewardReady = canClaimDailyReward();
  const nextRewardXp = DAILY_REWARDS[st.rewardDayIndex % DAILY_REWARDS.length];
  const featuredGames = [
    ...GAMES_META.filter((g) => g.isNew),
    ...GAMES_META.filter((g) => !g.isNew).slice(0, 2),
  ];

  viewRoot.innerHTML = `
    <div class="fade-in">
      <div class="greeting-row">
        <div>
          <div class="greeting-title">Salom, ${escapeHtml(name)}!</div>
          <div class="rank-pill" id="home-rank-pill">${rank.league} ligasi · ${rank.title}</div>
        </div>
        <div class="streak-chip" title="Ketma-ket kunlar">
          <span class="flame">${ICONS.flame}</span>
          <span>${st.streak} kun</span>
        </div>
      </div>

      <div class="stats-strip">
        <div class="mini-stat">
          <div class="mini-stat-value" style="color:var(--primary);">${power}%</div>
          <div class="mini-stat-label">Miya quvvati</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-value" style="color:var(--cat-attention);">${st.brainAge ? st.brainAge : '—'}</div>
          <div class="mini-stat-label">Miya yoshi</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-value" style="color:var(--cat-calc);">${st.xp}</div>
          <div class="mini-stat-label">Jami XP</div>
        </div>
      </div>

      ${rewardReady ? `
        <div class="reward-banner">
          <div class="reward-left">
            <div class="reward-icon">${ICONS.gift}</div>
            <div>
              <div class="reward-title">Kunlik sovg‘a tayyor!</div>
              <div class="reward-sub">${(st.rewardDayIndex % 7) + 1}-kun bonusi: +${nextRewardXp} XP</div>
            </div>
          </div>
          <button type="button" class="reward-btn" id="btn-claim-reward">Olish</button>
        </div>
      ` : ''}

      <section class="hero-card">
        <div class="hero-content">
          <div class="hero-badge">${dailyDone ? 'Bugun bajarildi ✓' : 'Kunlik vazifa · 3 ta mashq'}</div>
          <h2 class="hero-title">${dailyDone ? `Kunlik natija: ${st.dailyScore}%` : 'Kunlik Mashg‘ulot'}</h2>
          <p class="hero-desc">${dailyDone
            ? 'Zo‘r! Bugungi rejani bajardingiz. Natijani yaxshilash uchun yana urinib ko‘ring.'
            : 'Har kuni 3 ta mini-o‘yin orqali xotira, diqqat, so‘z boyligi va reaksiyani charxlang.'}</p>
          <div class="hero-pills">
            ${dailyIds.map((id) => `<span class="hero-pill">${getGameMeta(id).title}</span>`).join('')}
          </div>
          <button type="button" class="btn btn-hero btn-block" id="btn-start-daily">
            ${ICONS.play}
            <span>${dailyDone ? 'Qayta boshlash' : 'Mashg‘ulotni boshlash'}</span>
          </button>
        </div>
      </section>

      <div class="coach-card">
        <div class="coach-avatar">${coachAvatarSVG(coach.mood)}</div>
        <div>
          <div class="coach-name">Ustoz Ziyo</div>
          <div class="coach-text">${coach.text}</div>
        </div>
      </div>

      <button type="button" class="btn btn-primary btn-block" id="btn-start-duel" style="margin:4px 0 16px;">
        ${ICONS.share}<span>Do‘st bilan bellashuv</span>
      </button>

      <div class="section-head">
        <h3 class="section-title">Maxsus testlar</h3>
      </div>
      <div class="special-grid-3">
        <button type="button" class="special-card" id="btn-brain-test">
          <div class="special-icon brain">${ICONS.brain}</div>
          <div class="special-title">Miya Testi</div>
          <div class="special-desc">${st.brainAge ? `${st.brainAge} yosh` : 'Miya yoshi'}</div>
        </button>
        <button type="button" class="special-card" id="btn-stress-test">
          <div class="special-icon stress">${ICONS.stress}</div>
          <div class="special-title">Stress Test</div>
          <div class="special-desc">${st.bestStress ? `${st.bestStress}%` : 'Bosiqlik'}</div>
        </button>
        <button type="button" class="special-card" id="btn-eq-test">
          <div class="special-icon eq">${ICONS.heart}</div>
          <div class="special-title">EQ Testi</div>
          <div class="special-desc">${st.bestEq !== null ? `${st.bestEq}%` : 'Yangi!'}</div>
        </button>
      </div>

      <div class="section-head">
        <h3 class="section-title">Reyting</h3>
        <button type="button" class="section-link" id="btn-see-ranking">Barchasi →</button>
      </div>
      <div class="diff-tabs" style="margin-bottom:10px;">
        <button type="button" class="diff-tab ${homePeriod === 'daily' ? 'active' : ''}" data-home-period="daily">Kunlik</button>
        <button type="button" class="diff-tab ${homePeriod === 'weekly' ? 'active' : ''}" data-home-period="weekly">Haftalik</button>
        <button type="button" class="diff-tab ${homePeriod === 'all' ? 'active' : ''}" data-home-period="all">Doimiy</button>
      </div>
      <div class="league-list" id="home-league-list">
        <div style="padding:16px;text-align:center;opacity:0.6;">Yuklanmoqda...</div>
      </div>

      <div class="section-head">
        <h3 class="section-title">Yangi va mashhur mashqlar</h3>
        <button type="button" class="section-link" id="btn-see-all">Barchasi (10) →</button>
      </div>
      <div class="games-grid">
        ${featuredGames.map((g) => renderGameCard(g, st.bestScores[g.id] || 0)).join('')}
      </div>
    </div>
  `;

  const claimBtn = viewRoot.querySelector('#btn-claim-reward');
  if (claimBtn) {
    claimBtn.onclick = () => {
      const res = claimDailyReward();
      if (res.ok) {
        sfx.record();
        haptic('success');
        showToast(`Tabriklaymiz! +${res.xp} XP kunlik sovg‘a olindi!`, 2600);
        renderHome();
      }
    };
  }
  viewRoot.querySelector('#btn-start-daily').onclick = () => {
    sfx.tap();
    haptic('light');
    startDailyWorkout();
  };
  viewRoot.querySelector('#btn-brain-test').onclick = () => {
    sfx.tap();
    haptic('light');
    startBrainTest();
  };
  viewRoot.querySelector('#btn-stress-test').onclick = () => {
    sfx.tap();
    haptic('light');
    openStressBriefing();
  };
  viewRoot.querySelector('#btn-eq-test').onclick = () => {
    sfx.tap();
    haptic('light');
    openEqBriefing();
  };
  viewRoot.querySelector('#btn-see-all').onclick = () => {
    sfx.tap();
    navigateTab('games');
  };
  const duelBtn = viewRoot.querySelector('#btn-start-duel');
  if (duelBtn) {
    duelBtn.onclick = () => openDuelPicker();
  }
  const seeRank = viewRoot.querySelector('#btn-see-ranking');
  if (seeRank) {
    seeRank.onclick = () => {
      sfx.tap();
      statsSubTab = 'league';
      leaguePeriod = homePeriod;
      navigateTab('stats');
    };
  }
  viewRoot.querySelectorAll('[data-home-period]').forEach((btn) => {
    btn.onclick = () => {
      sfx.tap();
      haptic('select');
      homePeriod = btn.dataset.homePeriod;
      renderHome();
    };
  });
  bindGameCards();
  loadHomeRank(st);
}

async function loadHomeRank(st) {
  const pill = viewRoot.querySelector('#home-rank-pill');
  const listEl = viewRoot.querySelector('#home-league-list');
  try {
    const myName = getDisplayName();
    const tgUser = getTelegramUser();
    await upsertScore(myName, st.xp, tgUser?.id || null, tgUser?.username || null, getPeriodXp());
    const data = await fetchLeaderboard(10, homePeriod);
    const scoreOf = (p) => {
      if (homePeriod === 'daily') return p.daily_xp || 0;
      if (homePeriod === 'weekly') return p.weekly_xp || 0;
      return p.xp || 0;
    };
    const myIndex = data.findIndex((p) => p.name === myName);
    const myRank = myIndex >= 0 ? myIndex + 1 : null;
    const { current: rank } = getRank(st.xp);
    if (pill && myRank) {
      pill.textContent = `#${myRank} · ${rank.league} ligasi`;
    }
    if (listEl) {
      if (!data || data.length === 0) {
        listEl.innerHTML = '<div style="padding:16px;text-align:center;opacity:0.6;">Hali hech kim yo‘q</div>';
      } else {
        listEl.innerHTML = data.slice(0, 5).map((p, i) => {
          const isMe = p.name === myName;
          const r = i + 1;
          const score = scoreOf(p);
          const league = score >= 1600 ? 'Oltin' : score >= 800 ? 'Kumush' : 'Bronza';
          return `
            <div class="league-row ${isMe ? 'is-me' : ''} ${r <= 3 ? `top-${r}` : ''}">
              <div class="league-rank">${r}</div>
              <div class="league-info">
                <div class="league-name">${escapeHtml(p.name)} ${isMe ? '(Siz)' : ''}</div>
                <div class="league-tag">${league}</div>
              </div>
              <div class="league-xp">${score} XP</div>
            </div>
          `;
        }).join('');
      }
    }
  } catch {}
}

function renderGameCard(g, best) {
  const isLocked = g.locked && !isGameUnlocked(g.id);
  return `
    <button type="button" class="game-card ${isLocked ? 'locked' : ''}" data-game-id="${g.id}" ${isLocked ? 'data-locked="1"' : ''}>
      ${g.isNew ? `<span class="new-ribbon">YANGI</span>` : ''}
      ${isLocked ? `<div class="lock-overlay">🔒<span>1 ta do‘stni taklif qiling keyin o‘yin ochiladi</span></div>` : ''}
      <div class="game-card-top">
        <div class="game-icon" style="background:linear-gradient(135deg, ${g.color}, ${g.colorDark});">${g.icon}</div>
        <span class="cat-chip" style="background:${g.soft};color:${g.colorDark};">${g.short}</span>
      </div>
      <div class="game-title">${g.title}</div>
      <div class="game-desc">${g.desc}</div>
      <div class="game-best">
        <span>Rekord</span>
        <strong>${best} ball</strong>
      </div>
    </button>
  `;
}

function bindGameCards() {
  viewRoot.querySelectorAll('.game-card').forEach((card) => {
    card.onclick = () => {
      sfx.tap();
      haptic('select');
      if (card.dataset.locked) {
        showInviteModal(getGameMeta(card.dataset.gameId));
        return;
      }
      openGameBriefing(card.dataset.gameId);
    };
  });
}

function showInviteModal(g) {
  openModal({
    title: 'O‘yin qulflangan',
    text: `${g.title} o‘yinini ochish uchun 1 ta do‘stingizni taklif qiling.`,
    confirmText: 'Do‘st taklif qilish',
    cancelText: 'Yopish',
    onConfirm: async () => {
      const link = `https://t.me/share/url?url=${encodeURIComponent(location.origin + location.pathname)}&text=${encodeURIComponent('Miya Sinovi — aqlni mashq qil! Keling, birga o‘ynaymiz 🧠')}`;
      if (window.Telegram?.WebApp?.openTelegramLink) {
        window.Telegram.WebApp.openTelegramLink(link);
      } else if (navigator.share) {
        try { await navigator.share({ title: 'Miya Sinovi', text: 'Miya Sinovi — aqlni mashq qil!', url: location.href }); } catch {}
      } else {
        window.open(link, '_blank');
      }
      setTimeout(() => {
        openModal({
          title: 'Do‘stingiz kirdimi?',
          text: 'Do‘stingiz taklifni qabul qilib, o‘yinga kirganini tasdiqlang.',
          confirmText: 'Ha, kirdi — ochish',
          cancelText: 'Hali yo‘q',
          onConfirm: () => {
            addInvitedFriend(g.id);
            showToast('O‘yin ochildi!');
            setTimeout(() => {
              if (currentFolder) renderGamesList();
              else renderHome();
            }, 300);
          },
        });
      }, 600);
    },
  });
}

// ============================================================================
// GAMES LIST VIEW
// ============================================================================
function renderGamesList() {
  const onBackFromFolder = () => { currentFolder = null; renderGamesList(); };
  setHeaderMode({
    showBack: !!currentFolder,
    title: 'Mashqlar',
    hideNav: false,
    gameMode: false,
    onBack: currentFolder ? onBackFromFolder : null,
  });
  const st = getState();
  const diff = st.settings.difficulty;

  if (!currentFolder) {
    viewRoot.innerHTML = `
      <div class="fade-in">
        <div class="question-label" style="text-align:left;margin:0 0 14px;">Mashq kategoriyalari</div>
        <div class="folders-grid">
          ${FOLDERS.map((f) => {
            const count = GAMES_META.filter((g) => g.folderId === f.id).length;
            return `
              <button type="button" class="folder-card" data-folder="${f.id}">
                <div class="folder-icon">${f.icon}</div>
                <div class="folder-title">${f.title}</div>
                <div class="folder-count">${count} ta mashq</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
    viewRoot.querySelectorAll('.folder-card').forEach((btn) => {
      btn.onclick = () => {
        sfx.tap();
        haptic('select');
        currentFolder = btn.dataset.folder;
        renderGamesList();
      };
    });
    return;
  }

  const folder = FOLDERS.find((f) => f.id === currentFolder);
  const games = GAMES_META.filter((g) => g.folderId === currentFolder);

  viewRoot.innerHTML = `
    <div class="fade-in">
      <button type="button" class="back-to-folders" id="back-folders">← Barcha papkalar</button>
      <div class="question-label" style="text-align:left;margin:8px 0 10px;">${folder?.title || ''}</div>
      <div class="diff-tabs" role="tablist">
        ${['easy', 'medium', 'hard'].map((d) => `
          <button type="button" class="diff-tab ${diff === d ? 'active' : ''}" data-diff="${d}">${formatDiffLabel(d)}</button>
        `).join('')}
      </div>
      <div class="games-grid" style="margin-top:14px;">
        ${games.length ? games.map((g) => renderGameCard(g, st.bestScores[g.id] || 0)).join('') : '<div style="padding:20px;text-align:center;opacity:0.6;">Bu papkada hali mashq yo‘q</div>'}
      </div>
    </div>
  `;

  viewRoot.querySelector('#back-folders').onclick = () => {
    sfx.tap();
    currentFolder = null;
    renderGamesList();
  };
  viewRoot.querySelectorAll('.diff-tab').forEach((btn) => {
    btn.onclick = () => {
      sfx.tap();
      updateSettings({ difficulty: btn.dataset.diff });
      renderGamesList();
    };
  });
  bindGameCards();
}

// ============================================================================
// BRIEFING & SINGLE GAME FLOW
// ============================================================================
function openGameBriefing(gameId) {
  stopActiveGame();
  const g = getGameMeta(gameId);
  const st = getState();
  const diff = st.settings.difficulty;
  setHeaderMode({
    showBack: true,
    title: g.title,
    hideNav: true,
    gameMode: false,
    onBack: () => navigateTab(currentTab),
  });

  viewRoot.innerHTML = `
    <div class="fade-in">
      <div class="briefing-card">
        <div class="briefing-icon" style="background:linear-gradient(135deg, ${g.color}, ${g.colorDark});">${g.icon}</div>
        <h2 class="briefing-title">${g.title}</h2>
        <p class="briefing-desc">${g.desc}</p>

        <div class="briefing-meta">
          <div class="b-meta-item">
            <div class="b-meta-val">${g.duration}s</div>
            <div class="b-meta-lbl">Vaqt</div>
          </div>
          <div class="b-meta-item">
            <div class="b-meta-val">${st.bestScores[g.id] || 0}</div>
            <div class="b-meta-lbl">Rekord</div>
          </div>
          <div class="b-meta-item">
            <div class="b-meta-val">${st.categoryPower[g.catId] || 0}%</div>
            <div class="b-meta-lbl">${g.short}</div>
          </div>
        </div>

        <div class="diff-tabs">
          ${['easy', 'medium', 'hard'].map((d) => `
            <button type="button" class="diff-tab ${diff === d ? 'active' : ''}" data-diff="${d}">${formatDiffLabel(d)}</button>
          `).join('')}
        </div>

        ${pendingChallenge && pendingChallenge.gameId === gameId ? `
          <div class="result-card" style="margin:12px 0;padding:12px 14px;text-align:left;">
            <div style="font-size:12px;font-weight:800;color:var(--primary);text-transform:uppercase;">Bellashuv</div>
            <div style="font-size:15px;font-weight:800;margin-top:4px;">${escapeHtml(pendingChallenge.name)} sizni chaqirdi</div>
            <div style="font-size:13px;color:var(--text-muted);font-weight:600;">Uning balli: <strong style="color:var(--text);">${pendingChallenge.score}</strong></div>
          </div>
        ` : ''}
        <button type="button" class="btn btn-primary btn-block" id="btn-play-now">
          ${ICONS.play}
          <span>${pendingChallenge && pendingChallenge.gameId === gameId ? 'Qabul qilish' : 'Boshlash'}</span>
        </button>
        <button type="button" class="btn btn-secondary btn-block" id="btn-challenge-best" style="margin-top:8px;">
          ${ICONS.share}<span>Do‘stni chaqirish</span>
        </button>
      </div>
    </div>
  `;

  viewRoot.querySelectorAll('.diff-tab').forEach((btn) => {
    btn.onclick = () => {
      sfx.tap();
      haptic('select');
      updateSettings({ difficulty: btn.dataset.diff });
      viewRoot.querySelectorAll('.diff-tab').forEach((b) => b.classList.toggle('active', b === btn));
    };
  });

  viewRoot.querySelector('#btn-play-now').onclick = () => {
    sfx.go();
    haptic('medium');
    runSingleGame(gameId);
  };
  const chBtn = viewRoot.querySelector('#btn-challenge-best');
  if (chBtn) {
    chBtn.onclick = () => startChallenge(gameId, st.bestScores[g.id] || 0);
  }
}

function runSingleGame(gameId) {
  stopActiveGame();
  const g = getGameMeta(gameId);
  const diff = getState().settings.difficulty;
  setHeaderMode({
    showBack: true,
    title: g.title,
    hideNav: true,
    gameMode: true,
    onBack: () => confirmExitGame(() => navigateTab(currentTab)),
  });

  activeRunner = mountMiniGame({
    container: viewRoot,
    gameId,
    difficulty: diff,
    onFinish: (result) => {
      activeRunner = null;
      const saved = recordSingleGame(gameId, result, diff, g.title);
      if (saved.isNewRecord && result.score > 0) sfx.record();
      else sfx.finish();
      haptic('success');
      notifyAchievements(saved.newlyUnlocked);
      renderSingleResult(g, result, saved);
    },
  });
}

function renderSingleResult(g, result, saved) {
  setHeaderMode({
    showBack: true,
    title: 'Natija',
    hideNav: true,
    gameMode: false,
    onBack: () => navigateTab(currentTab),
  });

  const mood = saved.pct >= 75 ? 'wow' : saved.pct >= 45 ? 'happy' : 'think';
  const comment = saved.isNewRecord
    ? 'Yangi shaxsiy rekord! Siz chegaralarni yengib o‘tdingiz!'
    : saved.pct >= 75
      ? 'Ajoyib natija! Bu yo‘nalishda juda kuchlisiz.'
      : saved.pct >= 45
        ? 'Yaxshi mashq! Yana bir marta urinib, rekordni yangilang.'
        : 'Boshlanishi yomon emas! Diqqatni jamlab qayta urinib ko‘ring.';

  viewRoot.innerHTML = `
    <div class="fade-in">
      <div class="result-card">
        ${saved.isNewRecord && result.score > 0 ? `<div class="result-record-badge">★ Yangi rekord!</div>` : ''}
        <div style="font-size:13px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;">${g.title}</div>
        <div class="result-score-big">${result.score}</div>
        <div style="font-size:13px;font-weight:700;color:var(--primary);">${saved.xpEarned > 0 ? `+${saved.xpEarned} XP · ` : ''}Samaradorlik ${saved.pct}%${saved.xpEarned === 0 ? ' · Rekord yangilanmadi' : ''}</div>
        ${(() => {
          const ch = pendingChallenge && pendingChallenge.gameId === g.id ? pendingChallenge : null;
          if (!ch) return '';
          const won = result.score > ch.score;
          const tie = result.score === ch.score;
          const label = tie ? 'Durrang' : won ? 'Siz yutdingiz!' : 'Yutqazdingiz';
          const color = tie ? 'var(--text-muted)' : won ? 'var(--success)' : '#EF4444';
          return `<div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--surface-2);">
            <div style="font-size:16px;font-weight:800;color:${color};">${label}</div>
            <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-top:2px;">Siz ${result.score} · ${escapeHtml(ch.name)} ${ch.score}</div>
          </div>`;
        })()}

        <div class="result-grid">
          <div class="res-stat">
            <div class="res-stat-val" style="color:var(--success);">${result.correctCount}</div>
            <div class="res-stat-lbl">To‘g‘ri</div>
          </div>
          <div class="res-stat">
            <div class="res-stat-val">${result.accuracy}%</div>
            <div class="res-stat-lbl">Aniqlik</div>
          </div>
          <div class="res-stat">
            <div class="res-stat-val" style="color:var(--cat-calc);">${result.maxCombo}×</div>
            <div class="res-stat-lbl">Max kombo</div>
          </div>
        </div>
      </div>

      <div class="coach-card">
        <div class="coach-avatar">${coachAvatarSVG(mood)}</div>
        <div>
          <div class="coach-name">Ustoz Ziyo</div>
          <div class="coach-text">${comment}</div>
        </div>
      </div>

      <div class="btn-stack">
        <button type="button" class="btn btn-primary btn-block" id="btn-retry">${ICONS.refresh}<span>Yana o‘ynash</span></button>
        <button type="button" class="btn btn-primary btn-block" id="btn-challenge" style="background:linear-gradient(135deg,#7C3AED,#4F46E5);">
          ${ICONS.share}<span>Do‘stni chaqirish</span>
        </button>
        <div class="btn-row">
          <button type="button" class="btn btn-secondary" id="btn-share">${ICONS.share}<span>Ulashish</span></button>
          <button type="button" class="btn btn-secondary" id="btn-card">${ICONS.download}<span>Rasm karta</span></button>
        </div>
        <button type="button" class="btn btn-secondary btn-block" id="btn-home">Bosh sahifa</button>
      </div>
    </div>
  `;

  viewRoot.querySelector('#btn-retry').onclick = () => { sfx.go(); runSingleGame(g.id); };
  viewRoot.querySelector('#btn-home').onclick = () => navigateTab('home');
  const chNow = pendingChallenge && pendingChallenge.gameId === g.id ? pendingChallenge : null;
  viewRoot.querySelector('#btn-challenge').onclick = () => startChallenge(g.id, result.score);
  viewRoot.querySelector('#btn-share').onclick = () => {
    if (chNow) {
      handleShare(challengeResultText(g.title, getDisplayName(), result.score, chNow.name, chNow.score));
    } else {
      handleShare(`Miya Sinovi — ${g.title}\nNatijam: ${result.score} ball (${result.accuracy}% aniqlik, ${result.maxCombo}× kombo)!\nMeni yenga olasizmi?`);
    }
  };
  if (chNow) {
    clearPending();
    pendingChallenge = null;
  }
  viewRoot.querySelector('#btn-card').onclick = () => handleCardDownload({
    title: g.title,
    bigValue: `${result.score}`,
    subtitle: `Samaradorlik: ${saved.pct}%`,
    stats: [
      { label: 'To‘g‘ri', value: result.correctCount },
      { label: 'Aniqlik', value: `${result.accuracy}%` },
      { label: 'Max kombo', value: `${result.maxCombo}×` },
    ],
  });
}

// ============================================================================
// MULTI-GAME PLAYLIST (Kunlik Mashg‘ulot & Miya Testi)
// ============================================================================
function startDailyWorkout() {
  runPlaylist({
    mode: 'daily',
    title: 'Kunlik Mashg‘ulot',
    gameIds: getDailyGamesSeeded(),
    perGameSec: 30,
  });
}

function startBrainTest() {
  // 1 flagship game per core cognitive category
  runPlaylist({
    mode: 'brain',
    title: 'Miya Testi',
    gameIds: ['calc', 'memory', 'logic', 'attention', 'visual', 'reaction'],
    perGameSec: 20,
  });
}

function runPlaylist({ mode, title, gameIds, perGameSec }) {
  stopActiveGame();
  const diff = getState().settings.difficulty;
  const results = [];
  let idx = 0;

  const runNext = () => {
    if (idx >= gameIds.length) {
      finishPlaylist();
      return;
    }
    const gId = gameIds[idx];
    const g = getGameMeta(gId);

    setHeaderMode({
      showBack: true,
      title: `${title} (${idx + 1}/${gameIds.length})`,
      hideNav: true,
      gameMode: true,
      onBack: () => confirmExitGame(() => navigateTab('home')),
    });

    let count = 2;
    viewRoot.innerHTML = `
      <div class="interstitial fade-in">
        <div class="interstitial-step">${idx + 1}-bosqich / ${gameIds.length}</div>
        <div class="briefing-icon" style="background:linear-gradient(135deg, ${g.color}, ${g.colorDark});">${g.icon}</div>
        <h2 class="briefing-title">${g.title}</h2>
        <p class="briefing-desc" style="margin-bottom:8px;">${g.desc}</p>
        <div class="interstitial-count" id="icount">${count}</div>
      </div>
    `;
    sfx.tick();

    sessionTimer = setInterval(() => {
      count -= 1;
      const el = viewRoot.querySelector('#icount');
      if (count > 0) {
        if (el) el.textContent = String(count);
        sfx.tick();
      } else {
        clearInterval(sessionTimer);
        sessionTimer = null;
        sfx.go();
        activeRunner = mountMiniGame({
          container: viewRoot,
          gameId: gId,
          difficulty: diff,
          durationOverride: perGameSec,
          labelBadge: `${idx + 1}/${gameIds.length} · ${g.short}`,
          onFinish: (res) => {
            activeRunner = null;
            const scaled = Math.round(res.score * (g.duration / perGameSec));
            const normalized = normalizeScoreToPercent(gId, scaled, diff);
            recordSingleGame(gId, { ...res, score: scaled }, diff, g.title, mode === 'daily');
            results.push({ gameId: gId, meta: g, rawScore: res.score, pct: normalized, accuracy: res.accuracy });
            idx++;
            runNext();
          },
        });
      }
    }, 850);
  };

  const finishPlaylist = () => {
    const totalScore = results.reduce((s, r) => s + r.rawScore, 0);
    setHeaderMode({
      showBack: true,
      title,
      hideNav: true,
      gameMode: false,
      onBack: () => navigateTab('home'),
    });

    if (mode === 'brain') {
      const saved = recordBrainTest(results);
      sfx.record();
      haptic('success');
      notifyAchievements(saved.newlyUnlocked);
      viewRoot.innerHTML = `
        <div class="fade-in">
          <div class="result-card">
            <div style="font-size:12px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Sizning Miya Yoshingiz</div>
            <div class="brain-age-badge">
              <span class="brain-age-num">${saved.brainAge}</span>
              <span class="brain-age-unit">yosh</span>
            </div>
            <div style="font-size:13px;font-weight:700;color:var(--primary);margin-top:4px;">O‘rtacha: ${saved.avgPct}%${saved.xpEarned > 0 ? ` · +${saved.xpEarned} XP` : ' · Bugun allaqachon olindi'}</div>
            <div class="result-breakdown">
              ${results.map((r) => `
                <div class="bd-row">
                  <span class="bd-name">${r.meta.short}</span>
                  <div class="bd-bar-wrap"><div class="bd-bar" style="width:${r.pct}%;background:${r.meta.color};"></div></div>
                  <span class="bd-val">${r.pct}%</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="btn-stack">
            <div class="btn-row">
              <button type="button" class="btn btn-primary" id="btn-pl-share">${ICONS.share}<span>Ulashish</span></button>
              <button type="button" class="btn btn-secondary" id="btn-pl-card">${ICONS.download}<span>Rasm karta</span></button>
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-secondary" id="btn-pl-retry">${ICONS.refresh}<span>Qayta test</span></button>
              <button type="button" class="btn btn-secondary" id="btn-pl-home">Bosh sahifa</button>
            </div>
          </div>
        </div>
      `;
      viewRoot.querySelector('#btn-pl-share').onclick = () => handleShare(
        `Miya Sinovi — Miya Testi\nMening Miya Yoshim: ${saved.brainAge} yosh!\nO‘rtacha ko‘rsatkich: ${saved.avgPct}%`
      );
      viewRoot.querySelector('#btn-pl-card').onclick = () => handleCardDownload({
        title: 'Miya Testi',
        bigValue: `${saved.brainAge} yosh`,
        subtitle: `Miya Yoshi · O‘rtacha ${saved.avgPct}%`,
        stats: results.slice(0, 3).map((r) => ({ label: r.meta.short, value: `${r.pct}%` })),
      });
      viewRoot.querySelector('#btn-pl-retry').onclick = () => startBrainTest();
      viewRoot.querySelector('#btn-pl-home').onclick = () => navigateTab('home');
    } else {
      const saved = recordDailyWorkout(results, totalScore);
      sfx.record();
      haptic('success');
      notifyAchievements(saved.newlyUnlocked);
      viewRoot.innerHTML = `
        <div class="fade-in">
          <div class="result-card">
            <div class="result-record-badge">🔥 Seriya: ${getState().streak} kun</div>
            <div style="font-size:12px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Kunlik Natija</div>
            <div class="result-score-big">${saved.avgPct}%</div>
            <div style="font-size:13px;font-weight:700;color:var(--primary);">${saved.xpEarned > 0 ? `+${saved.xpEarned} XP (kunlik bonus!)` : 'Bugun allaqachon olindi'}</div>
            <div class="result-breakdown">
              ${results.map((r) => `
                <div class="bd-row">
                  <span class="bd-name">${r.meta.short}</span>
                  <div class="bd-bar-wrap"><div class="bd-bar" style="width:${r.pct}%;background:${r.meta.color};"></div></div>
                  <span class="bd-val">${r.pct}%</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="btn-stack">
            <div class="btn-row">
              <button type="button" class="btn btn-primary" id="btn-pl-share">${ICONS.share}<span>Ulashish</span></button>
              <button type="button" class="btn btn-secondary" id="btn-pl-card">${ICONS.download}<span>Rasm karta</span></button>
            </div>
            <button type="button" class="btn btn-secondary btn-block" id="btn-pl-home">Bosh sahifaga qaytish</button>
          </div>
        </div>
      `;
      viewRoot.querySelector('#btn-pl-share').onclick = () => handleShare(
        `Miya Sinovi — Kunlik Mashg‘ulot\nNatijam: ${saved.avgPct}% · Seriya: ${getState().streak} kun!`
      );
      viewRoot.querySelector('#btn-pl-card').onclick = () => handleCardDownload({
        title: 'Kunlik Mashg‘ulot',
        bigValue: `${saved.avgPct}%`,
        subtitle: `Seriya: ${getState().streak} kun`,
        stats: results.map((r) => ({ label: r.meta.short, value: `${r.pct}%` })),
      });
      viewRoot.querySelector('#btn-pl-home').onclick = () => navigateTab('home');
    }
  };

  runNext();
}

// ============================================================================
// STRESS TEST
// ============================================================================
function openStressBriefing() {
  stopActiveGame();
  const st = getState();
  setHeaderMode({
    showBack: true,
    title: 'Stress Testi',
    hideNav: true,
    gameMode: false,
    onBack: () => navigateTab('home'),
  });

  viewRoot.innerHTML = `
    <div class="fade-in">
      <div class="briefing-card">
        <div class="briefing-icon" style="background:linear-gradient(135deg, #F97316, #EF4444);">${ICONS.stress}</div>
        <h2 class="briefing-title">Stress Testi</h2>
        <p class="briefing-desc">50 soniya davomida vazifalar hisob, rang, strelka va vizual idrok o‘rtasida tez almashadi. Xato bosimni oshiradi — bosiqlikni saqlang!</p>
        <div class="briefing-meta">
          <div class="b-meta-item"><div class="b-meta-val">50s</div><div class="b-meta-lbl">Vaqt</div></div>
          <div class="b-meta-item"><div class="b-meta-val">${st.bestStress}%</div><div class="b-meta-lbl">Eng yaxshi</div></div>
          <div class="b-meta-item"><div class="b-meta-val">4 xil</div><div class="b-meta-lbl">Rejim</div></div>
        </div>
        <button type="button" class="btn btn-primary btn-block" id="btn-st-go">${ICONS.play}<span>Sinovni boshlash</span></button>
      </div>
    </div>
  `;

  viewRoot.querySelector('#btn-st-go').onclick = () => {
    sfx.go();
    haptic('medium');
    runStressTest();
  };
}

function runStressTest() {
  stopActiveGame();
  setHeaderMode({
    showBack: true,
    title: 'Stress Testi',
    hideNav: true,
    gameMode: true,
    onBack: () => confirmExitGame(() => navigateTab('home')),
  });

  activeRunner = mountStressTest({
    container: viewRoot,
    difficulty: getState().settings.difficulty,
    onFinish: (res) => {
      activeRunner = null;
      const saved = recordStressTest(res.score, res.accuracy, res.composurePct);
      sfx.record();
      haptic('success');
      notifyAchievements(saved.newlyUnlocked);
      setHeaderMode({ showBack: true, title: 'Stress Natijasi', hideNav: true, gameMode: false, onBack: () => navigateTab('home') });
      viewRoot.innerHTML = `
        <div class="fade-in">
          <div class="result-card">
            ${saved.isNewRecord ? `<div class="result-record-badge">★ Yangi bosiqlik rekordi!</div>` : ''}
            <div style="font-size:12px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Bosiqlik darajasi</div>
            <div class="result-score-big">${res.composurePct}%</div>
            <div style="font-size:13px;font-weight:700;color:var(--primary);">${saved.xpEarned > 0 ? `+${saved.xpEarned} XP` : 'Bugun allaqachon olindi'}</div>
            <div class="result-grid">
              <div class="res-stat"><div class="res-stat-val">${res.score}</div><div class="res-stat-lbl">Ball</div></div>
              <div class="res-stat"><div class="res-stat-val" style="color:var(--success);">${res.correctCount}</div><div class="res-stat-lbl">To‘g‘ri</div></div>
              <div class="res-stat"><div class="res-stat-val">${res.accuracy}%</div><div class="res-stat-lbl">Aniqlik</div></div>
            </div>
          </div>
          <div class="btn-stack">
            <button type="button" class="btn btn-primary btn-block" id="btn-st-retry">${ICONS.refresh}<span>Qayta sinash</span></button>
            <div class="btn-row">
              <button type="button" class="btn btn-secondary" id="btn-st-share">${ICONS.share}<span>Ulashish</span></button>
              <button type="button" class="btn btn-secondary" id="btn-st-card">${ICONS.download}<span>Rasm karta</span></button>
            </div>
            <button type="button" class="btn btn-secondary btn-block" id="btn-st-home">Bosh sahifa</button>
          </div>
        </div>
      `;
      viewRoot.querySelector('#btn-st-retry').onclick = () => runStressTest();
      viewRoot.querySelector('#btn-st-home').onclick = () => navigateTab('home');
      viewRoot.querySelector('#btn-st-share').onclick = () => handleShare(
        `Miya Sinovi — Stress Testi\nBosiqlik darajam: ${res.composurePct}% (${res.score} ball)!`
      );
      viewRoot.querySelector('#btn-st-card').onclick = () => handleCardDownload({
        title: 'Stress Testi',
        bigValue: `${res.composurePct}%`,
        subtitle: 'Bosiqlik darajasi',
        stats: [
          { label: 'Ball', value: res.score },
          { label: 'To‘g‘ri', value: res.correctCount },
          { label: 'Aniqlik', value: `${res.accuracy}%` },
        ],
      });
    },
  });
}

// ============================================================================
// EQ TEST (NEW — Brain Challenge 4 Emotional Quotient)
// ============================================================================
function openEqBriefing() {
  stopActiveGame();
  const st = getState();
  setHeaderMode({ showBack: true, title: 'EQ Testi', hideNav: true, gameMode: false, onBack: () => navigateTab('home') });
  viewRoot.innerHTML = `
    <div class="fade-in">
      <div class="briefing-card">
        <div class="briefing-icon" style="background:linear-gradient(135deg, #EC4899, #8B5CF6);">${ICONS.heart}</div>
        <h2 class="briefing-title">EQ Testi</h2>
        <p class="briefing-desc">8 ta hayotiy vaziyat orqali hissiy intellektingiz — bosiqlik, empatiya, muloqot va motivatsiya darajasini aniqlang.</p>
        <div class="briefing-meta">
          <div class="b-meta-item"><div class="b-meta-val">8 ta</div><div class="b-meta-lbl">Savol</div></div>
          <div class="b-meta-item"><div class="b-meta-val">${st.bestEq !== null ? `${st.bestEq}%` : '—'}</div><div class="b-meta-lbl">Eng yaxshi</div></div>
          <div class="b-meta-item"><div class="b-meta-val">~2 daq</div><div class="b-meta-lbl">Vaqt</div></div>
        </div>
        <button type="button" class="btn btn-primary btn-block" id="btn-eq-start">${ICONS.play}<span>Testni boshlash</span></button>
      </div>
    </div>
  `;
  viewRoot.querySelector('#btn-eq-start').onclick = () => {
    sfx.go();
    haptic('medium');
    runEqTest();
  };
}

function runEqTest() {
  let idx = 0;
  const answers = [];

  const renderStep = () => {
    if (idx >= EQ_QUESTIONS.length) {
      const evaluated = evaluateEqResult(answers);
      const saved = recordEqTest(evaluated.overall, evaluated.profile);
      sfx.record();
      haptic('success');
      notifyAchievements(saved.newlyUnlocked);
      setHeaderMode({ showBack: true, title: 'EQ Natijasi', hideNav: true, gameMode: false, onBack: () => navigateTab('home') });
      viewRoot.innerHTML = `
        <div class="fade-in">
          <div class="result-card">
            <div class="result-record-badge">💜 ${evaluated.profile}</div>
            <div style="font-size:12px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Hissiy Intellekt (EQ)</div>
            <div class="result-score-big">${evaluated.overall}%</div>
            <div style="font-size:13px;font-weight:700;color:var(--primary);">${saved.xpEarned > 0 ? `+${saved.xpEarned} XP` : 'Bugun allaqachon olindi'}</div>
            <div class="result-breakdown">
              ${evaluated.breakdown.map((b) => `
                <div class="bd-row">
                  <span class="bd-name">${b.label}</span>
                  <div class="bd-bar-wrap"><div class="bd-bar" style="width:${b.pct}%;background:${b.color};"></div></div>
                  <span class="bd-val">${b.pct}%</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="coach-card">
            <div class="coach-avatar">${coachAvatarSVG(evaluated.overall >= 70 ? 'wow' : 'happy')}</div>
            <div>
              <div class="coach-name">Ustoz Ziyo</div>
              <div class="coach-text">${evaluated.advice}</div>
            </div>
          </div>
          <div class="btn-stack">
            <div class="btn-row">
              <button type="button" class="btn btn-primary" id="btn-eq-share">${ICONS.share}<span>Ulashish</span></button>
              <button type="button" class="btn btn-secondary" id="btn-eq-card">${ICONS.download}<span>Rasm karta</span></button>
            </div>
            <button type="button" class="btn btn-secondary btn-block" id="btn-eq-home">Bosh sahifa</button>
          </div>
        </div>
      `;
      viewRoot.querySelector('#btn-eq-share').onclick = () => handleShare(
        `Miya Sinovi — EQ Testi\nNatijam: ${evaluated.overall}% (${evaluated.profile})!`
      );
      viewRoot.querySelector('#btn-eq-card').onclick = () => handleCardDownload({
        title: 'EQ Testi',
        bigValue: `${evaluated.overall}%`,
        subtitle: evaluated.profile,
        stats: evaluated.breakdown.slice(0, 3).map((b) => ({ label: b.label, value: `${b.pct}%` })),
      });
      viewRoot.querySelector('#btn-eq-home').onclick = () => navigateTab('home');
      return;
    }

    const q = EQ_QUESTIONS[idx];
    const pct = Math.round(((idx + 1) / EQ_QUESTIONS.length) * 100);
    setHeaderMode({
      showBack: true,
      title: `EQ Testi (${idx + 1}/${EQ_QUESTIONS.length})`,
      hideNav: true,
      gameMode: false,
      onBack: () => confirmExitGame(() => navigateTab('home')),
    });

    viewRoot.innerHTML = `
      <div class="fade-in">
        <div class="progress-track" style="margin-bottom:14px;">
          <div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg,#EC4899,#8B5CF6);"></div>
        </div>
        <div class="eq-card">
          <div class="question-label" style="text-align:left;margin:0;">${idx + 1}-vaziyat</div>
          <div class="eq-question">${q.q}</div>
          <div class="eq-options">
            ${q.options.map((opt, oIdx) => `<button type="button" class="eq-opt-btn" data-opt="${oIdx}">${opt.text}</button>`).join('')}
          </div>
        </div>
      </div>
    `;

    viewRoot.querySelectorAll('.eq-opt-btn').forEach((btn) => {
      btn.onclick = () => {
        sfx.tap();
        haptic('select');
        answers.push(Number(btn.dataset.opt));
        idx++;
        renderStep();
      };
    });
  };

  renderStep();
}

// ============================================================================
// STATS VIEW (3 sub-tabs: Statistika | Reyting | Yutuqlar)
// ============================================================================
function renderStats() {
  setHeaderMode({ showBack: false, title: 'Natijalar', hideNav: false, gameMode: false });
  const st = getState();
  const power = getBrainPower();
  const { current: rank, next: nextRank } = getRank(st.xp);
  const days = getLast7Days();
  const maxDayGames = Math.max(1, ...days.map((d) => d.games));
  const unlockedCount = st.achievements.length;
  const standings = getLeagueStandings(getDisplayName(), st.xp);

  let bodyHTML = '';

  if (statsSubTab === 'overview') {
    bodyHTML = `
      <div class="stats-strip">
        <div class="mini-stat"><div class="mini-stat-value" style="color:var(--primary);">${power}%</div><div class="mini-stat-label">Miya quvvati</div></div>
        <div class="mini-stat"><div class="mini-stat-value" style="color:var(--cat-attention);">${st.brainAge || '—'}</div><div class="mini-stat-label">Miya yoshi</div></div>
        <div class="mini-stat"><div class="mini-stat-value" style="color:#EC4899;">${st.bestEq !== null ? `${st.bestEq}%` : '—'}</div><div class="mini-stat-label">EQ ball</div></div>
      </div>

      <div class="chart-card">
        <div class="section-head" style="margin-top:0;">
          <h3 class="section-title">${rank.league} · ${rank.title}</h3>
          <span style="font-size:12px;font-weight:800;color:var(--primary);">${st.xp} XP</span>
        </div>
        <div class="progress-track" style="margin-bottom:6px;">
          <div class="progress-fill" style="width:${nextRank ? Math.min(100, Math.round(((st.xp - rank.minXp) / (nextRank.minXp - rank.minXp)) * 100)) : 100}%;"></div>
        </div>
        <div style="font-size:12px;color:var(--text-muted);font-weight:600;">
          ${nextRank ? `«${nextRank.title}» darajasigacha ${nextRank.minXp - st.xp} XP qoldi.` : 'Eng yuqori darajadasiz!'}
        </div>
      </div>

      <div class="chart-card">
        <h3 class="section-title" style="margin-bottom:4px;">Kategoriyalar muvozanati</h3>
        <div class="radar-wrap">${buildRadarSVG(CORE_RADAR_CATEGORIES, st.categoryPower)}</div>
      </div>

      <div class="chart-card">
        <div class="section-head" style="margin-top:0;">
          <h3 class="section-title">So‘nggi 7 kun</h3>
          <span style="font-size:12px;font-weight:700;color:var(--text-muted);">Mashqlar soni</span>
        </div>
        <div class="bar-chart">
          ${days.map((d) => {
            const h = d.games > 0 ? Math.max(16, Math.round((d.games / maxDayGames) * 90)) : 6;
            return `
              <div class="bar-col">
                <span style="font-size:10px;font-weight:800;color:${d.games > 0 ? 'var(--primary)' : 'transparent'};">${d.games}</span>
                <div class="bar-fill ${d.games > 0 ? 'has-val' : ''}" style="height:${h}px;"></div>
                <span class="bar-day">${d.label}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      ${st.recentRuns.length > 0 ? `
        <div class="chart-card">
          <h3 class="section-title" style="margin:0 0 10px;">Oxirgi urinishlar</h3>
          ${st.recentRuns.slice(0, 5).map((r) => `
            <div class="recent-row">
              <strong>${escapeHtml(r.title)}</strong>
              <span style="color:var(--primary);font-weight:800;">${r.score} ball · ${r.accuracy}%</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  } else if (statsSubTab === 'league') {
    const periodLabel = leaguePeriod === 'daily' ? 'Kunlik Natija' : leaguePeriod === 'weekly' ? 'Haftalik Natija' : 'Doimiy Natija';
    const periodHint = leaguePeriod === 'daily' ? 'Har kuni yangilanadi' : leaguePeriod === 'weekly' ? 'Har hafta yangilanadi' : 'Doimiy saqlanadi';
    bodyHTML = `
      <div class="diff-tabs" style="margin-bottom:12px;">
        <button type="button" class="diff-tab ${leaguePeriod === 'daily' ? 'active' : ''}" data-period="daily">Kunlik</button>
        <button type="button" class="diff-tab ${leaguePeriod === 'weekly' ? 'active' : ''}" data-period="weekly">Haftalik</button>
        <button type="button" class="diff-tab ${leaguePeriod === 'all' ? 'active' : ''}" data-period="all">Doimiy</button>
      </div>
      <div class="result-card" style="padding:14px 16px;">
        <div style="font-size:12px;font-weight:800;color:var(--text-muted);text-transform:uppercase;">${periodLabel}</div>
        <div class="result-score-big" style="font-size:32px;" id="my-rank-display">Yuklanmoqda...</div>
        <div style="font-size:12px;color:var(--text-muted);font-weight:600;">${periodHint}</div>
      </div>
      <div class="league-list" id="league-list">
        <div style="padding:20px;text-align:center;opacity:0.6;">Yuklanmoqda...</div>
      </div>
      <button type="button" class="btn btn-primary btn-block" id="btn-invite-friend" style="margin-top:12px;">
        ${ICONS.share}<span>Do‘stlarni chaqirish</span>
      </button>
    `;
  } else {
    bodyHTML = `
      <div class="section-head" style="margin-top:0;">
        <h3 class="section-title">Ochilgan yutuqlar</h3>
        <span style="font-size:12px;font-weight:800;color:var(--primary);">${unlockedCount}/${ACHIEVEMENTS.length}</span>
      </div>
      <div class="achievements-grid">
        ${ACHIEVEMENTS.map((a) => {
          const ok = st.achievements.includes(a.id);
          return `
            <div class="ach-card ${ok ? 'unlocked' : ''}">
              <div class="ach-badge">${a.icon}</div>
              <div>
                <div class="ach-title">${a.title}</div>
                <div class="ach-desc">${a.desc}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  viewRoot.innerHTML = `
    <div class="fade-in">
      <div class="diff-tabs" style="margin-bottom:14px;">
        <button type="button" class="diff-tab ${statsSubTab === 'overview' ? 'active' : ''}" data-sub="overview">Statistika</button>
        <button type="button" class="diff-tab ${statsSubTab === 'league' ? 'active' : ''}" data-sub="league">Reyting</button>
        <button type="button" class="diff-tab ${statsSubTab === 'badges' ? 'active' : ''}" data-sub="badges">Yutuqlar</button>
      </div>
      ${bodyHTML}
    </div>
  `;

  viewRoot.querySelectorAll('[data-sub]').forEach((btn) => {
    btn.onclick = () => {
      sfx.tap();
      haptic('select');
      statsSubTab = btn.dataset.sub;
      renderStats();
    };
  });

  viewRoot.querySelectorAll('[data-period]').forEach((btn) => {
    btn.onclick = () => {
      sfx.tap();
      haptic('select');
      leaguePeriod = btn.dataset.period;
      renderStats();
    };
  });

  const invBtn = viewRoot.querySelector('#btn-invite-friend');
  if (invBtn) {
    invBtn.onclick = () => handleShare(
      `Men «Miya Sinovi» o‘zbekcha aqliy mashq o‘yinida ${st.xp} XP to‘pladim (${rank.league} ligasi)!\nSen meni yenga olasanmi? 🧠🔥`
    );
  }

  // Real leaderboard yuklash
  if (statsSubTab === 'league') {
    loadRealLeaderboard(st, leaguePeriod);
  }
}

async function loadRealLeaderboard(st, period = 'all') {
  const listEl = viewRoot.querySelector('#league-list');
  const rankEl = viewRoot.querySelector('#my-rank-display');
  if (!listEl) return;

  const myName = getDisplayName();
  const tgUser = getTelegramUser();
  const periods = getPeriodXp();
  await upsertScore(myName, st.xp, tgUser?.id || null, tgUser?.username || null, periods);

  const data = await fetchLeaderboard(30, period);
  if (!data || data.length === 0) {
    listEl.innerHTML = '<div style="padding:20px;text-align:center;opacity:0.6;">Hali hech kim yo‘q. Birinchi bo‘ling!</div>';
    if (rankEl) rankEl.textContent = '#—';
    return;
  }

  const scoreOf = (p) => {
    if (period === 'daily') return p.daily_xp || 0;
    if (period === 'weekly') return p.weekly_xp || 0;
    return p.xp || 0;
  };

  const myIndex = data.findIndex((p) => p.name === myName);
  const myRank = myIndex >= 0 ? myIndex + 1 : data.length + 1;

  if (rankEl) rankEl.textContent = `#${myRank} o‘rin`;

  listEl.innerHTML = data.map((p, i) => {
    const isMe = p.name === myName;
    const rank = i + 1;
    const score = scoreOf(p);
    const league = score >= 1600 ? 'Oltin' : score >= 800 ? 'Kumush' : 'Bronza';
    return `
      <div class="league-row ${isMe ? 'is-me' : ''} ${rank <= 3 ? `top-${rank}` : ''}">
        <div class="league-rank">${rank}</div>
        <div class="league-info">
          <div class="league-name">${escapeHtml(p.name)} ${isMe ? '(Siz)' : ''}</div>
          <div class="league-tag">${league} ligasi</div>
        </div>
        <div class="league-xp">${score} XP</div>
      </div>
    `;
  }).join('');
}


// ============================================================================
// SETTINGS VIEW
// ============================================================================
function renderSettings() {
  setHeaderMode({ showBack: false, title: 'Sozlamalar', hideNav: false, gameMode: false });
  const st = getState();
  const tgUser = getTelegramUser();

  viewRoot.innerHTML = `
    <div class="fade-in">
      <div class="settings-group">
        <div class="setting-row" style="flex-direction:column;align-items:stretch;">
          <div>
            <div class="setting-title">O‘yinchi ismi</div>
            <div class="setting-desc">${tgUser ? `Telegram profilingizdan olindi: ${escapeHtml(tgUser.firstName)}` : 'O‘yin va natija kartalarida ko‘rinadi'}</div>
          </div>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <input type="text" id="input-name" class="text-input" maxlength="28" value="${escapeHtml(st.playerName || tgUser?.firstName || '')}" placeholder="Ismingizni kiriting" />
            <button type="button" class="btn btn-primary" id="btn-save-name" style="padding:10px 14px;">Saqlash</button>
          </div>
        </div>
      </div>

      <div class="settings-group">
        <div class="setting-row">
          <div>
            <div class="setting-title">Ovoz effektlari</div>
            <div class="setting-desc">To‘g‘ri/xato javob va taymer tovushlari</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="sw-sound" ${st.settings.sound ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-title">Vibratsiya (Haptic)</div>
            <div class="setting-desc">Telegram va telefonda yengil tebranish</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="sw-haptic" ${st.settings.haptics ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>
        <div class="setting-row" style="flex-direction:column;align-items:stretch;">
          <div class="setting-title" style="margin-bottom:8px;">Mavzu ko‘rinishi</div>
          <div class="diff-tabs" style="margin:0;">
            ${[
              { id: 'auto', label: 'Avto' },
              { id: 'light', label: 'Yorug‘' },
              { id: 'dark', label: 'Qorong‘i' },
            ].map((t) => `<button type="button" class="diff-tab ${st.settings.theme === t.id ? 'active' : ''}" data-theme-pref="${t.id}">${t.label}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="settings-group">
        <div class="setting-row">
          <div>
            <div class="setting-title">Natijalarni tozalash</div>
            <div class="setting-desc">Barcha rekordlar va statistikani nolga tushirish</div>
          </div>
          <button type="button" class="btn btn-danger" id="btn-reset" style="padding:10px 14px;font-size:13px;">Tozalash</button>
        </div>
      </div>

      <div style="text-align:center;font-size:12px;color:var(--text-soft);font-weight:600;margin-top:8px;">
        Miya Sinovi v2.0 · 10 mini-o‘yin · ${isTelegramApp() ? 'Telegram Mini App' : 'Brauzer ko‘rinishi'}
      </div>
    </div>
  `;

  viewRoot.querySelector('#btn-save-name').onclick = () => {
    setPlayerName(viewRoot.querySelector('#input-name').value);
    sfx.tap();
    showToast('Ism saqlandi!');
  };
  viewRoot.querySelector('#sw-sound').onchange = (e) => {
    updateSettings({ sound: e.target.checked });
    applyAudioAndHaptics();
    if (e.target.checked) sfx.tap();
  };
  viewRoot.querySelector('#sw-haptic').onchange = (e) => {
    updateSettings({ haptics: e.target.checked });
    applyAudioAndHaptics();
    haptic('light');
  };
  viewRoot.querySelectorAll('[data-theme-pref]').forEach((btn) => {
    btn.onclick = () => {
      updateSettings({ theme: btn.dataset.themePref });
      applyTheme();
      sfx.tap();
      renderSettings();
    };
  });
  viewRoot.querySelector('#btn-reset').onclick = () => {
    openModal({
      title: 'Natijalarni tozalash',
      text: 'Haqiqatan ham barcha rekordlar, XP, seriya va yutuqlarni o‘chirmoqchimisiz?',
      confirmText: 'Ha, o‘chirish',
      danger: true,
      onConfirm: () => {
        resetState();
        showToast('Barcha natijalar tozalandi');
        renderSettings();
      },
    });
  };
}

// ============================================================================
// UTILITIES
// ============================================================================
function confirmExitGame(onExit) {
  openModal({
    title: 'Mashqdan chiqish',
    text: 'Hozirgi urinish natijasi saqlanmaydi. Chiqishni xohlaysizmi?',
    confirmText: 'Chiqish',
    cancelText: 'Davom etish',
    danger: true,
    onConfirm: () => {
      stopActiveGame();
      onExit();
    },
  });
}



function openDuelPicker() {
  const st = getState();
  const options = GAMES_META.filter((g) => !g.locked || isGameUnlocked(g.id));
  viewRoot.innerHTML = `
    <div class="fade-in">
      <div class="section-head" style="margin-top:0;">
        <h3 class="section-title">Bellashuv uchun o‘yin</h3>
      </div>
      <div class="games-grid">
        ${options.map((g) => `
          <button type="button" class="game-card" data-duel="${g.id}">
            <div class="game-card-top">
              <div class="game-icon" style="background:linear-gradient(135deg, ${g.color}, ${g.colorDark});">${g.icon}</div>
            </div>
            <div class="game-title">${g.title}</div>
            <div class="game-best"><span>Rekord</span><strong>${st.bestScores[g.id] || 0}</strong></div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
  setHeaderMode({ showBack: true, title: 'Bellashuv', hideNav: false, onBack: () => navigateTab('home') });
  viewRoot.querySelectorAll('[data-duel]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.duel;
      const best = st.bestScores[id] || 0;
      if (best <= 0) {
        showToast('Avval o‘ynab rekord qo‘ying');
        openGameBriefing(id);
        return;
      }
      startChallenge(id, best);
    };
  });
}

async function startChallenge(gameId, score) {
  const g = getGameMeta(gameId);
  if (!g) return;
  const myName = getDisplayName();
  const tgUser = getTelegramUser();
  const useScore = score > 0 ? score : (getState().bestScores[gameId] || 0);
  if (useScore <= 0) {
    showToast('Avval o‘ynab ball to‘plang, keyin chaqiring');
    return;
  }
  const link = buildChallengeLink(gameId, useScore, myName, tgUser?.id || null);
  const text = challengeInviteText(g.title, myName, useScore);
  sfx.tap();
  if (window.Telegram?.WebApp?.openTelegramLink) {
    const share = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
    window.Telegram.WebApp.openTelegramLink(share);
  } else if (navigator.share) {
    try { await navigator.share({ title: 'Bellashuv', text, url: link }); } catch {}
  } else {
    try {
      await navigator.clipboard.writeText(`${text}\n${link}`);
      showToast('Havola nusxalandi');
    } catch {
      showToast('Ulashish imkoni bo‘lmadi');
    }
  }
}

async function handleShare(text) {
  sfx.tap();
  const res = await shareResult(text);
  if (res.ok && res.method === 'clipboard') {
    showToast('Natija nusxalandi! Endi ulashishingiz mumkin.');
  } else if (!res.ok && res.method !== 'cancel') {
    showToast('Ulashish imkoni bo‘lmadi');
  }
}

async function handleCardDownload(opts) {
  sfx.tap();
  try {
    await downloadShareCard({ ...opts, playerName: getDisplayName() });
    showToast('Natija kartasi tayyor!');
  } catch {
    showToast('Karta yaratishda xatolik');
  }
}

function notifyAchievements(ids) {
  if (!ids || ids.length === 0) return;
  const ach = ACHIEVEMENTS.find((a) => a.id === ids[0]);
  if (ach) {
    setTimeout(() => showToast(`Yangi yutuq: ${ach.title}!`, 3000), 450);
  }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
function init() {
  initTelegram();
  applyAudioAndHaptics();
  applyTheme();

  btnSound.onclick = () => {
    const next = !getState().settings.sound;
    updateSettings({ sound: next });
    applyAudioAndHaptics();
    if (next) sfx.tap();
    showToast(next ? 'Ovoz yoqildi' : 'Ovoz o‘chirildi', 1400);
  };

  btnTheme.onclick = () => {
    const current = resolveTheme();
    updateSettings({ theme: current === 'dark' ? 'light' : 'dark' });
    applyTheme();
    sfx.tap();
    haptic('select');
  };

  document.querySelectorAll('.nav-tab').forEach((tabBtn) => {
    tabBtn.onclick = () => {
      sfx.tap();
      haptic('select');
      navigateTab(tabBtn.dataset.tab);
    };
  });

  const incoming = parseChallengeFromUrl();
  if (incoming) {
    pendingChallenge = incoming;
    savePending(incoming);
    try {
      const clean = location.pathname + location.hash;
      history.replaceState(null, '', clean);
    } catch {}
  } else {
    pendingChallenge = getPending();
  }

  navigateTab('home');
  if (pendingChallenge && getGameMeta(pendingChallenge.gameId)) {
    setTimeout(() => openGameBriefing(pendingChallenge.gameId), 350);
  }
}

init();
