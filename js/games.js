// All 10 Cognitive Mini-Games + Stress Test for Miya Sinovi v2.0

import { sfx } from './audio.js';
import { haptic } from './telegram.js';
import { ICONS, spawnFx } from './ui.js';

export const FOLDERS = [
  { id: 'mantiq', title: 'Mantiq', color: '#8B5CF6', icon: '🧠' },
  { id: 'xotira', title: 'Xotira', color: '#3B82F6', icon: '🃏' },
  { id: 'diqqat', title: 'Diqqat', color: '#10B981', icon: '🎯' },
  { id: 'etibor', title: 'Eʼtibor', color: '#06B6D4', icon: '👁️' },
  { id: 'hisob', title: 'Hisob', color: '#F59E0B', icon: '🔢' },
  { id: 'reaksiya', title: 'Reaksiya', color: '#F43F5E', icon: '⚡' },
  { id: 'maxsus', title: 'Maxsus', color: '#6366F1', icon: '💡' },
];

export const GAMES_META = [
  {
    id: 'calc',
    folderId: 'hisob',
    catId: 'calc',
    title: 'Tezkor Hisob',
    short: 'Hisob',
    category: 'Hisob-kitob',
    desc: 'Misollarni tez yeching va kombo seriyasini ushlab turing.',
    color: '#F59E0B',
    colorDark: '#B45309',
    soft: 'var(--cat-calc-soft)',
    duration: 45,
    icon: ICONS.calc,
  },
  {
    id: 'memory',
    folderId: 'xotira',
    catId: 'memory',
    title: 'Xotira Kataklari',
    short: 'Xotira',
    category: 'Xotira',
    desc: 'Yongan kataklarni eslab qolib, xatosiz takrorlang.',
    color: '#3B82F6',
    colorDark: '#1D4ED8',
    soft: 'var(--cat-memory-soft)',
    duration: 45,
    icon: ICONS.memory,
  },
  {
    id: 'pairs',
    folderId: 'xotira',
    catId: 'memory',
    title: 'Juftini Top',
    short: 'Xotira',
    category: 'Xotira',
    desc: 'Kartochkalarni ochib, bir xil juftlarni eng kam yurishda toping.',
    color: '#2563EB',
    colorDark: '#1E40AF',
    soft: 'var(--cat-memory-soft)',
    duration: 50,
    icon: ICONS.pairs,
    isNew: true,
  },
  {
    id: 'anagram',
    folderId: 'mantiq',
    catId: 'logic',
    title: 'So‘z Anagramma',
    short: 'Mantiq',
    category: 'So‘z & Mantiq',
    desc: 'Aralash harflardan o‘zbekcha so‘zni tez yig‘ing.',
    color: '#7C3AED',
    colorDark: '#5B21B6',
    soft: 'var(--cat-logic-soft)',
    duration: 55,
    icon: ICONS.anagram,
    isNew: true,
  },
  {
    id: 'attention',
    folderId: 'diqqat',
    catId: 'attention',
    title: 'Ranglar Tuzog‘i',
    short: 'Diqqat',
    category: 'Diqqat',
    desc: 'Shrift rangi yoki so‘z ma’nosini adashmasdan tanlang.',
    color: '#10B981',
    colorDark: '#047857',
    soft: 'var(--cat-attention-soft)',
    duration: 45,
    icon: ICONS.attention,
  },
  {
    id: 'schulte',
    folderId: 'diqqat',
    catId: 'attention',
    title: 'Raqam Tartibi',
    short: 'Diqqat',
    category: 'Shulte Jadvali',
    desc: 'Aralash sonlarni ketma-ket eng tez bosib chiqing.',
    color: '#059669',
    colorDark: '#065F46',
    soft: 'var(--cat-attention-soft)',
    duration: 45,
    icon: ICONS.schulte,
    isNew: true,
  },
  {
    id: 'visual',
    folderId: 'etibor',
    catId: 'visual',
    title: 'Vizual Ko‘z',
    short: 'Eʼtibor',
    category: 'Vizual',
    desc: 'Farqli shaklni yoki ko‘proq nuqtali tomonni tez toping.',
    color: '#06B6D4',
    colorDark: '#0E7490',
    soft: 'var(--cat-visual-soft)',
    duration: 45,
    icon: ICONS.visual,
  },
  {
    id: 'reaction',
    folderId: 'reaksiya',
    catId: 'reaction',
    title: 'Chaqmoq Reaksiya',
    short: 'Reaksiya',
    category: 'Reaksiya',
    desc: 'Yashil signal va nishonlarga chaqmoqdek tez bosing.',
    color: '#F43F5E',
    colorDark: '#BE123C',
    soft: 'var(--cat-reaction-soft)',
    duration: 40,
    icon: ICONS.reaction,
  },
  {
    id: 'flanker',
    folderId: 'etibor',
    catId: 'reaction',
    title: 'Tezkor Yo‘nalish',
    short: 'Eʼtibor',
    category: 'Reaksiya',
    desc: 'Chalg‘ituvchi strelkalar ichidan o‘rta yoki ko‘pchilik tomonini toping.',
    color: '#E11D48',
    colorDark: '#9F1239',
    soft: 'var(--cat-reaction-soft)',
    duration: 40,
    icon: ICONS.flanker,
    isNew: true,
  },
  {
    id: 'flycatcher',
    folderId: 'diqqat',
    catId: 'attention',
    title: 'Chivin Tutuvchi',
    short: 'Diqqat',
    category: 'Diqqat',
    desc: 'Hashoratlar uchadi, qurbaqalar yeydi. Qaysi qurbaqa qaysi hashoratni yeganini eslab qoling.',
    color: '#22C55E',
    colorDark: '#15803D',
    soft: 'var(--cat-attention-soft)',
    duration: 45,
    icon: ICONS.reaction,
    isNew: true,
    locked: true,
  },
  {
    id: 'rabbitpath',
    folderId: 'xotira',
    catId: 'memory',
    title: 'Quyon Yo‘li',
    short: 'Xotira',
    category: 'Xotira',
    desc: 'Quyon gulzor yonidan yuguradi. Yo‘lni eslab, burchak nuqtalarini ulang.',
    color: '#F59E0B',
    colorDark: '#B45309',
    soft: 'var(--cat-memory-soft)',
    duration: 50,
    icon: ICONS.memory,
    isNew: true,
  },
  {
    id: 'cubes',
    folderId: 'mantiq',
    catId: 'logic',
    title: 'Kub Raqam',
    short: 'Mantiq',
    category: 'Mantiq',
    desc: 'Raqam kataklari sekin sariq va ko‘kka o‘zgaradi. Qolgani ko‘k.',
    color: '#16A34A',
    colorDark: '#166534',
    soft: 'var(--cat-logic-soft)',
    duration: 45,
    icon: ICONS.cubes,
    isNew: true,
  },
  {
    id: 'mimic',
    folderId: 'mantiq',
    catId: 'logic',
    title: 'Soya Mevalari',
    short: 'Mantiq',
    category: 'Mantiq',
    desc: 'Qutidagi qora soya qaysi mevaga o‘xshaydi? Mos mevalarni tanlang.',
    color: '#F97316',
    colorDark: '#C2410C',
    soft: 'var(--cat-logic-soft)',
    duration: 45,
    icon: ICONS.mimic,
    isNew: true,
    locked: true,
  },
];

export function getGameMeta(id) {
  return GAMES_META.find((g) => g.id === id) || GAMES_META[0];
}

// Helpers
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function uniqueOptions(answer, generator, count = 4) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < count && guard < 80) {
    guard++;
    const candidate = generator();
    if (candidate !== answer && Number.isFinite(candidate) && candidate >= 0) {
      set.add(candidate);
    }
  }
  while (set.size < count) set.add(answer + set.size * 2 + 1);
  return shuffle([...set]);
}

// Shared Game Runner Shell
export function mountMiniGame({ container, gameId, difficulty = 'medium', durationOverride = null, labelBadge = null, onFinish }) {
  const meta = getGameMeta(gameId);
  const duration = durationOverride || meta.duration;

  let destroyed = false;
  let score = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let combo = 0;
  let maxCombo = 0;
  let timeLeft = duration;
  const timers = new Set();

  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!destroyed) fn();
    }, ms);
    timers.add(id);
    return id;
  };

  const clearAllTimers = () => {
    timers.forEach((id) => clearTimeout(id));
    timers.clear();
  };

  container.innerHTML = `
    <div class="game-shell fade-in">
      <div class="game-hud">
        <div class="hud-item">
          <span class="hud-label">Ball</span>
          <span class="hud-val" id="hud-score">0</span>
        </div>
        <div class="hud-timer" id="hud-timer">${timeLeft}s</div>
        <div class="hud-item right">
          <span class="hud-label">To‘g‘ri</span>
          <span class="hud-val" id="hud-correct">0</span>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" id="hud-progress" style="background:${meta.color};"></div>
      </div>
      <div class="combo-bar">
        <span class="stage-pill" id="stage-pill">${labelBadge || meta.category}</span>
        <span class="combo-badge hidden" id="combo-badge">×2 Kombo</span>
      </div>
      <div class="game-stage" id="game-stage"></div>
    </div>
  `;

  const scoreEl = container.querySelector('#hud-score');
  const correctEl = container.querySelector('#hud-correct');
  const timerEl = container.querySelector('#hud-timer');
  const progEl = container.querySelector('#hud-progress');
  const comboEl = container.querySelector('#combo-badge');
  const stageEl = container.querySelector('#game-stage');

  const updateHud = () => {
    scoreEl.textContent = String(score);
    correctEl.textContent = String(correctCount);
    const mult = combo >= 8 ? 4 : combo >= 5 ? 3 : combo >= 3 ? 2 : 1;
    if (combo >= 2) {
      comboEl.textContent = `${combo} seriya · ×${mult}`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }
  };

  const flashStage = (ok) => {
    stageEl.classList.remove('flash-ok', 'flash-bad');
    void stageEl.offsetWidth;
    stageEl.classList.add(ok ? 'flash-ok' : 'flash-bad');
    later(() => stageEl.classList.remove('flash-ok', 'flash-bad'), 300);
  };

  const api = {
    difficulty,
    stageEl,
    later,
    isDestroyed: () => destroyed,
    addCorrect(base = 80, anchor = null, customLabel = null) {
      correctCount += 1;
      combo += 1;
      if (combo > maxCombo) maxCombo = combo;
      const mult = combo >= 8 ? 4 : combo >= 5 ? 3 : combo >= 3 ? 2 : 1;
      const diffMult = difficulty === 'easy' ? 0.7 : difficulty === 'hard' ? 1.45 : 1;
      const pts = Math.round(base * (1 + (mult - 1) * 0.35) * diffMult);
      score += pts;
      sfx.correct(combo);
      haptic(combo >= 5 ? 'medium' : 'light');
      flashStage(true);
      spawnFx(customLabel || `+${pts}`, mult >= 2 ? 'bonus' : 'ok', anchor);
      updateHud();
    },
    addWrong(penalty = 0, anchor = null, customLabel = 'Xato!') {
      wrongCount += 1;
      combo = 0;
      if (penalty > 0) score = Math.max(0, score - penalty);
      sfx.wrong();
      haptic('error');
      flashStage(false);
      spawnFx(customLabel, 'bad', anchor);
      updateHud();
    },
  };

  const finishGame = () => {
    if (destroyed) return;
    destroyed = true;
    clearInterval(tickInterval);
    clearAllTimers();
    const total = correctCount + wrongCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    onFinish({
      gameId,
      score,
      correctCount,
      wrongCount,
      accuracy,
      maxCombo,
      duration,
    });
  };

  const tickInterval = setInterval(() => {
    if (destroyed) return;
    timeLeft = Math.max(0, timeLeft - 1);
    timerEl.textContent = `${timeLeft}s`;
    const pct = (timeLeft / duration) * 100;
    progEl.style.width = `${pct}%`;
    if (timeLeft <= 8 && timeLeft > 0) {
      timerEl.classList.add('urgent');
      sfx.tick();
    }
    if (timeLeft <= 0) {
      finishGame();
    }
  }, 1000);

  const runners = {
    calc: runCalcGame,
    memory: runMemoryGame,
    pairs: runPairsGame,
    logic: runLogicGame,
    anagram: runAnagramGame,
    attention: runAttentionGame,
    schulte: runSchulteGame,
    visual: runVisualGame,
    reaction: runReactionGame,
    flanker: runFlankerGame,
    flycatcher: runFlyCatcherGame,
    rabbitpath: runRabbitPathGame,
    mimic: runMimicGame,
    cubes: runCubeDigitGame,
  };
  (runners[gameId] || runCalcGame)(api);

  return {
    destroy() {
      destroyed = true;
      clearInterval(tickInterval);
      clearAllTimers();
    },
    getScore: () => score,
  };
}

// ============================================================================
// 1. TEZKOR HISOB
// ============================================================================
function genCalcQuestion(difficulty, round) {
  const level = difficulty === 'easy' ? 0 : difficulty === 'hard' ? 2 : 1;
  const maxAdd = level === 0 ? 18 : level === 1 ? 45 + round * 2 : 85 + round * 3;
  const ops = level === 0 ? ['+', '-'] : level === 1 ? ['+', '-', '×', '÷'] : ['+', '-', '×', '÷', 'cmp'];
  const op = pick(ops);

  if (op === 'cmp') {
    const a1 = rand(5, 22);
    const a2 = rand(2, 9);
    const lhs = a1 + a2;
    const rhs = lhs + pick([-4, -2, -1, 0, 1, 2, 4]);
    const expr = `${a1} + ${a2}  ?  ${rhs}`;
    const answer = lhs > rhs ? '>' : lhs < rhs ? '<' : '=';
    return { label: 'Qaysi belgi to‘g‘ri?', prompt: expr, options: ['<', '=', '>'], answer, cols: 3 };
  }

  let a, b, answer, prompt;
  if (op === '+') {
    a = rand(3, maxAdd);
    b = rand(2, Math.min(35, maxAdd));
    answer = a + b;
    prompt = `${a} + ${b} = ?`;
  } else if (op === '-') {
    a = rand(10, maxAdd);
    b = rand(2, a - 1);
    answer = a - b;
    prompt = `${a} − ${b} = ?`;
  } else if (op === '×') {
    a = rand(2, level === 2 ? 14 : 11);
    b = rand(2, level === 2 ? 12 : 9);
    answer = a * b;
    prompt = `${a} × ${b} = ?`;
  } else {
    b = rand(2, level === 2 ? 12 : 9);
    answer = rand(2, level === 2 ? 14 : 11);
    a = b * answer;
    prompt = `${a} ÷ ${b} = ?`;
  }

  const options = uniqueOptions(answer, () => answer + pick([-10, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 10]), 4);
  return { label: 'To‘g‘ri javobni tanlang', prompt, options, answer, cols: 2 };
}

function runCalcGame(api) {
  let round = 0;
  const next = () => {
    if (api.isDestroyed()) return;
    round++;
    const q = genCalcQuestion(api.difficulty, round);
    let locked = false;

    api.stageEl.innerHTML = `
      <div class="question-label">${q.label}</div>
      <div class="question-prompt">${q.prompt}</div>
      <div class="answer-grid ${q.cols === 3 ? 'cols-3' : ''}">
        ${q.options.map((o) => `<button type="button" class="ans-btn" data-val="${o}">${o}</button>`).join('')}
      </div>
    `;

    api.stageEl.querySelectorAll('.ans-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked || api.isDestroyed()) return;
        locked = true;
        const ok = String(btn.dataset.val) === String(q.answer);
        if (ok) {
          btn.classList.add('correct');
          api.addCorrect(85, btn);
        } else {
          btn.classList.add('wrong');
          api.stageEl.querySelectorAll('.ans-btn').forEach((b) => {
            if (String(b.dataset.val) === String(q.answer)) b.classList.add('correct');
          });
          api.addWrong(20, btn);
        }
        api.later(next, ok ? 210 : 480);
      });
    });
  };
  next();
}

// ============================================================================
// 2. XOTIRA KATAKLARI
// ============================================================================
function runMemoryGame(api) {
  let level = api.difficulty === 'easy' ? 1 : api.difficulty === 'hard' ? 3 : 2;
  let round = 0;

  const startRound = () => {
    if (api.isDestroyed()) return;
    round++;
    const gridSize = level <= 2 ? 3 : level <= 5 ? 4 : 5;
    const total = gridSize * gridSize;
    const targetCount = Math.min(total - 3, 2 + level);
    const orderedMode = api.difficulty === 'hard' && round >= 2;
    const targets = shuffle([...Array(total).keys()]).slice(0, targetCount);
    const targetSet = new Set(targets);
    const found = new Set();
    let phase = 'show';

    api.stageEl.innerHTML = `
      <div class="question-label" id="mem-status">Eslab qoling...</div>
      <div class="memory-grid" style="grid-template-columns:repeat(${gridSize}, 1fr);">
        ${Array.from({ length: total }, (_, i) => `<button type="button" class="mem-cell" data-idx="${i}" disabled></button>`).join('')}
      </div>
      <div class="question-label" style="margin-top:8px;">
        Daraja ${round} · <strong>${targetCount} ta katak</strong>${orderedMode ? ' (tartib bilan)' : ''}
      </div>
    `;
    const cells = [...api.stageEl.querySelectorAll('.mem-cell')];
    const statusEl = api.stageEl.querySelector('#mem-status');

    if (orderedMode) {
      targets.forEach((cellIdx, step) => {
        api.later(() => {
          cells[cellIdx].classList.add('lit');
          cells[cellIdx].textContent = String(step + 1);
          sfx.flash(step);
          api.later(() => {
            cells[cellIdx].classList.remove('lit');
            cells[cellIdx].textContent = '';
          }, 520);
        }, 280 + step * 580);
      });
      api.later(() => {
        phase = 'play';
        statusEl.textContent = 'Endi tartib bilan bosing!';
        cells.forEach((c) => { c.disabled = false; });
      }, 280 + targets.length * 580 + 260);
    } else {
      api.later(() => {
        targets.forEach((idx) => cells[idx].classList.add('lit'));
        sfx.flash(2);
      }, 220);

      const showMs = Math.max(850, 1450 - (api.difficulty === 'hard' ? 260 : 0) + targetCount * 110);
      api.later(() => {
        cells.forEach((c) => {
          c.classList.remove('lit');
          c.disabled = false;
        });
        phase = 'play';
        statusEl.textContent = `Qaysi ${targetCount} ta katak yondi?`;
      }, 220 + showMs);
    }

    cells.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (phase !== 'play' || api.isDestroyed()) return;
        const idx = Number(btn.dataset.idx);
        if (found.has(idx)) return;
        const ok = orderedMode ? idx === targets[found.size] : targetSet.has(idx);

        if (ok) {
          found.add(idx);
          btn.classList.add('found');
          if (orderedMode) btn.textContent = String(found.size);
          btn.disabled = true;
          sfx.flash(found.size);
          haptic('select');
          if (found.size === targetCount) {
            phase = 'done';
            api.addCorrect(120 + level * 20, btn, `+${120 + level * 20} Zo‘r!`);
            level = Math.min(7, level + 1);
            api.later(startRound, 520);
          }
        } else {
          phase = 'done';
          btn.classList.add('wrong');
          targets.forEach((tIdx) => {
            if (!found.has(tIdx)) cells[tIdx].classList.add('missed');
          });
          cells.forEach((c) => { c.disabled = true; });
          api.addWrong(25, btn, 'Adashdingiz!');
          level = Math.max(1, level - 1);
          api.later(startRound, 820);
        }
      });
    });
  };
  startRound();
}

// ============================================================================
// 3. JUFTINI TOP (NEW — Card Match Memory)
// ============================================================================
const PAIR_SYMBOLS = [
  { key: 'star', emoji: '★', bg: '#F59E0B' },
  { key: 'bolt', emoji: '⚡', bg: '#3B82F6' },
  { key: 'heart', emoji: '♥', bg: '#EC4899' },
  { key: 'leaf', emoji: '✿', bg: '#10B981' },
  { key: 'moon', emoji: '☾', bg: '#6366F1' },
  { key: 'gem', emoji: '◆', bg: '#06B6D4' },
  { key: 'sun', emoji: '☀', bg: '#F97316' },
  { key: 'crown', emoji: '♛', bg: '#8B5CF6' },
];

function runPairsGame(api) {
  let round = 0;

  const startBoard = () => {
    if (api.isDestroyed()) return;
    round++;
    const pairCount = api.difficulty === 'easy'
      ? (round === 1 ? 3 : 4)
      : api.difficulty === 'hard'
        ? (round === 1 ? 6 : 8)
        : (round === 1 ? 4 : 6);
    const cols = pairCount <= 3 ? 3 : 4;
    const chosen = shuffle(PAIR_SYMBOLS).slice(0, pairCount);
    const deck = shuffle([...chosen, ...chosen]);

    let firstIdx = null;
    let lock = true;
    let matchedCount = 0;

    api.stageEl.innerHTML = `
      <div class="question-label" id="pairs-lbl">Kartalarni eslab qoling...</div>
      <div class="pairs-grid" style="grid-template-columns:repeat(${cols}, 1fr);">
        ${deck.map((card, i) => `
          <button type="button" class="pair-card flipped" data-idx="${i}" style="--card-color:${card.bg};">
            <span class="pair-face front">${card.emoji}</span>
            <span class="pair-face back">?</span>
          </button>
        `).join('')}
      </div>
      <div class="question-label" style="margin-top:8px;">${round}-doska · <strong>${pairCount} ta juft</strong></div>
    `;

    const buttons = [...api.stageEl.querySelectorAll('.pair-card')];
    const lbl = api.stageEl.querySelector('#pairs-lbl');

    // Quick initial peek
    api.later(() => {
      buttons.forEach((b) => b.classList.remove('flipped'));
      lock = false;
      if (lbl) lbl.textContent = 'Bir xil juftlarni oching';
    }, api.difficulty === 'hard' ? 850 : 1200);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (lock || api.isDestroyed()) return;
        const idx = Number(btn.dataset.idx);
        if (btn.classList.contains('flipped') || btn.classList.contains('matched')) return;

        btn.classList.add('flipped');
        sfx.flash(idx % 6);
        haptic('select');

        if (firstIdx === null) {
          firstIdx = idx;
          return;
        }

        const prevIdx = firstIdx;
        firstIdx = null;
        if (deck[prevIdx].key === deck[idx].key) {
          buttons[prevIdx].classList.add('matched');
          buttons[idx].classList.add('matched');
          matchedCount++;
          api.addCorrect(110, btn, matchedCount === pairCount ? 'Doska tozalandi!' : '+Juft!');
          if (matchedCount === pairCount) {
            lock = true;
            api.later(startBoard, 550);
          }
        } else {
          lock = true;
          api.addWrong(10, btn, 'Mos kelmadi');
          api.later(() => {
            buttons[prevIdx].classList.remove('flipped');
            buttons[idx].classList.remove('flipped');
            lock = false;
          }, 560);
        }
      });
    });
  };
  startBoard();
}

// ============================================================================
// 4. MANTIQIY ZANJIR
// ============================================================================
function genLogicQuestion(difficulty) {
  const mode = pick(difficulty === 'easy' ? ['add', 'sub', 'mul'] : ['add', 'sub', 'mul', 'step', 'alt', 'sq']);

  if (mode === 'add') {
    const start = rand(1, 20);
    const step = rand(2, difficulty === 'easy' ? 7 : 13);
    const seq = [0, 1, 2, 3].map((i) => start + i * step);
    const answer = start + 4 * step;
    return { label: 'Keyingi sonni toping', seq, answer, options: uniqueOptions(answer, () => answer + pick([-step, -2, -1, 1, 2, step, 3]), 4) };
  }
  if (mode === 'sub') {
    const step = rand(3, 11);
    const start = rand(38, 95);
    const seq = [0, 1, 2, 3].map((i) => start - i * step);
    const answer = start - 4 * step;
    return { label: 'Qonuniyatni davom ettiring', seq, answer, options: uniqueOptions(answer, () => answer + pick([-step, -3, -2, 2, 3, step]), 4) };
  }
  if (mode === 'mul') {
    const start = rand(1, 4);
    const ratio = difficulty === 'hard' ? pick([2, 3]) : 2;
    const seq = [0, 1, 2, 3].map((i) => start * Math.pow(ratio, i));
    const answer = start * Math.pow(ratio, 4);
    return { label: 'Keyingi son qaysi?', seq, answer, options: uniqueOptions(answer, () => answer + pick([-start * 4, -8, -4, 4, 8, start * 6]), 4) };
  }
  if (mode === 'step') {
    const base = rand(1, 10);
    const d0 = rand(1, 3);
    const seq = [base];
    for (let i = 0; i < 3; i++) seq.push(seq[seq.length - 1] + d0 + i);
    const answer = seq[seq.length - 1] + d0 + 3;
    return { label: 'Farq oshib bormoqda — keyingisi?', seq, answer, options: uniqueOptions(answer, () => answer + pick([-3, -2, -1, 1, 2, 3, 4]), 4) };
  }
  if (mode === 'alt') {
    const start = rand(10, 28);
    const a = rand(4, 9);
    const b = rand(1, 3);
    const seq = [start, start + a, start + a - b, start + 2 * a - b];
    const answer = seq[3] - b;
    return { label: 'Navbatli amal — keyingisi?', seq, answer, options: uniqueOptions(answer, () => answer + pick([-4, -2, -1, 1, 2, 4, a]), 4) };
  }
  const offset = rand(1, 5);
  const shift = rand(0, 3);
  const seq = [0, 1, 2, 3].map((i) => (offset + i) * (offset + i) + shift);
  const answer = (offset + 4) * (offset + 4) + shift;
  return { label: 'Mantiqiy qator — keyingi son?', seq, answer, options: uniqueOptions(answer, () => answer + pick([-6, -4, -2, 2, 4, 6, 9]), 4) };
}

function runLogicGame(api) {
  const next = () => {
    if (api.isDestroyed()) return;
    const q = genLogicQuestion(api.difficulty);
    let locked = false;

    api.stageEl.innerHTML = `
      <div class="question-label">${q.label}</div>
      <div class="question-prompt seq">
        ${q.seq.map((n) => `<span class="seq-box">${n}</span>`).join('')}
        <span class="seq-box mystery">?</span>
      </div>
      <div class="answer-grid">
        ${q.options.map((o) => `<button type="button" class="ans-btn" data-val="${o}">${o}</button>`).join('')}
      </div>
    `;

    api.stageEl.querySelectorAll('.ans-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked || api.isDestroyed()) return;
        locked = true;
        const ok = Number(btn.dataset.val) === q.answer;
        if (ok) {
          btn.classList.add('correct');
          api.addCorrect(110, btn);
        } else {
          btn.classList.add('wrong');
          api.stageEl.querySelectorAll('.ans-btn').forEach((b) => {
            if (Number(b.dataset.val) === q.answer) b.classList.add('correct');
          });
          api.addWrong(20, btn);
        }
        api.later(next, ok ? 260 : 580);
      });
    });
  };
  next();
}

// ============================================================================
// 5. SO‘Z ANAGRAMMA (NEW — Uzbek Word Unscramble)
// ============================================================================
const UZ_WORDS = {
  easy: [
    ['OLMA', 'Meva'], ['KITOB', 'Bilim manbai'], ['QALAM', 'Yozuv quroli'], ['BOLA', 'Yosh inson'],
    ['DARYO', 'Katta suv'], ['OSMON', 'Yuqori moviy'], ['BAHOR', 'Fasl'], ['SHAHAR', 'Katta maskan'],
    ['BAXTLI', 'Quvonchli'], ['SUVLI', 'Namlik'], ['DAFTAR', 'Maktab buyumi'], ['OVOZ', 'Tovush'],
    ['YULDUZ', 'Tungi nur'], ['QUYOSH', 'Issiq yoritkich'], ['OLTIN', 'Qimmatbaho metall'], ['BULUT', 'Osmon pardasi'],
    ['DARAXT', 'Yashil o‘simlik'], ['ESHKAK', 'Qayiq asbobi'], ['SHAMOL', 'Havo harakati'], ['TEMIR', 'Qattiq metall'],
  ],
  medium: [
    ['MANTIQ', 'To‘g‘ri fikr'], ['XOTIRA', 'Eslab qolish'], ['DIQQAT', 'Jamlangan ong'], ['TEZLIK', 'Harakat sur’ati'],
    ['DASTUR', 'Ilova rejasi'], ['MAKTAB', 'Ta’lim joyi'], ['SAMOLYOT', 'Havo transporti'], ['HAMKOR', 'Birga ishlovchi'],
    ['BILIMDON', 'Ko‘p o‘qigan'], ['TADBIR', 'Uchrashuv'], ['HARAKAT', 'Intilish'], ['NATIJA', 'Yakuniy ko‘rsatkich'],
    ['MUZEY', 'Tarix maskani'], ['MEHMON', 'Hurmatli tashrif'], ['VAZIFA', 'Topshiriq'], ['QUVVAT', 'Kuch'],
    ['SARDOR', 'Yetakchi'], ['MARRA', 'Finish chizig‘i'], ['SHIFOKOR', 'Davolovchi'], ['KEMA', 'Dengiz transporti'],
  ],
  hard: [
    ['INTIZOM', 'Tartib va reja'], ['MUKOFOT', 'Yutuq sovrini'], ['SABRLILIK', 'Bosiq xulq'], ['CHEGARA', 'Oxirgi marra'],
    ['ZUKKOLIK', 'O‘tkir aql'], ['TAFAKKUR', 'Chuqur o‘ylash'], ['REAKSIYA', 'Tez javob'], ['SAMARADOR', 'Foydali'],
    ['BARQAROR', 'O‘zgarmas kuch'], ['YANGILIK', 'Ilk xabar'], ['BOSIQLIK', 'Xotirjamlik'], ['QONUNIYAT', 'Aniq tartib'],
    ['MASLAHAT', 'Foydali fikr'], ['TAJRIBA', 'Amaliy bilim'], ['KASHFIYOT', 'Yangi topilma'], ['SARHISOB', 'Yakuniy tahlil'],
  ],
};

function sanitizeWordList(list) {
  return list.filter(([w]) => w && w.length >= 4 && w.length <= 9);
}

const WORD_POOLS = {
  easy: sanitizeWordList(UZ_WORDS.easy),
  medium: sanitizeWordList([...UZ_WORDS.medium, ...UZ_WORDS.easy]),
  hard: sanitizeWordList([...UZ_WORDS.hard, ...UZ_WORDS.medium]),
};

function scrambleWord(word) {
  const letters = word.split('');
  let res = shuffle(letters);
  let guard = 0;
  while (res.join('') === word && guard < 15) {
    res = shuffle(letters);
    guard++;
  }
  return res;
}

function runAnagramGame(api) {
  const used = new Set();
  const pool = WORD_POOLS[api.difficulty] || WORD_POOLS.medium;

  const nextWord = () => {
    if (api.isDestroyed()) return;
    let available = pool.filter(([w]) => !used.has(w));
    if (available.length === 0) {
      used.clear();
      available = pool;
    }
    const [word, hint] = pick(available);
    used.add(word);

    const tiles = scrambleWord(word).map((ch, idx) => ({ ch, idx, used: false }));
    const chosen = []; // array of tile idx
    let hintShown = false;

    const render = () => {
      const built = chosen.map((tIdx) => tiles[tIdx].ch);
      api.stageEl.innerHTML = `
        <div class="question-label">Harflardan so‘z tuzing ${hintShown ? `· <strong>${hint}</strong>` : ''}</div>
        <div class="anagram-slots">
          ${Array.from({ length: word.length }, (_, i) => `
            <span class="ana-slot ${built[i] ? 'filled' : ''}">${built[i] || ''}</span>
          `).join('')}
        </div>
        <div class="anagram-tiles">
          ${tiles.map((t) => `
            <button type="button" class="ana-tile ${t.used ? 'used' : ''}" data-idx="${t.idx}" ${t.used ? 'disabled' : ''}>${t.ch}</button>
          `).join('')}
        </div>
        <div class="ana-actions">
          <button type="button" class="btn btn-secondary ana-mini-btn" id="ana-clear">O‘chirish</button>
          <button type="button" class="btn btn-secondary ana-mini-btn" id="ana-hint">Yordam</button>
          <button type="button" class="btn btn-secondary ana-mini-btn" id="ana-skip">Keyingi</button>
        </div>
      `;

      api.stageEl.querySelectorAll('.ana-tile').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (api.isDestroyed()) return;
          const idx = Number(btn.dataset.idx);
          if (tiles[idx].used) return;
          tiles[idx].used = true;
          chosen.push(idx);
          sfx.tap();
          haptic('select');

          if (chosen.length === word.length) {
            const guess = chosen.map((i) => tiles[i].ch).join('');
            if (guess === word) {
              api.addCorrect(hintShown ? 120 : 165, btn, `${word}!`);
              api.later(nextWord, 420);
              render();
              return;
            } else {
              api.addWrong(15, btn, 'Qayta urining');
              tiles.forEach((t) => { t.used = false; });
              chosen.length = 0;
            }
          }
          render();
        });
      });

      api.stageEl.querySelector('#ana-clear').onclick = () => {
        if (chosen.length === 0) return;
        const last = chosen.pop();
        tiles[last].used = false;
        sfx.tap();
        render();
      };

      api.stageEl.querySelector('#ana-hint').onclick = () => {
        hintShown = true;
        sfx.flash(3);
        render();
      };

      api.stageEl.querySelector('#ana-skip').onclick = () => {
        api.addWrong(0, null, word);
        api.later(nextWord, 280);
      };
    };

    render();
  };

  nextWord();
}

// ============================================================================
// 6. RANGLAR TUZOG‘I (Stroop)
// ============================================================================
const STROOP_COLORS = [
  { id: 'red', name: 'QIZIL', hex: '#EF4444' },
  { id: 'blue', name: 'KO‘K', hex: '#2563EB' },
  { id: 'green', name: 'YASHIL', hex: '#10B981' },
  { id: 'yellow', name: 'SARIQ', hex: '#D97706' },
  { id: 'purple', name: 'BINAFSHA', hex: '#7C3AED' },
];

function runAttentionGame(api) {
  let round = 0;
  const next = () => {
    if (api.isDestroyed()) return;
    round++;
    const wordColor = pick(STROOP_COLORS);
    const inkColor = pick(STROOP_COLORS.filter((c) => c.id !== wordColor.id));
    const askInk = api.difficulty === 'easy'
      ? true
      : round % 2 === 1 ? Math.random() < 0.65 : Math.random() < 0.4;
    const answerColor = askInk ? inkColor : wordColor;

    const distractors = shuffle(STROOP_COLORS.filter((c) => c.id !== answerColor.id)).slice(0, 3);
    const options = shuffle([answerColor, ...distractors]);
    const useColorButtons = api.difficulty === 'hard' ? true : Math.random() < 0.35;
    let locked = false;

    api.stageEl.innerHTML = `
      <div style="text-align:center;">
        <span class="stroop-task-badge ${askInk ? 'ink' : 'word'}">
          ${askInk ? 'Shrift RANGINI toping' : 'So‘z MA’NOSINI toping'}
        </span>
      </div>
      <div class="stroop-word" style="color:${inkColor.hex};">${wordColor.name}</div>
      <div class="answer-grid">
        ${options.map((opt) => {
          const fakeBg = useColorButtons ? pick(STROOP_COLORS).hex : null;
          return `<button type="button" class="ans-btn ${fakeBg ? 'color-pill' : 'small-text'}" ${fakeBg ? `style="background:${fakeBg};"` : ''} data-id="${opt.id}">${opt.name}</button>`;
        }).join('')}
      </div>
    `;

    api.stageEl.querySelectorAll('.ans-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked || api.isDestroyed()) return;
        locked = true;
        const ok = btn.dataset.id === answerColor.id;
        if (ok) {
          btn.classList.add('correct');
          api.addCorrect(85, btn);
        } else {
          btn.classList.add('wrong');
          api.addWrong(25, btn);
        }
        api.later(next, ok ? 180 : 420);
      });
    });
  };
  next();
}

// ============================================================================
// 7. RAQAM TARTIBI (NEW — Schulte Speed Table)
// ============================================================================
function runSchulteGame(api) {
  let round = 0;

  const nextBoard = () => {
    if (api.isDestroyed()) return;
    round++;
    const desc = api.difficulty === 'hard' && round % 2 === 0;
    const cols = api.difficulty === 'easy' ? 3 : 4;
    const total = api.difficulty === 'easy' ? 9 : api.difficulty === 'hard' ? 16 : (round === 1 ? 12 : 16);
    const nums = shuffle(Array.from({ length: total }, (_, i) => i + 1));
    let expected = desc ? total : 1;

    api.stageEl.innerHTML = `
      <div class="question-label" id="sch-lbl">
        ${desc ? `TESKARI bosing: <strong>${total} → 1</strong>` : `Tartib bilan bosing: <strong>1 → ${total}</strong>`}
      </div>
      <div class="schulte-grid" style="grid-template-columns:repeat(${cols}, 1fr);">
        ${nums.map((n) => `<button type="button" class="sch-cell" data-n="${n}">${n}</button>`).join('')}
      </div>
      <div class="question-label" style="margin-top:8px;">Keyingi raqam: <strong id="sch-next" style="color:var(--primary);font-size:17px;">${expected}</strong></div>
    `;

    const nextEl = api.stageEl.querySelector('#sch-next');

    api.stageEl.querySelectorAll('.sch-cell').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (api.isDestroyed() || btn.classList.contains('done')) return;
        const val = Number(btn.dataset.n);
        if (val === expected) {
          btn.classList.add('done');
          btn.disabled = true;
          api.addCorrect(45, btn, String(val));
          expected = desc ? expected - 1 : expected + 1;
          const finished = desc ? expected < 1 : expected > total;
          if (finished) {
            api.addCorrect(120, btn, 'Jadval tugadi!');
            api.later(nextBoard, 420);
          } else if (nextEl) {
            nextEl.textContent = String(expected);
          }
        } else {
          btn.classList.add('wrong');
          api.addWrong(15, btn, `${expected} kerak!`);
          api.later(() => btn.classList.remove('wrong'), 260);
        }
      });
    });
  };

  nextBoard();
}

// ============================================================================
// 8. VIZUAL KO‘Z
// ============================================================================
function arrowSVG(rotation, color) {
  return `<svg viewBox="0 0 36 36" fill="none" style="transform:rotate(${rotation}deg);">
    <path d="M18 5L29 21h-7v10h-8V21H7L18 5z" fill="${color}"/>
  </svg>`;
}

function shapeSVG(kind, color) {
  if (kind === 'hex') return `<svg viewBox="0 0 36 36"><polygon points="18,4 31,11 31,25 18,32 5,25 5,11" fill="${color}"/></svg>`;
  if (kind === 'pent') return `<svg viewBox="0 0 36 36"><polygon points="18,4 32,14 27,31 9,31 4,14" fill="${color}"/></svg>`;
  if (kind === 'circle') return `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="13" fill="${color}"/></svg>`;
  if (kind === 'square') return `<svg viewBox="0 0 36 36"><rect x="6" y="6" width="24" height="24" rx="5" fill="${color}"/></svg>`;
  if (kind === 'tri') return `<svg viewBox="0 0 36 36"><polygon points="18,5 32,30 4,30" fill="${color}"/></svg>`;
  return `<svg viewBox="0 0 36 36"><rect x="7" y="7" width="22" height="22" rx="4" transform="rotate(45 18 18)" fill="${color}"/></svg>`;
}

function renderDotsSVG(count, color) {
  const pts = [];
  let guard = 0;
  while (pts.length < count && guard < 220) {
    guard++;
    const x = rand(14, 86);
    const y = rand(14, 86);
    if (pts.every((p) => Math.hypot(p.x - x, p.y - y) > 17)) {
      pts.push({ x, y, r: rand(6, 8) });
    }
  }
  return `<svg viewBox="0 0 100 100" style="width:100%;height:100%;">
    ${pts.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${color}"/>`).join('')}
  </svg>`;
}

function runVisualGame(api) {
  let round = 0;
  const next = () => {
    if (api.isDestroyed()) return;
    round++;
    const useDots = round % 2 === 0;
    let locked = false;

    if (useDots) {
      const base = rand(api.difficulty === 'easy' ? 4 : 6, api.difficulty === 'hard' ? 13 : 10);
      const diff = api.difficulty === 'hard' ? 1 : rand(1, 2);
      const leftBigger = Math.random() < 0.5;
      const leftCount = leftBigger ? base + diff : base;
      const rightCount = leftBigger ? base : base + diff;
      const color = pick(['#06B6D4', '#4F46E5', '#10B981', '#F59E0B', '#EC4899']);

      api.stageEl.innerHTML = `
        <div class="question-label">Qaysi tomonda nuqtalar KO‘PROQ?</div>
        <div class="dots-compare">
          <button type="button" class="dots-box" data-side="left">${renderDotsSVG(leftCount, color)}</button>
          <button type="button" class="dots-box" data-side="right">${renderDotsSVG(rightCount, color)}</button>
        </div>
        <div class="question-label" style="margin-top:8px;">Tez ko‘z bilan solishtiring</div>
      `;

      api.stageEl.querySelectorAll('.dots-box').forEach((box) => {
        box.addEventListener('click', () => {
          if (locked || api.isDestroyed()) return;
          locked = true;
          const ok = (box.dataset.side === 'left') === leftBigger;
          if (ok) {
            box.classList.add('correct');
            api.addCorrect(90, box);
          } else {
            box.classList.add('wrong');
            api.addWrong(20, box);
          }
          api.later(next, ok ? 210 : 420);
        });
      });
      return;
    }

    const gridSize = api.difficulty === 'easy' ? 3 : api.difficulty === 'hard' ? (round > 3 ? 5 : 4) : (round > 4 ? 4 : 3);
    const total = gridSize * gridSize;
    const oddIdx = rand(0, total - 1);
    const palette = pick(['#06B6D4', '#6366F1', '#10B981', '#F43F5E', '#F59E0B']);
    const arrowMode = Math.random() < 0.5;
    let normalHTML, oddHTML;

    if (arrowMode) {
      const baseRot = pick([0, 90, 180, 270]);
      const oddRot = (baseRot + pick([90, 180, 270])) % 360;
      normalHTML = arrowSVG(baseRot, palette);
      oddHTML = arrowSVG(oddRot, palette);
    } else {
      const pair = pick([['hex', 'pent'], ['square', 'diamond'], ['circle', 'hex'], ['tri', 'diamond']]);
      normalHTML = shapeSVG(pair[0], palette);
      oddHTML = shapeSVG(pair[1], palette);
    }

    api.stageEl.innerHTML = `
      <div class="question-label">FARQLI shaklni toping</div>
      <div class="visual-grid" style="grid-template-columns:repeat(${gridSize}, 1fr);">
        ${Array.from({ length: total }, (_, i) => `<button type="button" class="vis-cell" data-idx="${i}">${i === oddIdx ? oddHTML : normalHTML}</button>`).join('')}
      </div>
      <div class="question-label" style="margin-top:8px;">${gridSize}×${gridSize} setka</div>
    `;

    api.stageEl.querySelectorAll('.vis-cell').forEach((cell) => {
      cell.addEventListener('click', () => {
        if (locked || api.isDestroyed()) return;
        locked = true;
        const ok = Number(cell.dataset.idx) === oddIdx;
        if (ok) {
          cell.classList.add('correct');
          api.addCorrect(95, cell);
        } else {
          cell.classList.add('wrong');
          api.stageEl.querySelector(`.vis-cell[data-idx="${oddIdx}"]`)?.classList.add('correct');
          api.addWrong(20, cell);
        }
        api.later(next, ok ? 210 : 480);
      });
    });
  };
  next();
}

// ============================================================================
// 9. CHAQMOQ REAKSIYA
// ============================================================================
function runReactionGame(api) {
  let signalRounds = 0;

  const startSignalRound = () => {
    if (api.isDestroyed()) return;
    signalRounds++;
    let state = 'wait';
    let startAt = 0;

    api.stageEl.innerHTML = `
      <div class="question-label">Yashil rangga o‘tishi bilan bosing!</div>
      <button type="button" class="reaction-pad wait" id="rx-pad">
        <div class="reaction-big">Kuting...</div>
        <div class="reaction-sub">Hozircha bosmang</div>
      </button>
    `;

    const pad = api.stageEl.querySelector('#rx-pad');
    const flipTimer = api.later(() => {
      if (state !== 'wait' || api.isDestroyed()) return;
      state = 'ready';
      startAt = performance.now();
      pad.className = 'reaction-pad ready';
      pad.innerHTML = `<div class="reaction-big">BOSING!</div><div class="reaction-sub">Tezroq!</div>`;
      sfx.flash(5);
      haptic('medium');
    }, rand(950, 2350));

    pad.addEventListener('click', () => {
      if (api.isDestroyed()) return;
      if (state === 'wait') {
        state = 'early';
        clearTimeout(flipTimer);
        pad.className = 'reaction-pad early';
        pad.innerHTML = `<div class="reaction-big">Juda erta!</div><div class="reaction-sub">Yashil rangni kuting</div>`;
        api.addWrong(25, pad, 'Erta!');
        api.later(() => (signalRounds % 2 === 0 ? startTargetBurst() : startSignalRound()), 700);
      } else if (state === 'ready') {
        state = 'done';
        const ms = Math.round(performance.now() - startAt);
        const pts = ms < 240 ? 180 : ms < 340 ? 145 : ms < 460 ? 110 : 80;
        pad.className = 'reaction-pad done';
        pad.innerHTML = `<div class="reaction-big">${ms} ms</div><div class="reaction-sub">${ms < 280 ? 'Chaqmoqdek!' : ms < 400 ? 'Juda yaxshi!' : 'Yaxshi natija!'}</div>`;
        api.addCorrect(pts, pad, `${ms} ms (+${pts})`);
        api.later(() => (signalRounds % 2 === 0 ? startTargetBurst() : startSignalRound()), 680);
      }
    });
  };

  const startTargetBurst = () => {
    if (api.isDestroyed()) return;
    let hitsLeft = 6;
    api.stageEl.innerHTML = `
      <div class="question-label">YASHIL nishonlarni bosing (<span id="hits-left">${hitsLeft}</span> ta) · Qizildan qoching!</div>
      <div class="target-arena" id="target-arena"></div>
    `;
    const arena = api.stageEl.querySelector('#target-arena');
    const hitsEl = api.stageEl.querySelector('#hits-left');
    let bombTimer = null;

    const spawnOne = () => {
      if (api.isDestroyed() || hitsLeft <= 0) return;
      arena.innerHTML = '';
      const isBomb = Math.random() < (api.difficulty === 'hard' ? 0.34 : 0.24);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `arena-target ${isBomb ? 'bomb' : 'good'}`;
      btn.style.left = `${rand(18, 82)}%`;
      btn.style.top = `${rand(20, 80)}%`;
      btn.textContent = isBomb ? '✕' : '●';
      arena.appendChild(btn);

      if (isBomb) bombTimer = api.later(spawnOne, 900);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (api.isDestroyed()) return;
        clearTimeout(bombTimer);
        if (isBomb) {
          api.addWrong(30, btn, 'Tuzoq!');
          spawnOne();
        } else {
          hitsLeft -= 1;
          if (hitsEl) hitsEl.textContent = String(hitsLeft);
          api.addCorrect(65, btn);
          if (hitsLeft <= 0) api.later(startSignalRound, 320);
          else spawnOne();
        }
      });
    };
    spawnOne();
  };

  startSignalRound();
}

// ============================================================================
// 10. TEZKOR YO‘NALISH (NEW — Arrow Flanker Reflex)
// ============================================================================
const DIRS = [
  { id: 'left', rot: 270, label: '←' },
  { id: 'right', rot: 90, label: '→' },
  { id: 'up', rot: 0, label: '↑' },
  { id: 'down', rot: 180, label: '↓' },
];

function runFlankerGame(api) {
  let round = 0;

  const next = () => {
    if (api.isDestroyed()) return;
    round++;
    const centerDir = pick(DIRS);
    const sameFlank = Math.random() < 0.32;
    const flankDir = sameFlank ? centerDir : pick(DIRS.filter((d) => d.id !== centerDir.id));
    const askCenter = api.difficulty === 'easy' ? true : round % 3 !== 0;
    const answerDir = askCenter ? centerDir : flankDir;
    let locked = false;

    const row = [flankDir, flankDir, centerDir, flankDir, flankDir];

    api.stageEl.innerHTML = `
      <div style="text-align:center;">
        <span class="stroop-task-badge ${askCenter ? 'word' : 'ink'}">
          ${askCenter ? 'O‘RTA strelka qayerga?' : 'KO‘PCHILIK strelka qayerga?'}
        </span>
      </div>
      <div class="flanker-row">
        ${row.map((d, i) => `
          <div class="flanker-item ${i === 2 ? 'center' : ''}">
            ${arrowSVG(d.rot, i === 2 ? (askCenter ? '#4F46E5' : '#64748B') : (askCenter ? '#64748B' : '#F43F5E'))}
          </div>
        `).join('')}
      </div>
      <div class="dpad">
        <div></div>
        <button type="button" class="dpad-btn" data-dir="up">↑</button>
        <div></div>
        <button type="button" class="dpad-btn" data-dir="left">←</button>
        <button type="button" class="dpad-btn" data-dir="down">↓</button>
        <button type="button" class="dpad-btn" data-dir="right">→</button>
      </div>
    `;

    api.stageEl.querySelectorAll('.dpad-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked || api.isDestroyed()) return;
        locked = true;
        const ok = btn.dataset.dir === answerDir.id;
        if (ok) {
          btn.classList.add('correct');
          api.addCorrect(80, btn);
        } else {
          btn.classList.add('wrong');
          api.addWrong(20, btn);
        }
        api.later(next, ok ? 160 : 380);
      });
    });
  };
  next();
}

// ============================================================================
// SPECIAL MODE: STRESS TEST
// ============================================================================
export function mountStressTest({ container, difficulty = 'medium', onFinish }) {
  const duration = 50;
  let destroyed = false;
  let score = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let timeLeft = duration;
  let stressLevel = 35;
  let round = 0;
  const timers = new Set();

  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timers.delete(id);
      if (!destroyed) fn();
    }, ms);
    timers.add(id);
    return id;
  };

  container.innerHTML = `
    <div class="game-shell fade-in">
      <div class="game-hud">
        <div class="hud-item">
          <span class="hud-label">Ball</span>
          <span class="hud-val" id="st-score">0</span>
        </div>
        <div class="hud-timer" id="st-timer">${timeLeft}s</div>
        <div class="hud-item right">
          <span class="hud-label">Bosim</span>
          <span class="hud-val" id="st-stress" style="color:#EF4444;">35%</span>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" id="st-prog" style="background:linear-gradient(90deg,#10B981,#F59E0B,#EF4444);width:35%;"></div>
      </div>
      <div class="combo-bar">
        <span class="stage-pill" style="background:var(--cat-reaction-soft);color:var(--cat-reaction-dark);border-color:var(--cat-reaction);">STRESS TESTI</span>
      </div>
      <div class="game-stage" id="st-stage"></div>
    </div>
  `;

  const scoreEl = container.querySelector('#st-score');
  const timerEl = container.querySelector('#st-timer');
  const stressEl = container.querySelector('#st-stress');
  const progEl = container.querySelector('#st-prog');
  const stageEl = container.querySelector('#st-stage');

  const updateHud = () => {
    scoreEl.textContent = String(score);
    stressLevel = Math.max(5, Math.min(100, stressLevel));
    stressEl.textContent = `${Math.round(stressLevel)}%`;
    progEl.style.width = `${stressLevel}%`;
  };

  const finish = () => {
    if (destroyed) return;
    destroyed = true;
    clearInterval(tick);
    timers.forEach((id) => clearTimeout(id));
    const total = correctCount + wrongCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const composurePct = Math.max(10, Math.min(100, Math.round(accuracy * 0.6 + (100 - stressLevel) * 0.4)));
    onFinish({ score, correctCount, wrongCount, accuracy, composurePct });
  };

  const tick = setInterval(() => {
    if (destroyed) return;
    timeLeft = Math.max(0, timeLeft - 1);
    stressLevel = Math.min(100, stressLevel + 1.8);
    timerEl.textContent = `${timeLeft}s`;
    if (timeLeft <= 10 && timeLeft > 0) {
      timerEl.classList.add('urgent');
      sfx.tick();
    }
    updateHud();
    if (timeLeft <= 0) finish();
  }, 1000);

  const nextTask = () => {
    if (destroyed) return;
    round++;
    const type = round % 4;
    let locked = false;

    const handleAnswer = (ok, el) => {
      if (ok) {
        correctCount++;
        score += Math.round(95 * (difficulty === 'easy' ? 0.7 : difficulty === 'hard' ? 1.45 : 1));
        stressLevel -= 6;
        el.classList.add('correct');
        sfx.correct(correctCount);
        haptic('light');
        spawnFx('+95', 'ok', el);
      } else {
        wrongCount++;
        stressLevel += 14;
        el.classList.add('wrong');
        sfx.wrong();
        haptic('error');
        spawnFx('Xato!', 'bad', el);
      }
      updateHud();
      later(nextTask, ok ? 180 : 350);
    };

    if (type === 0) {
      const q = genCalcQuestion(difficulty, round);
      stageEl.innerHTML = `
        <div class="question-label">TEZ HISOBLANG!</div>
        <div class="question-prompt">${q.prompt}</div>
        <div class="answer-grid ${q.cols === 3 ? 'cols-3' : ''}">
          ${q.options.map((o) => `<button type="button" class="ans-btn" data-val="${o}">${o}</button>`).join('')}
        </div>
      `;
      stageEl.querySelectorAll('.ans-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (locked || destroyed) return;
          locked = true;
          handleAnswer(String(btn.dataset.val) === String(q.answer), btn);
        });
      });
    } else if (type === 1) {
      const w = pick(STROOP_COLORS);
      const ink = pick(STROOP_COLORS.filter((c) => c.id !== w.id));
      const askInk = Math.random() < 0.5;
      const ans = askInk ? ink : w;
      const opts = shuffle([ans, ...shuffle(STROOP_COLORS.filter((c) => c.id !== ans.id)).slice(0, 3)]);
      stageEl.innerHTML = `
        <div style="text-align:center;">
          <span class="stroop-task-badge ${askInk ? 'ink' : 'word'}">${askInk ? 'RANGINI!' : 'SO‘ZNI!'}</span>
        </div>
        <div class="stroop-word" style="color:${ink.hex};">${w.name}</div>
        <div class="answer-grid">
          ${opts.map((o) => `<button type="button" class="ans-btn small-text" data-id="${o.id}">${o.name}</button>`).join('')}
        </div>
      `;
      stageEl.querySelectorAll('.ans-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (locked || destroyed) return;
          locked = true;
          handleAnswer(btn.dataset.id === ans.id, btn);
        });
      });
    } else if (type === 2) {
      const centerDir = pick(DIRS);
      const flankDir = pick(DIRS.filter((d) => d.id !== centerDir.id));
      const row = [flankDir, flankDir, centerDir, flankDir, flankDir];
      stageEl.innerHTML = `
        <div class="question-label">O‘RTA STRELKA QAYERGA?</div>
        <div class="flanker-row">
          ${row.map((d, i) => `<div class="flanker-item ${i === 2 ? 'center' : ''}">${arrowSVG(d.rot, i === 2 ? '#4F46E5' : '#64748B')}</div>`).join('')}
        </div>
        <div class="dpad">
          <div></div><button type="button" class="dpad-btn" data-dir="up">↑</button><div></div>
          <button type="button" class="dpad-btn" data-dir="left">←</button>
          <button type="button" class="dpad-btn" data-dir="down">↓</button>
          <button type="button" class="dpad-btn" data-dir="right">→</button>
        </div>
      `;
      stageEl.querySelectorAll('.dpad-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (locked || destroyed) return;
          locked = true;
          handleAnswer(btn.dataset.dir === centerDir.id, btn);
        });
      });
    } else {
      const total = 9;
      const oddIdx = rand(0, total - 1);
      const baseRot = pick([0, 90, 180, 270]);
      const oddRot = (baseRot + pick([90, 180])) % 360;
      const color = pick(['#F43F5E', '#6366F1', '#10B981', '#F59E0B']);
      stageEl.innerHTML = `
        <div class="question-label">FARQLI STRELKANI TOPING!</div>
        <div class="visual-grid" style="grid-template-columns:repeat(3, 1fr);max-width:260px;">
          ${Array.from({ length: total }, (_, i) => `<button type="button" class="vis-cell" data-idx="${i}">${arrowSVG(i === oddIdx ? oddRot : baseRot, color)}</button>`).join('')}
        </div>
        <div class="question-label">Bosimni pasaytiring!</div>
      `;
      stageEl.querySelectorAll('.vis-cell').forEach((cell) => {
        cell.addEventListener('click', () => {
          if (locked || destroyed) return;
          locked = true;
          handleAnswer(Number(cell.dataset.idx) === oddIdx, cell);
        });
      });
    }
  };

  nextTask();

  return {
    destroy() {
      destroyed = true;
      clearInterval(tick);
      timers.forEach((id) => clearTimeout(id));
    },
  };
}

// ============================================================================
// 11. CHIVIN TUTUVCHI (Fly Catcher)
// ============================================================================
function runFlyCatcherGame(api) {
  const insectTypes = [
    { id: 'dragon', emoji: '🦗', name: 'yashil ninachi' },
    { id: 'bee', emoji: '🐝', name: 'sariq ari' },
    { id: 'fly', emoji: '🪰', name: 'qora chivin' },
    { id: 'blue', emoji: '🦋', name: 'ko‘k ninachi' },
    { id: 'red', emoji: '🦟', name: 'qizil chivin' },
  ];

  const configByDiff = {
    easy:   { frogs: 2, pads: ['left', 'right'] },
    medium: { frogs: 3, pads: ['left', 'right', 'bottom'] },
    hard:   { frogs: 4, pads: ['left', 'right', 'bottom', 'top'] },
  };
  const cfg = configByDiff[api.difficulty] || configByDiff.medium;
  const pads = cfg.pads;

  let round = 0;

  const startRound = () => {
    if (api.isDestroyed()) return;
    round++;

    const shuffledTypes = shuffle([...insectTypes]);
    const insects = pads.map((pad, i) => ({
      ...shuffledTypes[i],
      frog: pad,
      id: i,
    }));

    const asked = pick(insects);
    const correctFrog = asked.frog;

    const liliesHtml = pads.map(pad => `
      <div class="lily ${pad}" data-pad="${pad}">
        <div class="frog">🐸</div>
        <div class="tongue"></div>
        <div class="pad"></div>
      </div>
    `).join('');

    api.stageEl.innerHTML = `
      <div class="question-label" id="fc-status">Kuzating...</div>
      <div class="fly-scene" id="fly-scene">${liliesHtml}</div>
    `;

    const scene = api.stageEl.querySelector('#fly-scene');
    const statusEl = api.stageEl.querySelector('#fc-status');

    insects.forEach((ins) => {
      const el = document.createElement('div');
      el.className = 'fly';
      el.textContent = ins.emoji;
      el.style.left = `${15 + Math.random() * 70}%`;
      el.style.top = `${6 + Math.random() * 22}%`;
      el.style.fontSize = '26px';
      scene.appendChild(el);
      ins.el = el;
    });

    let delay = 400;
    insects.forEach((ins) => {
      api.later(() => {
        if (api.isDestroyed() || !ins.el) return;
        const frogEl = scene.querySelector(`.lily[data-pad="${ins.frog}"]`);
        const tongue = frogEl?.querySelector('.tongue');
        if (!frogEl || !tongue) return;

        const sceneRect = scene.getBoundingClientRect();
        const frogRect = frogEl.getBoundingClientRect();
        const targetX = ((frogRect.left + frogRect.width / 2 - sceneRect.left) / sceneRect.width) * 100;
        const targetY = ((frogRect.top + frogRect.height * 0.35 - sceneRect.top) / sceneRect.height) * 100;

        ins.el.style.transition = 'left 0.35s, top 0.35s';
        ins.el.style.left = `${Math.max(5, Math.min(90, targetX))}%`;
        ins.el.style.top = `${Math.max(4, targetY - 10)}%`;

        api.later(() => {
          if (api.isDestroyed()) return;
          tongue.classList.add('shoot');
          api.later(() => {
            if (ins.el) ins.el.style.opacity = '0';
            tongue.classList.remove('shoot');
            frogEl.classList.add('eating');
            api.later(() => frogEl.classList.remove('eating'), 220);
          }, 260);
        }, 340);
      }, delay);
      delay += 480;
    });

    api.later(() => {
      if (api.isDestroyed()) return;
      statusEl.innerHTML = `Qaysi qurbaqa <span style="font-size:1.4em">${asked.emoji}</span> ni yedi?`;

      scene.querySelectorAll('.lily').forEach((pad) => {
        pad.style.cursor = 'pointer';
        pad.addEventListener('click', () => {
          if (api.isDestroyed()) return;
          const chosen = pad.dataset.pad;
          const ok = chosen === correctFrog;
          scene.querySelectorAll('.lily').forEach(p => p.style.pointerEvents = 'none');

          if (ok) {
            pad.classList.add('caught');
            api.addCorrect(120, pad);
            statusEl.innerHTML = 'To‘g‘ri!';
          } else {
            pad.classList.add('miss');
            scene.querySelector(`.lily[data-pad="${correctFrog}"]`)?.classList.add('caught');
            api.addWrong(25, pad);
            statusEl.innerHTML = 'Noto‘g‘ri!';
          }
          api.later(startRound, ok ? 700 : 1100);
        }, { once: true });
      });
    }, delay + 350);
  };

  startRound();
}

// ============================================================================
// 12. QUYON YO‘LI — quyon katak yonidan, burchak nuqtalari bo‘ylab yuguradi
// ============================================================================
function runRabbitPathGame(api) {
  const VW = 300;
  const VH = 220;
  const NX = [26, 108, 190, 272];
  const NY = [24, 110, 196];

  const neighbors = (i) => {
    const c = i % 4;
    const r = Math.floor(i / 4);
    const out = [];
    if (c > 0) out.push(i - 1);
    if (c < 3) out.push(i + 1);
    if (r > 0) out.push(i - 4);
    if (r < 2) out.push(i + 4);
    return out;
  };

  const nodePos = (i) => [NX[i % 4], NY[Math.floor(i / 4)]];

  const bed = (inner) =>
    `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="3" fill="#8d6e63"/><rect x="3" y="3" width="58" height="44" fill="#43a047"/>${inner}<rect x="3" y="47" width="58" height="14" fill="#6d4c41"/></svg>`;

  const PLOTS = [
    bed(`<ellipse cx="22" cy="26" rx="11" ry="8" fill="#9e9e9e"/><ellipse cx="34" cy="22" rx="8" ry="6" fill="#eeeeee"/><circle cx="48" cy="30" r="5" fill="#ec407a"/><circle cx="48" cy="30" r="2" fill="#fff59d"/>`),
    bed(`<path d="M6 34 C20 34 18 16 34 18 C48 20 46 36 58 30" fill="none" stroke="#d7ccc8" stroke-width="7" stroke-linecap="round"/><circle cx="18" cy="18" r="4" fill="#f48fb1"/><circle cx="46" cy="14" r="4" fill="#f06292"/>`),
    bed(`<circle cx="22" cy="20" r="8" fill="#fdd835"/><circle cx="22" cy="20" r="3" fill="#6d4c41"/><circle cx="42" cy="26" r="7" fill="#ffee58"/><circle cx="42" cy="26" r="2.6" fill="#5d4037"/><circle cx="50" cy="14" r="4" fill="#ec407a"/>`),
    bed(`<path d="M8 36 C22 10 40 10 56 32" fill="none" stroke="#2e7d32" stroke-width="10" stroke-linecap="round"/><path d="M10 36 C22 16 40 16 54 34" fill="none" stroke="#66bb6a" stroke-width="4" stroke-linecap="round"/>`),
    bed(`<rect x="10" y="10" width="44" height="28" rx="3" fill="#29b6f6"/><rect x="16" y="16" width="30" height="14" fill="#4fc3f7"/><rect x="12" y="30" width="4" height="12" fill="#8d6e63"/><rect x="24" y="30" width="4" height="12" fill="#8d6e63"/><rect x="36" y="30" width="4" height="12" fill="#8d6e63"/><rect x="48" y="30" width="4" height="12" fill="#8d6e63"/><rect x="10" y="34" width="44" height="3" fill="#a1887f"/>`),
    bed(`<circle cx="18" cy="22" r="7" fill="#fdd835"/><circle cx="18" cy="22" r="2.5" fill="#6d4c41"/><circle cx="34" cy="16" r="6" fill="#ffeb3b"/><circle cx="34" cy="16" r="2.2" fill="#5d4037"/><circle cx="48" cy="26" r="7" fill="#fbc02d"/><circle cx="48" cy="26" r="2.5" fill="#4e342e"/>`),
  ];

  const bunnySvg = `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="48" rx="14" ry="10" fill="#fff" stroke="#d6d3d1" stroke-width="1.4"/><circle cx="32" cy="30" r="12" fill="#fff" stroke="#d6d3d1" stroke-width="1.4"/><ellipse cx="24" cy="14" rx="4" ry="11" fill="#fff" stroke="#d6d3d1"/><ellipse cx="40" cy="14" rx="4" ry="11" fill="#fff" stroke="#d6d3d1"/><ellipse cx="24" cy="15" rx="1.8" ry="6" fill="#fecdd3"/><ellipse cx="40" cy="15" rx="1.8" ry="6" fill="#fecdd3"/><circle cx="28" cy="29" r="1.6" fill="#44403c"/><circle cx="36" cy="29" r="1.6" fill="#44403c"/><ellipse cx="32" cy="34" rx="2.1" ry="1.4" fill="#fb7185"/></svg>`;

  let roundToken = 0;

  const makePath = (len) => {
    let cur = Math.floor(Math.random() * 12);
    const path = [cur];
    const used = new Set([cur]);
    let prev = -1;
    while (path.length < len) {
      const nei = neighbors(cur);
      let opts = nei.filter((n) => n !== prev && !used.has(n));
      if (!opts.length) opts = nei.filter((n) => n !== prev);
      if (!opts.length) opts = nei;
      const next = opts[Math.floor(Math.random() * opts.length)];
      prev = cur;
      cur = next;
      used.add(cur);
      path.push(cur);
    }
    return path;
  };

  const pt = (i) => {
    const [x, y] = nodePos(i);
    return `${x},${y}`;
  };

  const startRound = () => {
    if (api.isDestroyed()) return;
    const token = ++roundToken;
    const alive = () => token === roundToken && !api.isDestroyed();

    const pathLen = api.difficulty === 'easy' ? 4 : api.difficulty === 'hard' ? 8 : 6;
    const thinkSec = api.difficulty === 'easy' ? 14 : api.difficulty === 'hard' ? 8 : 11;
    const path = makePath(pathLen);

    const tiles = [];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = (NX[c] + NX[c + 1]) / 2;
        const cy = (NY[r] + NY[r + 1]) / 2;
        const n = r * 3 + c;
        tiles.push(`<div class="rp-plot" style="left:${(cx / VW) * 100}%;top:${(cy / VH) * 100}%">${PLOTS[n]}</div>`);
      }
    }

    const dots = Array.from({ length: 12 }, (_, i) => {
      const [x, y] = nodePos(i);
      return `<button type="button" class="rp-dot" data-i="${i}" style="left:${(x / VW) * 100}%;top:${(y / VH) * 100}%" aria-label="nuqta"></button>`;
    }).join('');

    api.stageEl.innerHTML = `
      <div class="rp-wrap">
        <div class="rp-status" id="rp-status">Quyon yo‘l yonidan yuguradi</div>
        <div class="rp-timer"><div class="rp-timer-fill" id="rp-timer"></div></div>
        <div class="rp-board" id="rp-board">
          ${tiles.join('')}
          <svg class="rp-lines" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none">
            <polyline class="rp-trail" id="rp-trail" points=""></polyline>
            <polyline class="rp-user" id="rp-user" points=""></polyline>
          </svg>
          ${dots}
          <div class="rp-bunny no-move" id="rp-bunny"><div class="rp-bunny-body">${bunnySvg}</div></div>
          <div class="rp-badge" id="rp-badge"></div>
        </div>
        <div class="rp-hint" id="rp-hint">1 / ${pathLen}</div>
      </div>
    `;

    const board = api.stageEl.querySelector('#rp-board');
    const bunny = api.stageEl.querySelector('#rp-bunny');
    const trail = api.stageEl.querySelector('#rp-trail');
    const userLine = api.stageEl.querySelector('#rp-user');
    const status = api.stageEl.querySelector('#rp-status');
    const hint = api.stageEl.querySelector('#rp-hint');
    const badge = api.stageEl.querySelector('#rp-badge');
    const timerFill = api.stageEl.querySelector('#rp-timer');
    const dotEls = [...api.stageEl.querySelectorAll('.rp-dot')];

    const place = (i) => {
      const [x, y] = nodePos(i);
      bunny.style.left = (x / VW) * 100 + '%';
      bunny.style.top = (y / VH) * 100 + '%';
    };

    const clearDots = () => {
      dotEls.forEach((d) => d.classList.remove('hit', 'hot', 'bad'));
    };

    let phase = 'watch';
    place(path[0]);
    api.later(() => { if (alive()) bunny.classList.remove('no-move'); }, 40);

    let delay = 680;
    for (let s = 1; s < path.length; s++) {
      const step = s;
      api.later(() => {
        if (!alive()) return;
        const prev = path[step - 1];
        const cur = path[step];
        const [px] = nodePos(prev);
        const [cx] = nodePos(cur);
        bunny.classList.toggle('face-l', cx < px);
        bunny.classList.remove('hop');
        void bunny.offsetWidth;
        bunny.classList.add('hop');
        place(cur);
        hint.textContent = `${step + 1} / ${pathLen}`;
      }, delay);
      delay += 640;
    }

    let step = 0;
    let drawing = false;
    const drawPts = [];

    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const toVb = (clientX, clientY) => {
      const r = board.getBoundingClientRect();
      return [
        ((clientX - r.left) / r.width) * VW,
        ((clientY - r.top) / r.height) * VH,
      ];
    };
    const renderUser = () => {
      userLine.setAttribute('points', drawPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '));
    };

    const stopPlay = () => {
      phase = 'done';
      drawing = false;
      board.classList.remove('play');
    };

    const fail = () => {
      if (phase !== 'play') return;
      stopPlay();
      trail.classList.remove('fade');
      trail.classList.add('show-answer');
      trail.setAttribute('points', path.map(pt).join(' '));
      badge.className = 'rp-badge show bad';
      badge.innerHTML = '<div class="mark"><b>✕</b><span>Xato</span></div>';
      status.textContent = 'Xato';
      hint.textContent = 'Sariq chiziq — to‘g‘ri yo‘l';
      api.addWrong(20, board);
      api.later(() => { if (alive()) startRound(); }, 1200);
    };

    const win = () => {
      if (phase !== 'play') return;
      stopPlay();
      badge.className = 'rp-badge show good';
      badge.innerHTML = '<div class="mark"><b>✓</b><span>Ajoyib</span></div>';
      status.textContent = 'Ajoyib!';
      hint.textContent = 'Yo‘l to‘g‘ri';
      api.addCorrect(110 + pathLen * 16, board);
      api.later(() => { if (alive()) startRound(); }, 900);
    };

    const onDown = (e) => {
      if (!alive() || phase !== 'play' || drawing) return;
      const p = toVb(e.clientX, e.clientY);
      if (dist(p, nodePos(path[0])) > 40) return;
      drawing = true;
      board.setPointerCapture(e.pointerId);
      step = 1;
      dotEls[path[0]].classList.add('hit');
      drawPts.push(nodePos(path[0]), p);
      renderUser();
      hint.textContent = `1 / ${pathLen}`;
      e.preventDefault();
    };

    const onMove = (e) => {
      if (!drawing || phase !== 'play' || !alive()) return;
      const p = toVb(e.clientX, e.clientY);
      drawPts.push(p);
      const next = nodePos(path[step]);
      if (dist(p, next) < 30) {
        dotEls[path[step]].classList.add('hit');
        drawPts.push(next);
        step += 1;
        hint.textContent = `${step} / ${pathLen}`;
        renderUser();
        if (step === path.length) {
          drawing = false;
          win();
        }
        return;
      }
      const passed = new Set(path.slice(0, step));
      for (let i = 0; i < 12; i++) {
        if (passed.has(i) || i === path[step]) continue;
        if (dist(p, nodePos(i)) < 24) {
          dotEls[i].classList.add('bad');
          drawing = false;
          renderUser();
          fail();
          return;
        }
      }
      renderUser();
    };

    const onUp = () => {
      if (!drawing || phase !== 'play') return;
      drawing = false;
      if (step < path.length) fail();
    };

    board.addEventListener('pointerdown', onDown);
    board.addEventListener('pointermove', onMove);
    board.addEventListener('pointerup', onUp);
    board.addEventListener('pointercancel', onUp);

    api.later(() => {
      if (!alive()) return;
      bunny.classList.add('gone');
      clearDots();
      status.textContent = 'Endi yo‘lni chizing';
      hint.textContent = 'Boshlangan nuqtadan barmoqni suring';
      board.classList.add('play');
      phase = 'play';
      timerFill.style.transition = 'none';
      timerFill.style.width = '100%';
      void timerFill.offsetWidth;
      timerFill.style.transition = `width ${thinkSec}s linear`;
      timerFill.style.width = '0%';
      api.later(() => { if (alive()) fail(); }, thinkSec * 1000);
    }, delay + 420);
  };

  startRound();
}

// ============================================================================
// 13. SOYA MEVALARI — qutidagi soyaga mos mevani tanlang
// ============================================================================
const MIMIC_FRUITS = [
  {
    id: 'kivi',
    svg: `<svg viewBox="0 0 100 100"><ellipse class="body" cx="50" cy="52" rx="40" ry="30" fill="#c4a574"/><ellipse class="detail" cx="50" cy="52" rx="31" ry="22" fill="#8bc34a"/><ellipse class="detail" cx="50" cy="52" rx="14" ry="9" fill="#f1f8e9"/><g class="detail" fill="#3e2723"><ellipse cx="38" cy="46" rx="1.6" ry="2.6" transform="rotate(-30 38 46)"/><ellipse cx="48" cy="42" rx="1.6" ry="2.6" transform="rotate(20 48 42)"/><ellipse cx="60" cy="46" rx="1.6" ry="2.6" transform="rotate(-10 60 46)"/><ellipse cx="36" cy="56" rx="1.6" ry="2.6" transform="rotate(15 36 56)"/><ellipse cx="50" cy="58" rx="1.6" ry="2.6"/><ellipse cx="62" cy="56" rx="1.6" ry="2.6" transform="rotate(25 62 56)"/></g></svg>`,
  },
  {
    id: 'banan',
    svg: `<svg viewBox="0 0 100 100"><path class="body" fill="#ffe082" d="M18 72c2-22 16-40 32-46-6 10-8 24-4 38-10 2-20 4-28 8z"/><path class="body" fill="#ffd54f" d="M30 76c4-24 22-46 42-50-8 12-12 28-8 44-12 2-24 4-34 6z"/><path class="body" fill="#ffca28" d="M46 74c8-20 28-36 46-32-10 10-18 24-16 40-12-2-22-4-30-8z"/><path class="detail" fill="#6d4c41" d="M20 74c8 8 22 10 30 4-12 2-24 0-30-4z"/></svg>`,
  },
  {
    id: 'uzum',
    svg: `<svg viewBox="0 0 100 100"><g class="body" fill="#7b1fa2"><circle cx="50" cy="30" r="11"/><circle cx="36" cy="42" r="12"/><circle cx="64" cy="42" r="12"/><circle cx="28" cy="58" r="12"/><circle cx="50" cy="56" r="13"/><circle cx="72" cy="58" r="12"/><circle cx="40" cy="72" r="12"/><circle cx="62" cy="72" r="12"/></g><path class="detail" fill="#6d4c41" d="M48 8h4v16h-4z"/><path class="detail" fill="#43a047" d="M50 18c10-16 28-8 22 4-8-4-16 0-22-4z"/></svg>`,
  },
  {
    id: 'apelsin',
    svg: `<svg viewBox="0 0 100 100"><circle class="body" cx="50" cy="56" r="32" fill="#fb8c00"/><ellipse class="detail" cx="38" cy="46" rx="10" ry="8" fill="#ffe0b2" opacity=".75"/><path class="detail" fill="#2e7d32" d="M50 22c2 4 6 6 6 6s-6 1-8 4c0-4-4-6-4-8 2 0 4-1 6-2z"/></svg>`,
  },
  {
    id: 'olma',
    svg: `<svg viewBox="0 0 100 100"><path class="body" fill="#e53935" d="M50 30c-16 1-28 14-28 30 0 16 12 28 28 28s28-12 28-28c0-16-12-29-28-30z"/><path class="body" fill="#43a047" d="M48 30c2-10 14-18 26-12-8 2-14 8-16 16-3-1-7-3-10-4z"/><path class="detail" fill="#5d4037" d="M47 18c1-8 4-14 7-16-1 6-3 11-4 16h-3z"/><ellipse class="detail" cx="38" cy="50" rx="7" ry="10" fill="#ffcdd2" opacity=".55"/></svg>`,
  },
  {
    id: 'anor',
    svg: `<svg viewBox="0 0 100 100"><circle class="body" cx="50" cy="60" r="28" fill="#c62828"/><path class="body" fill="#880e4f" d="M28 44l8 12h8L50 36l6 20h8l8-12 8 10H22l6-10z"/><ellipse class="detail" cx="40" cy="58" rx="6" ry="8" fill="#ffcdd2" opacity=".4"/></svg>`,
  },
  {
    id: 'tarvuz',
    svg: `<svg viewBox="0 0 100 100"><path class="body" fill="#2e7d32" d="M14 66a40 36 0 0 1 72 0z"/><path class="detail" fill="#c8e6c9" d="M20 66a33 29 0 0 1 60 0z"/><path class="detail" fill="#e53935" d="M26 66a26 23 0 0 1 48 0z"/><g class="detail" fill="#212121"><ellipse cx="40" cy="58" rx="1.8" ry="2.8"/><ellipse cx="52" cy="52" rx="1.8" ry="2.8"/><ellipse cx="62" cy="58" rx="1.8" ry="2.8"/></g></svg>`,
  },
  {
    id: 'limon',
    svg: `<svg viewBox="0 0 100 100"><path class="body" fill="#fbc02d" d="M50 12c3 8 6 10 6 10 16 8 24 24 24 38 0 18-14 28-30 28S20 78 20 60C20 44 32 28 44 20c0 0 3-2 6-8z"/><ellipse class="detail" cx="42" cy="52" rx="7" ry="12" fill="#fff59d" opacity=".75"/></svg>`,
  },
];

function runMimicGame(api) {
  const need = api.difficulty === 'easy' ? 1 : api.difficulty === 'hard' ? 3 : 2;
  const pace = api.difficulty === 'easy' ? 1 : api.difficulty === 'hard' ? 2 : 1.45;
  let movers = [];
  let motion = true;
  let lastT = 0;

  const frame = (t) => {
    if (!motion || api.isDestroyed()) return;
    const dt = lastT ? Math.min(0.04, (t - lastT) / 1000) : 0.016;
    lastT = t;
    const crate = api.stageEl.querySelector('#mim-crate');
    if (crate && movers.length) {
      const cw = crate.clientWidth;
      const ch = crate.clientHeight;
      const minX = 34;
      const maxX = Math.max(minX + 8, cw - 34);
      const minY = 44;
      const maxY = Math.max(minY + 8, ch - 34);
      for (const m of movers) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x < minX) { m.x = minX; m.vx = Math.abs(m.vx); }
        else if (m.x > maxX) { m.x = maxX; m.vx = -Math.abs(m.vx); }
        if (m.y < minY) { m.y = minY; m.vy = Math.abs(m.vy); }
        else if (m.y > maxY) { m.y = maxY; m.vy = -Math.abs(m.vy); }
        m.vx += (Math.random() - 0.5) * 26 * pace * dt;
        m.vy += (Math.random() - 0.5) * 26 * pace * dt;
        const sp = Math.hypot(m.vx, m.vy) || 1;
        const cap = 64 * pace;
        const floor = 32 * pace;
        const scale = sp > cap ? cap / sp : sp < floor ? floor / sp : 1;
        m.vx *= scale;
        m.vy *= scale;
        m.el.style.left = m.x + 'px';
        m.el.style.top = m.y + 'px';
      }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  const startRound = () => {
    if (api.isDestroyed()) return;
    const targets = shuffle(MIMIC_FRUITS).slice(0, need);
    const targetIds = new Set(targets.map((f) => f.id));
    const options = shuffle(MIMIC_FRUITS);
    let found = 0;
    let locked = false;

    const slotHtml = targets.map((f, i) => `
      <div class="mim-slot" data-slot="${i}">
        <div class="mim-shadow">${f.svg}</div>
        <div class="mim-real"></div>
      </div>`).join('');

    const optHtml = options.map((f) => `
      <button type="button" class="mim-opt" data-id="${f.id}" aria-label="meva">${f.svg}</button>`).join('');

    api.stageEl.innerHTML = `
      <div class="mim-wrap">
        <div class="mim-status" id="mim-status">Soyaga mos mevani tanlang</div>
        <div class="mim-crate" id="mim-crate">
          ${slotHtml}
          <div class="mim-badge" id="mim-badge"></div>
        </div>
        <div class="mim-left" id="mim-left">0 / ${need}</div>
        <div class="mim-grid">${optHtml}</div>
      </div>`;

    const status = api.stageEl.querySelector('#mim-status');
    const leftEl = api.stageEl.querySelector('#mim-left');
    const badge = api.stageEl.querySelector('#mim-badge');
    const buttons = [...api.stageEl.querySelectorAll('.mim-opt')];
    const slotEls = [...api.stageEl.querySelectorAll('.mim-slot')];
    const crate = api.stageEl.querySelector('#mim-crate');
    const cw = crate.clientWidth || 300;
    const ch = crate.clientHeight || 168;
    movers = slotEls.map((el) => {
      const ang = Math.random() * Math.PI * 2;
      const spd = (38 + Math.random() * 24) * pace;
      const x = 40 + Math.random() * Math.max(10, cw - 80);
      const y = 50 + Math.random() * Math.max(10, ch - 100);
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      return { el, x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd };
    });

    const finishRound = (ok) => {
      locked = true;
      movers = [];
      buttons.forEach((b) => { b.disabled = true; });
      if (ok) {
        badge.innerHTML = '<div class="mim-mark good"><b>✓</b><span>Ajoyib</span></div>';
        status.textContent = 'To‘g‘ri!';
      } else {
        badge.innerHTML = '<div class="mim-mark bad"><b>✕</b><span>Xato</span></div>';
        status.textContent = 'Mos kelmadi';
        buttons.forEach((b) => {
          if (!targetIds.has(b.dataset.id)) b.classList.add('dim');
          else if (!b.classList.contains('hit')) b.classList.add('miss');
        });
      }
      badge.classList.add('show');
      api.later(() => startRound(), ok ? 780 : 1100);
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked || api.isDestroyed() || btn.classList.contains('hit')) return;
        const id = btn.dataset.id;
        if (!targetIds.has(id)) {
          btn.classList.add('bad');
          api.addWrong(18, btn);
          finishRound(false);
          return;
        }
        btn.classList.add('hit');
        const idx = targets.findIndex((f) => f.id === id);
        const slot = slotEls[idx];
        slot.querySelector('.mim-shadow').style.visibility = 'hidden';
        slot.querySelector('.mim-real').innerHTML = targets[idx].svg;
        found += 1;
        leftEl.textContent = `${found} / ${need}`;
        api.addCorrect(70, btn);
        if (found === need) finishRound(true);
      });
    });
  };

  startRound();
}

// ============================================================================
// KUB RAQAM — to‘q sariq kublar qaysi raqam
// ============================================================================
const CUBE_DIGITS = {
  0: [1,1,1, 1,0,1, 1,0,1, 1,0,1, 1,0,1, 1,1,1],
  1: [0,1,0, 0,1,0, 0,1,0, 0,1,0, 0,1,0, 0,1,0],
  2: [1,1,1, 0,0,1, 1,1,1, 1,0,0, 1,0,0, 1,1,1],
  3: [1,1,1, 0,0,1, 1,1,1, 0,0,1, 0,0,1, 1,1,1],
  4: [1,0,1, 1,0,1, 1,1,1, 0,0,1, 0,0,1, 0,0,1],
  5: [1,1,1, 1,0,0, 1,1,1, 0,0,1, 0,0,1, 1,1,1],
  6: [1,1,1, 1,0,0, 1,1,1, 1,0,1, 1,0,1, 1,1,1],
  7: [1,1,1, 0,0,1, 0,0,1, 0,0,1, 0,0,1, 0,0,1],
  8: [1,1,1, 1,0,1, 1,1,1, 1,0,1, 1,0,1, 1,1,1],
  9: [1,1,1, 1,0,1, 1,1,1, 0,0,1, 0,0,1, 0,0,1],
};

function runCubeDigitGame(api) {
  const hideN = api.difficulty === 'easy' ? 0 : api.difficulty === 'hard' ? 3 : 1;
  const pool = api.difficulty === 'easy' ? [0, 1, 2, 4, 7] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const dur = api.difficulty === 'easy' ? 3.4 : api.difficulty === 'hard' ? 2.2 : 2.8;

  const startRound = () => {
    if (api.isDestroyed()) return;
    const digit = pick(pool);
    const pattern = CUBE_DIGITS[digit];
    let locked = false;
    const holeIdx = shuffle([...Array(18).keys()]).slice(0, hideN);
    const rows = [];
    for (let r = 0; r < 6; r++) {
      const bits = [];
      for (let c = 0; c < 3; c++) {
        const i = r * 3 + c;
        const speed = (dur * (0.65 + ((i * 5 + r) % 6) * 0.12)).toFixed(2);
        const delay = (-((i * 0.47 + r * 0.31) % dur)).toFixed(2);
        const rev = (i + r * 2) % 3 === 0 ? ' rev' : '';
        const kind = pattern[i] ? 'on' : 'off';
        const tone = pattern[i] ? '' : ' blue';
        bits.push(`<div class="kb-cell ${kind}${rev}"><div class="kb-slide${tone}" style="animation-duration:${speed}s;animation-delay:${delay}s"></div></div>`);
      }
      rows.push(`<div class="kb-row">${bits.join('')}</div>`);
    }
    const holeHtml = holeIdx.map((i) => {
      const c = i % 3;
      const r = Math.floor(i / 3);
      const speed = (dur * (0.7 + (i % 5) * 0.14)).toFixed(2);
      const delay = (-((i * 0.53) % dur)).toFixed(2);
      const rev = i % 2 ? ' rev' : '';
      return `<div class="kb-hole${rev}" style="left:${6 + c * 52}px;top:${8 + r * 34}px"><div class="kb-slide" style="animation-duration:${speed}s;animation-delay:${delay}s"></div><span>?</span></div>`;
    }).join('');
    const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
      .map((n) => `<button type="button" class="kb-key" data-n="${n}">${n}</button>`)
      .join('');

    api.stageEl.innerHTML = `
      <div class="kb-wrap">
        <div class="kb-q">To‘q sariq kublar qaysi raqam?</div>
        <div class="kb-window" id="kb-window">
          ${rows.join('')}
          ${holeHtml}
          <div class="kb-badge" id="kb-badge"></div>
        </div>
        <div class="kb-answer" id="kb-answer"></div>
        <div class="kb-pad">${keys}</div>
      </div>`;

    const windowEl = api.stageEl.querySelector('#kb-window');
    const badge = api.stageEl.querySelector('#kb-badge');
    const answerEl = api.stageEl.querySelector('#kb-answer');
    const keyEls = [...api.stageEl.querySelectorAll('.kb-key')];

    const finish = (ok) => {
      locked = true;
      windowEl.classList.add('paused');
      api.stageEl.querySelectorAll('.kb-hole').forEach((h) => h.remove());
      keyEls.forEach((b) => { b.disabled = true; });
      answerEl.textContent = String(digit);
      answerEl.classList.add(ok ? 'ok' : 'bad');
      badge.innerHTML = ok
        ? '<div class="kb-mark good"><b>✓</b><span>Ajoyib</span></div>'
        : '<div class="kb-mark bad"><b>✕</b></div>';
      badge.classList.add('show');
      api.later(startRound, ok ? 720 : 980);
    };

    keyEls.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked || api.isDestroyed()) return;
        const n = Number(btn.dataset.n);
        if (n === digit) {
          api.addCorrect(80, btn);
          finish(true);
        } else {
          btn.classList.add('bad');
          api.addWrong(16, btn);
          finish(false);
        }
      });
    });
  };

  startRound();
}
