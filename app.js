// ゲームの動作、保存、画面構成

// 主人公のドット絵
const PixelArt = {
  hero(mood = 'normal', size = 68) {
    if (mood === 'happy') {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
          <!-- 髪（茶色） -->
          <rect x="5" y="1" width="6" height="2" fill="#78350f"/>
          <rect x="4" y="2" width="8" height="2" fill="#92400e"/>
          <!-- 腕 -->
          <rect x="2" y="4" width="2" height="4" fill="#fed7aa"/>
          <rect x="12" y="4" width="2" height="4" fill="#fed7aa"/>
          <!-- 顔 -->
          <rect x="5" y="4" width="6" height="4" fill="#fed7aa"/>
          <!-- 目＆口 -->
          <rect x="6" y="5" width="1" height="1" fill="#1e293b"/>
          <rect x="9" y="5" width="1" height="1" fill="#1e293b"/>
          <rect x="7" y="6" width="2" height="1" fill="#ef4444"/>
          <!-- シャツ(水色) -->
          <rect x="4" y="8" width="8" height="4" fill="#38bdf8"/>
          <rect x="5" y="8" width="6" height="4" fill="#0284c7"/>
          <!-- ズボン、足 -->
          <rect x="5" y="12" width="2" height="2" fill="#1e3a8a"/>
          <rect x="9" y="11" width="2" height="2" fill="#1e3a8a"/>
          <rect x="4" y="14" width="3" height="1" fill="#78350f"/>
          <rect x="9" y="13" width="3" height="1" fill="#78350f"/>
        </svg>`;
    }

    if (mood === 'despair') {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
          <rect x="4" y="1" width="8" height="3" fill="#78350f"/>
          <rect x="3" y="3" width="10" height="2" fill="#92400e"/>
          <!-- 顔 -->
          <rect x="4" y="5" width="8" height="6" fill="#fde68a"/>
          <rect x="4" y="5" width="8" height="2" fill="#93c5fd"/>
          <!-- 目 -->
          <rect x="5" y="7" width="2" height="2" fill="#ffffff"/>
          <rect x="9" y="7" width="2" height="2" fill="#ffffff"/>
          <rect x="5" y="7" width="1" height="1" fill="#0f172a"/>
          <rect x="10" y="7" width="1" height="1" fill="#0f172a"/>
          <!-- 口 -->
          <rect x="6" y="9" width="4" height="2" fill="#991b1b"/>
          <!-- 汗 -->
          <rect x="2" y="6" width="1" height="3" fill="#38bdf8"/>
          <rect x="13" y="5" width="1" height="4" fill="#38bdf8"/>
          <!-- 服 -->
          <rect x="3" y="11" width="10" height="5" fill="#0284c7"/>
        </svg>`;
    }

    if (mood === 'sweat') {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
          <rect x="4" y="1" width="8" height="3" fill="#78350f"/>
          <rect x="3" y="3" width="10" height="2" fill="#92400e"/>
          <rect x="4" y="5" width="8" height="6" fill="#fed7aa"/>
          <!-- 目 -->
          <rect x="5" y="6" width="2" height="2" fill="#ffffff"/>
          <rect x="9" y="6" width="2" height="2" fill="#ffffff"/>
          <rect x="6" y="7" width="1" height="1" fill="#0f172a"/>
          <rect x="10" y="7" width="1" height="1" fill="#0f172a"/>
          <!-- 口 -->
          <rect x="6" y="9" width="4" height="2" fill="#ef4444"/>
          <rect x="7" y="9" width="2" height="1" fill="#ffffff"/>
          <!-- 汗 -->
          <rect x="2" y="5" width="2" height="2" fill="#38bdf8"/>
          <rect x="12" y="7" width="1" height="2" fill="#38bdf8"/>
          <!-- 服(水色) -->
          <rect x="3" y="11" width="10" height="5" fill="#0ea5e9"/>
          <rect x="5" y="11" width="6" height="5" fill="#0284c7"/>
        </svg>`;
    }

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
        <rect x="4" y="1" width="8" height="3" fill="#78350f"/>
        <rect x="3" y="3" width="10" height="2" fill="#92400e"/>
        <rect x="4" y="5" width="8" height="6" fill="#fed7aa"/>
        <rect x="5" y="7" width="2" height="1" fill="#0f172a"/>
        <rect x="9" y="7" width="2" height="1" fill="#0f172a"/>
        <rect x="6" y="9" width="4" height="1" fill="#e11d48"/>
        <rect x="3" y="11" width="10" height="5" fill="#0ea5e9"/>
        <rect x="5" y="11" width="6" height="5" fill="#0284c7"/>
      </svg>`;
  },

  // モンスター
  monster(type = 'sleep', size = 44) {
    if (type === 'critical') {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
          <rect x="2" y="1" width="2" height="3" fill="#facc15"/>
          <rect x="12" y="1" width="2" height="3" fill="#facc15"/>
          <rect x="3" y="3" width="10" height="10" fill="#991b1b"/>
          <rect x="2" y="5" width="12" height="6" fill="#dc2626"/>
          <rect x="4" y="6" width="3" height="2" fill="#fef08a"/>
          <rect x="9" y="6" width="3" height="2" fill="#fef08a"/>
          <rect x="5" y="10" width="6" height="2" fill="#0f172a"/>
          <rect x="6" y="10" width="1" height="1" fill="#ffffff"/>
          <rect x="9" y="10" width="1" height="1" fill="#ffffff"/>
        </svg>`;
    }
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
        <rect x="4" y="2" width="8" height="2" fill="#6b21a8"/>
        <rect x="2" y="4" width="12" height="8" fill="#7e22ce"/>
        <rect x="3" y="12" width="2" height="2" fill="#581c87"/>
        <rect x="7" y="12" width="2" height="2" fill="#581c87"/>
        <rect x="11" y="12" width="2" height="2" fill="#581c87"/>
        <!-- 目 -->
        <rect x="4" y="6" width="3" height="2" fill="#fef08a"/>
        <rect x="9" y="6" width="3" height="2" fill="#fef08a"/>
        <rect x="5" y="7" width="1" height="1" fill="#0f172a"/>
        <rect x="10" y="7" width="1" height="1" fill="#0f172a"/>
        <!-- 口 -->
        <rect x="5" y="10" width="6" height="1" fill="#f43f5e"/>
      </svg>`;
  },

  // お供キャラクター
  companion(id = 'knight', size = 48) {
    if (id === 'fairy') {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
          <!-- 羽 -->
          <rect x="1" y="4" width="3" height="5" fill="#bae6fd"/>
          <rect x="12" y="4" width="3" height="5" fill="#bae6fd"/>
          <!-- 金髪 -->
          <rect x="5" y="2" width="6" height="3" fill="#facc15"/>
          <!-- 顔 -->
          <rect x="5" y="5" width="6" height="4" fill="#fed7aa"/>
          <rect x="6" y="6" width="1" height="1" fill="#0284c7"/>
          <rect x="9" y="6" width="1" height="1" fill="#0284c7"/>
          <!-- 服 -->
          <rect x="4" y="9" width="8" height="5" fill="#f472b6"/>
          <rect x="7" y="1" width="2" height="1" fill="#fef08a"/>
        </svg>`;
    }
    if (id === 'robo') {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
          <!-- アンテナ -->
          <rect x="7" y="1" width="2" height="2" fill="#ef4444"/>
          <!-- 頭 -->
          <rect x="3" y="3" width="10" height="8" fill="#94a3b8"/>
          <rect x="4" y="4" width="8" height="6" fill="#1e293b"/>
          <!-- 目 -->
          <rect x="5" y="6" width="2" height="2" fill="#38bdf8"/>
          <rect x="9" y="6" width="2" height="2" fill="#38bdf8"/>
          <!-- 体 -->
          <rect x="4" y="11" width="8" height="4" fill="#64748b"/>
          <rect x="6" y="12" width="4" height="2" fill="#22c55e"/>
        </svg>`;
    }
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
        <!-- 羽飾り -->
        <rect x="7" y="1" width="3" height="2" fill="#ef4444"/>
        <!-- 頭 -->
        <rect x="4" y="3" width="8" height="7" fill="#cbd5e1"/>
        <rect x="5" y="5" width="6" height="3" fill="#1e293b"/>
        <!-- 目 -->
        <rect x="6" y="6" width="1" height="1" fill="#facc15"/>
        <rect x="9" y="6" width="1" height="1" fill="#facc15"/>
        <!-- 鎧 -->
        <rect x="3" y="10" width="10" height="5" fill="#475569"/>
        <rect x="6" y="10" width="4" height="4" fill="#f59e0b"/>
      </svg>`;
  },

  // 宝箱
  chest(size = 76) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges">
        <!-- 外枠(茶色) -->
        <rect x="2" y="4" width="12" height="10" fill="#451a03"/>
        <!-- 本体 -->
        <rect x="3" y="5" width="10" height="8" fill="#b45309"/>
        <rect x="3" y="8" width="10" height="1" fill="#451a03"/>
        <!-- 縁 -->
        <rect x="2" y="4" width="12" height="1" fill="#facc15"/>
        <rect x="2" y="13" width="12" height="1" fill="#eab308"/>
        <rect x="2" y="4" width="1" height="10" fill="#facc15"/>
        <rect x="13" y="4" width="1" height="10" fill="#facc15"/>
        <!-- 鍵穴 -->
        <rect x="6" y="7" width="4" height="3" fill="#fef08a"/>
        <rect x="7" y="8" width="2" height="1" fill="#78350f"/>
      </svg>`;
  },

  // タスクのアイコン
  taskIcon(type = 'face', size = 34) {
    const icons = {
      face: `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="4" y="2" width="8" height="9" fill="#fed7aa"/><rect x="5" y="5" width="2" height="1" fill="#1e293b"/><rect x="9" y="5" width="2" height="1" fill="#1e293b"/><rect x="2" y="8" width="4" height="4" fill="#38bdf8"/><rect x="10" y="8" width="4" height="4" fill="#38bdf8"/><rect x="5" y="11" width="6" height="3" fill="#7dd3fc"/></svg>`,
      food: `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="9" width="12" height="3" fill="#f8fafc"/><rect x="3" y="12" width="10" height="1" fill="#cbd5e1"/><rect x="4" y="6" width="5" height="3" fill="#b45309"/><rect x="9" y="7" width="4" height="2" fill="#facc15"/><rect x="10" y="6" width="2" height="1" fill="#ffffff"/></svg>`,
      clothes: `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="4" y="2" width="8" height="2" fill="#2563eb"/><rect x="2" y="4" width="12" height="4" fill="#3b82f6"/><rect x="4" y="8" width="8" height="6" fill="#2563eb"/><rect x="7" y="3" width="2" height="2" fill="#93c5fd"/></svg>`,
      door: `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="2" width="2" height="1" fill="#dc2626"/><rect x="5" y="3" width="6" height="2" fill="#ef4444"/><rect x="3" y="5" width="10" height="2" fill="#b91c1c"/><rect x="4" y="7" width="8" height="7" fill="#fef3c7"/><rect x="7" y="9" width="3" height="5" fill="#92400e"/></svg>`,
      bag: `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="2" width="4" height="2" fill="#475569"/><rect x="3" y="4" width="10" height="10" fill="#0f766e"/><rect x="4" y="8" width="8" height="4" fill="#14b8a6"/><rect x="7" y="7" width="2" height="2" fill="#facc15"/></svg>`,
      book: `<svg width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="2" width="10" height="12" fill="#4f46e5"/><rect x="4" y="3" width="8" height="10" fill="#eef2ff"/><rect x="5" y="5" width="6" height="1" fill="#6366f1"/><rect x="5" y="7" width="6" height="1" fill="#6366f1"/></svg>`
    };
    return icons[type] || icons.bag;
  }
};


// Web Audio API
const RetroAudio = {
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },
  playTone(freq, type = 'square', duration = 0.08, delay = 0, vol = 0.08) {
    if (!state.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch (e) {}
  },
  click() {
    this.playTone(660, 'square', 0.05, 0, 0.06);
  },
  completeTask() {
    this.playTone(523.25, 'square', 0.07, 0, 0.07);
    this.playTone(783.99, 'square', 0.12, 0.07, 0.07);
  },
  damage() {
    this.playTone(180, 'sawtooth', 0.14, 0, 0.09);
    this.playTone(130, 'sawtooth', 0.18, 0.1, 0.09);
  },
  fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.09, 0.18, 0.27, 0.42, 0.54];
    const durs  = [0.08, 0.08, 0.08, 0.13, 0.10, 0.35];
    notes.forEach((n, i) => this.playTone(n, 'square', durs[i], times[i], 0.08));
  }
};


// お供キャラクターのセリフ
const COMPANIONS = {
  knight: {
    id: 'knight',
    name: '鬼教官ナイト「クロック」',
    role: '厳格・スパルタ指揮官',
    desc: '甘い自己申告を許さない熱血騎士。自分でできない人向け。',
    quotes: {
      morningOk: 'よし、定刻通りの出陣だ！この調子で準備を片付けるぞ！',
      sabaYomi: (avg) => `貴様の「あと5分」は過去統計で平均${avg}分だ！甘えを捨てて今すぐ動け！`,
      panic: '時間が押している！優先度の低いタスクを切り捨てて出発を死守しろ！',
      commuteStart: '移動時間も戦場だ！スキマ時間でミニ課題を討伐せよ！',
      success: '見事な勝利だ！準備を片付けて、ダンジョンの冒険時間を勝ち取ったな！'
    }
  },
  fairy: {
    id: 'fairy',
    name: '励ましフェアリー「ルミ」',
    role: '癒やし・ポジティブ支援',
    desc: '寝坊しても責めずに励ます、優しくしてほしい人向け。',
    quotes: {
      morningOk: 'おはようっ！バッチリ起きられたね！今日も素敵な冒険にしよう♪',
      sabaYomi: (avg) => `えへへ、過去の記録だとあなたの「あと5分」は平均${avg}分みたい…！一緒に急ごうね！`,
      panic: 'ひゃ〜時間がピンチだよ！無理せずできることだけサッと済ませよう！',
      commuteStart: '移動時間だね！少しだけ課題を進めると夜にたくさん遊べるよ〜！',
      success: 'やったぁ〜！大成功だよっ！頑張った分だけダンジョンで遊べるね！'
    }
  },
  robo: {
    id: 'robo',
    name: '毒舌データロボ「サバヨミくん」',
    role: '冷徹・統計分析AI',
    desc: '過去のサバ読み誤差を小数点第1位まで計算して突きつける分析ロボ。真面目な人向け。',
    quotes: {
      morningOk: '誤差0分。生体反応正常。極めて稀な優等生パターンを検出しました。',
      sabaYomi: (avg) => `警告：あなたの自己申告「あと5分」の実測平均は${avg}分（乖離率+${Math.round((avg/5 - 1)*100)}%）です。`,
      panic: '遅刻確率87.4%に上昇。朝食および整髪プロセスの強制パージを推奨します。',
      commuteStart: '移動フェーズ移行。課題を達成してダンジョンの冒険時間を獲得しましょう。',
      success: 'タスク完遂を確認。ダンジョンの冒険時間が加算されました。'
    }
  }
};


// localStorage
const STORAGE_KEY = 'chronoquest_rpg_v1';

// 初期状態
function getDefaultState() {
  const today = new Date();
  const fmtDate = (daysAgo) => {
    const d = new Date(today);
    d.setDate(d.getDate() - daysAgo);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  };

  return {
    onboarded: false,
    soundEnabled: true,
    clockOffsetSec: 0,
    companionId: 'knight',
    level: 1, // レベル
    exp: 0,   // 経験値
    nextLevelExp: 200,
    freeTimeBank: 0, // 自由時間貯金（分）

    // 複数ルーティンの作成(朝用やバイト前用など)
    dataVersion: 2,
    taskDay: getDayKey(),
    rewardLedger: {},
    gameAccess: { bankMs: 0, endsAt: null, owner: null },
    dungeon: { floor: 1, bestFloor: 1, heroHp: 100, monsterHp: 120, board: [], revealed: [], matched: [], resolveAt: null, outcome: null, message: '同じ紋章を2枚そろえて攻撃しよう。' },
    activePresetId: 'preset_morning',
    presets: [
      {
        id: 'preset_morning',
        name: '大学・朝用ルーティン',
        wakeTarget: '07:00',
        arriveTarget: '08:30',
        commuteMinutes: 40,
        tasks: [
          { id: 't1', name: '洗顔', minutes: 5, icon: 'face', priority: 1, done: false, sacrificed: false },
          { id: 't2', name: '朝食', minutes: 15, icon: 'food', priority: 3, done: false, sacrificed: false },
          { id: 't3', name: '着替え', minutes: 10, icon: 'clothes', priority: 1, done: false, sacrificed: false },
          { id: 't4', name: '家を出る', minutes: 5, icon: 'door', priority: 1, done: false, sacrificed: false }
        ]
      },
      {
        id: 'preset_parttime',
        name: '夕方・バイト前ルーティン',
        wakeTarget: '15:30',
        arriveTarget: '17:00',
        commuteMinutes: 30,
        tasks: [
          { id: 'pt1', name: '身だしなみ', minutes: 10, icon: 'face', priority: 2, done: false, sacrificed: false },
          { id: 'pt2', name: '軽食補給', minutes: 15, icon: 'food', priority: 3, done: false, sacrificed: false },
          { id: 'pt3', name: '制服・持ち物', minutes: 10, icon: 'bag', priority: 1, done: false, sacrificed: false },
          { id: 'pt4', name: '家を出る', minutes: 5, icon: 'door', priority: 1, done: false, sacrificed: false }
        ]
      }
    ],

    // 移動中ミニ課題リスト
    miniQuests: [
      { id: 'mq1', title: '英単語アプリ 30語', minutes: 15, exp: 45 },
      { id: 'mq2', title: '講義レポート構成メモ', minutes: 20, exp: 60 },
      { id: 'mq3', title: '専門書・読書 1章', minutes: 10, exp: 30 },
      { id: 'mq4', title: 'タスク整理・メール返信', minutes: 5, exp: 15 }
    ],

    // 過去データの履歴
    history: [
      { date: fmtDate(4), snoozeLoss: 18, studyGain: 25, declaredSnooze: 5, note: '朝食を削ってギリギリセーフ' },
      { date: fmtDate(3), snoozeLoss: 12, studyGain: 15, declaredSnooze: 5, note: '電車で英単語クリア' },
      { date: fmtDate(2), snoozeLoss: 0,  studyGain: 30, declaredSnooze: 0, note: '定刻起床！完全勝利' },
      { date: fmtDate(1), snoozeLoss: 14, studyGain: 20, declaredSnooze: 5, note: 'レポート構成を進めて挽回' }
    ],

    // セッション状態
    battleSession: {
      wokeUpAt: null,       // 実際の起床打刻時刻
      snoozeLossMin: 0,     // 二度寝ロス(分)
      shortenedPlanActive: false
    },

    // 移動中タイマー
    commuteSession: {
      activeQuestId: null,
      remainingSec: 0,
      totalSec: 0,
      running: false,
      lastTickMs: null,
      customAvailableMin: null
    },

    // 報酬画面用データ
    rewardData: {
      title: '電車移動クエスト',
      completedItems: ['電車に乗る', 'スキマ課題クリア', '時間通り到着'],
      gainedMinutes: 20,
      gainedExp: 60
    }
  };
}

const PAGE_INSTANCE_ID = makeId('page');
let presetEditor = null;
let state = loadState();
let currentScreen = state.onboarded ? 'home' : 'onboarding';
let onboardingStep = 1;
let tempOnboarding = {
  companionId: state.companionId,
  wakeTarget: '07:00',
  arriveTarget: '08:30',
  commuteMinutes: 40,
  tasks: [
    { name: '洗顔', minutes: 5, icon: 'face', priority: 1 },
    { name: '朝食', minutes: 15, icon: 'food', priority: 3 },
    { name: '着替え', minutes: 10, icon: 'clothes', priority: 1 },
    { name: '家を出る', minutes: 5, icon: 'door', priority: 1 }
  ],
  miniQuests: [
    { title: '英単語アプリ 30語', minutes: 15 },
    { title: 'レポート構成メモ', minutes: 20 },
    { title: '読書・ニュース確認', minutes: 10 }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return normalizeState(raw ? JSON.parse(raw) : getDefaultState());
  } catch (e) {
    return normalizeState(getDefaultState());
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('保存エラー:', e);
  }
}


// 時間
function getSyncedNow() {
  return new Date(Date.now() + (state.clockOffsetSec || 0) * 1000);
}

function formatTimeHMS(date) {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function formatTimeHM(date) {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

function formatJapaneseAmPm(date) {
  const h = date.getHours();
  const m = String(date.getMinutes()).padStart(2, '0');
  const period = h < 12 ? '午前' : '午後';
  const h12 = h === 0 ? 12 : (h > 12 ? h - 12 : h);
  return `${period} ${h12}:${m}`;
}

function parseTodayTime(hhmm) {
  const [hh, mm] = hhmm.split(':').map(Number);
  const now = getSyncedNow();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0, 0);
  return d;
}


function getActivePreset() {
  return state.presets.find(p => p.id === state.activePresetId) || state.presets[0];
}


// 過去のサバ読み平均(「あと5分」ではなく実測平均)を計算
function getAverageSabaYomi() {
  const snoozeRecords = state.history.filter(h => h.snoozeLoss > 0);
  if (snoozeRecords.length === 0) return '14.5';
  const sum = snoozeRecords.reduce((acc, cur) => acc + cur.snoozeLoss, 0);
  return (sum / snoozeRecords.length).toFixed(1);
}


// 朝のリアルタイム状況計算
function calculateBattleMetrics() {
  const now = getSyncedNow();
  const preset = getActivePreset();
  const wakeDate = parseTodayTime(preset.wakeTarget);
  const arriveDate = parseTodayTime(preset.arriveTarget);

  // 目的地到着までの残り分数
  const msToArrive = arriveDate.getTime() - now.getTime();
  const minToArrive = Math.round(msToArrive / 60000);

  // 家を出るべきリミット時刻(到着目標-移動時間)
  const leaveLimitDate = new Date(arriveDate.getTime() - preset.commuteMinutes * 60000);
  const minToLeave = Math.round((leaveLimitDate.getTime() - now.getTime()) / 60000);

  // 未完了タスクの合計所要時間
  const remainingTaskMin = preset.tasks
    .filter(t => !t.done && !t.sacrificed)
    .reduce((sum, t) => sum + t.minutes, 0);

  // 二度寝ロス時間
  let snoozeLoss = state.battleSession.snoozeLossMin;
  if (!state.battleSession.wokeUpAt) {
    const diffWake = Math.floor((now.getTime() - wakeDate.getTime()) / 60000);
    snoozeLoss = diffWake > 0 ? diffWake : 0;
  }

  // 余裕時間（家を出るまでの残り時間-残り準備時間）
  const bufferMin = minToLeave - remainingTaskMin;

  // リアル到着予想時刻（現在時刻+残り準備時間+移動時間）
  const predictedArriveDate = new Date(now.getTime() + (remainingTaskMin + preset.commuteMinutes) * 60000);

  // 焦り度
  let panicPercent = 15;
  if (bufferMin < 0) {
    panicPercent = Math.min(100, 75 + Math.abs(bufferMin) * 2.5);
  } else if (bufferMin < 10) {
    panicPercent = 65 - bufferMin * 2;
  } else {
    panicPercent = Math.max(10, 40 - bufferMin);
  }

  // 主人公の表情判定
  let heroMood = 'normal';
  if (panicPercent >= 80 || minToArrive < preset.commuteMinutes) {
    heroMood = 'despair';
  } else if (panicPercent >= 45 || snoozeLoss >= 5) {
    heroMood = 'sweat';
  }

  return {
    now,
    preset,
    wakeDate,
    arriveDate,
    leaveLimitDate,
    minToArrive,
    minToLeave,
    remainingTaskMin,
    snoozeLoss,
    bufferMin,
    predictedArriveDate,
    panicPercent: Math.round(panicPercent),
    heroMood
  };
}


// 通知
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  const colors = {
    info: 'bg-slate-900 border-sky-400 text-white',
    success: 'bg-amber-950 border-amber-400 text-amber-100',
    danger: 'bg-red-950 border-red-400 text-red-100'
  };
  el.className = `${colors[type] || colors.info} border-2 px-3.5 py-2.5 rounded-lg shadow-xl text-xs leading-relaxed transition-all duration-300`;
  el.innerHTML = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-8px)';
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

function openModal(htmlContent) {
  RetroAudio.click();
  document.getElementById('modal-box').innerHTML = htmlContent;
  document.getElementById('modal-backdrop').classList.remove('hidden');
}

function closeModal() {
  RetroAudio.click();
  document.getElementById('modal-backdrop').classList.add('hidden');
}


// 画面遷移
function switchScreen(screenName) {
  if (currentScreen === 'game' && screenName !== 'game') pauseDungeon(false);
  RetroAudio.click();
  currentScreen = screenName;
  renderApp();
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  document.getElementById('sound-icon').textContent = state.soundEnabled ? '🔊' : '🔇';
  if (state.soundEnabled) RetroAudio.click();
  showToast(state.soundEnabled ? 'レトロ効果音 ON' : '効果音 OFF');
}

// 経験値とレベルアップ判定
function gainExp(amount) {
  state.exp += amount;
  let leveledUp = false;
  while (state.exp >= state.nextLevelExp) {
    state.exp -= state.nextLevelExp;
    state.level += 1;
    state.nextLevelExp = Math.round(state.nextLevelExp * 1.25);
    leveledUp = true;
  }
  saveState();
  if (leveledUp) {
    showToast(`🎉 LEVEL UP！ Lv.${state.level} に上がった！`, 'success');
  }
}


// 初期質問
function renderOnboarding() {
  document.getElementById('bottom-nav').classList.add('hidden');

  if (onboardingStep === 1) {
    return `
      <div class="p-4 flex-1 flex flex-col justify-between bg-slate-900 text-white">
        <div>
          <div class="text-center py-2">
            <span class="font-pixel-en text-[10px] text-amber-400 tracking-widest">CHRONO QUEST RPG</span>
            <h1 class="text-xl font-bold text-amber-300 mt-1">⚔️ 冒険者登録ウィザード</h1>
            <p class="text-xs text-slate-300 mt-1">質問 1 / 3：一緒に戦う「お供」を選ぼう！</p>
          </div>

          <div class="space-y-3 mt-4">
            ${Object.values(COMPANIONS).map(c => {
              const selected = tempOnboarding.companionId === c.id;
              return `
                <div onclick="selectOnboardingCompanion('${c.id}')"
                     class="cursor-pointer p-3 rounded-xl border-2 transition ${selected ? 'bg-amber-950/60 border-amber-400 shadow-lg' : 'bg-slate-800 border-slate-600 hover:border-slate-400'}">
                  <div class="flex items-center gap-3">
                    <div class="bg-slate-900 p-1.5 rounded-lg border border-slate-700 shrink-0">
                      ${PixelArt.companion(c.id, 46)}
                    </div>
                    <div class="flex-1">
                      <div class="flex items-center justify-between">
                        <span class="font-bold text-sm text-amber-200">${c.name}</span>
                        ${selected ? '<span class="text-[10px] bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded">選択中</span>' : ''}
                      </div>
                      <div class="text-[11px] text-sky-300 mt-0.5">${c.role}</div>
                      <p class="text-xs text-slate-300 mt-1 leading-snug">${c.desc}</p>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <button onclick="nextOnboardingStep(2)" class="w-full mt-5 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl btn-retro text-sm">
          次へ：あなたの朝ルーティンを設定 ▶
        </button>
      </div>
    `;
  }

  if (onboardingStep === 2) {
    return `
      <div class="p-4 flex-1 flex flex-col justify-between bg-slate-900 text-white">
        <div>
          <div class="text-center py-2">
            <h2 class="text-lg font-bold text-amber-300">⏰ 質問 2 / 3：出発ルーティン設定</h2>
            <p class="text-xs text-slate-300 mt-1">目標時間と毎朝の準備タスクを入力してね（後から複数追加可能）</p>
          </div>

          <div class="bg-slate-800 p-3 rounded-xl border border-slate-700 mt-3 space-y-3">
            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block text-[11px] text-slate-300 mb-1">起床目標</label>
                <input type="time" id="ob-wake" value="${tempOnboarding.wakeTarget}"
                       onchange="tempOnboarding.wakeTarget = this.value"
                       class="w-full bg-slate-950 border border-slate-600 rounded px-2 py-1.5 text-sm text-amber-300 font-bold">
              </div>
              <div>
                <label class="block text-[11px] text-slate-300 mb-1">到着目標</label>
                <input type="time" id="ob-arrive" value="${tempOnboarding.arriveTarget}"
                       onchange="tempOnboarding.arriveTarget = this.value"
                       class="w-full bg-slate-950 border border-slate-600 rounded px-2 py-1.5 text-sm text-sky-300 font-bold">
              </div>
              <div>
                <label class="block text-[11px] text-slate-300 mb-1">移動時間(分)</label>
                <input type="number" min="1" max="240" value="${tempOnboarding.commuteMinutes}"
                       onchange="tempOnboarding.commuteMinutes = Number(this.value) || 30"
                       class="w-full bg-slate-950 border border-slate-600 rounded px-2 py-1.5 text-sm text-emerald-300 font-bold">
              </div>
            </div>

            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="text-xs font-bold text-amber-200">朝の準備クエスト（個数の上限なし）</label>
                <button onclick="addOnboardingTask()" class="text-[11px] bg-sky-600 px-2 py-0.5 rounded text-white">+ 追加</button>
              </div>
              <div class="space-y-2 max-h-48 overflow-y-auto pr-1">
                ${tempOnboarding.tasks.map((t, idx) => `
                  <div class="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-700">
                    <input type="text" value="${escapeHtml(t.name)}" placeholder="タスク名"
                           onchange="tempOnboarding.tasks[${idx}].name = this.value"
                           class="flex-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white">
                    <input type="number" min="1" max="60" value="${t.minutes}"
                           onchange="tempOnboarding.tasks[${idx}].minutes = Number(this.value) || 5"
                           class="w-14 bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-xs text-amber-300 text-right">
                    <span class="text-[11px] text-slate-400">分</span>
                    ${tempOnboarding.tasks.length > 1 ? `<button onclick="removeOnboardingTask(${idx})" class="text-red-400 text-xs px-1">✕</button>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2 mt-4">
          <button onclick="nextOnboardingStep(1)" class="py-3 bg-slate-700 text-white font-bold rounded-xl btn-retro text-xs">
            ◀ 戻る
          </button>
          <button onclick="nextOnboardingStep(3)" class="py-3 bg-amber-400 text-slate-950 font-bold rounded-xl btn-retro text-xs">
            次へ：移動中の課題 ▶
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="p-4 flex-1 flex flex-col justify-between bg-slate-900 text-white">
      <div>
        <div class="text-center py-2">
          <h2 class="text-lg font-bold text-amber-300">📚 質問 3 / 3：移動中のミニ課題</h2>
          <p class="text-xs text-slate-300 mt-1">課題をクリアして、ダンジョンで遊べる時間を獲得しよう！</p>
        </div>

        <div class="bg-slate-800 p-3 rounded-xl border border-slate-700 mt-3 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-300">ミニ課題リスト</span>
            <button onclick="addOnboardingQuest()" class="text-[11px] bg-emerald-600 px-2 py-0.5 rounded text-white">+ 課題追加</button>
          </div>
          <div class="space-y-2 max-h-56 overflow-y-auto">
            ${tempOnboarding.miniQuests.map((q, idx) => `
              <div class="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-700">
                <input type="text" value="${escapeHtml(q.title)}" placeholder="例：英単語20個"
                       onchange="tempOnboarding.miniQuests[${idx}].title = this.value"
                       class="flex-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white">
                <input type="number" min="3" max="120" value="${q.minutes}"
                       onchange="tempOnboarding.miniQuests[${idx}].minutes = Number(this.value) || 10"
                       class="w-14 bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-xs text-emerald-300 text-right">
                <span class="text-[11px] text-slate-400">分</span>
                ${tempOnboarding.miniQuests.length > 1 ? `<button onclick="removeOnboardingQuest(${idx})" class="text-red-400 text-xs px-1">✕</button>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 mt-4">
        <button onclick="nextOnboardingStep(2)" class="py-3 bg-slate-700 text-white font-bold rounded-xl btn-retro text-xs">
          ◀ 戻る
        </button>
        <button onclick="finishOnboarding()" class="py-3 bg-emerald-400 text-slate-950 font-bold rounded-xl btn-retro text-sm">
          ⚔️ 冒険をスタート！
        </button>
      </div>
    </div>
  `;
}

// スタート画面
function renderHome() {
  document.getElementById('bottom-nav').classList.remove('hidden');
  const comp = COMPANIONS[state.companionId] || COMPANIONS.knight;
  const avgSaba = getAverageSabaYomi();
  const preset = getActivePreset();
  const expPct = Math.min(100, Math.round((state.exp / state.nextLevelExp) * 100));

  return `
    <div class="p-3.5 space-y-3.5 bg-slate-900 text-white flex-1">
      <!-- タイトル -->
      <div class="bg-gradient-to-r from-red-700 via-amber-600 to-yellow-500 p-3 rounded-xl border-2 border-amber-200 shadow-lg text-center">
        <div class="font-pixel-en text-[10px] text-yellow-100 tracking-widest">CHRONO QUEST RPG</div>
        <h1 class="text-xl font-bold text-white drop-shadow">⚔️ サバ読みバスターズ ⚔️</h1>
      </div>

      <!-- ステータス -->
      <div class="rpg-box rounded-xl p-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="bg-slate-950 p-1 rounded-lg border-2 border-amber-400">
              ${PixelArt.hero('normal', 46)}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-pixel-en text-xs text-amber-300">Lv.${state.level}</span>
                <span class="text-xs bg-slate-700 px-2 py-0.5 rounded text-slate-200">時間ハンター</span>
              </div>
              <div class="w-32 h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-600 mt-1.5">
                <div class="h-full bg-gradient-to-r from-emerald-400 to-lime-300" style="width: ${expPct}%"></div>
              </div>
              <div class="text-[10px] text-slate-400 mt-0.5">EXP: ${state.exp} / ${state.nextLevelExp}</div>
            </div>
          </div>

          <!-- 自由時間貯金残高 -->
          <div onclick="openRewardShopModal()" class="cursor-pointer bg-amber-950/80 hover:bg-amber-900 border-2 border-amber-400 rounded-xl px-3 py-2 text-right transition">
            <div class="text-[10px] text-amber-200">🎮 冒険できる時間</div>
            <div data-game-clock class="text-lg font-bold text-amber-300 leading-tight">${formatGameTime()}</div>
            <div class="text-[9px] text-amber-400 underline">タップでダンジョンへ</div>
          </div>
        </div>

        <!-- お供キャラの言葉 -->
        <div class="mt-3 pt-2.5 border-t border-slate-700 flex items-start gap-2.5">
          <div class="bg-slate-950 p-1 rounded-lg border border-sky-400 shrink-0 animate-float">
            ${PixelArt.companion(comp.id, 42)}
          </div>
          <div class="flex-1 bg-slate-950/90 border border-slate-600 rounded-lg p-2 text-xs leading-relaxed">
            <div class="text-[10px] text-sky-300 font-bold mb-0.5">${comp.name}</div>
            <p class="text-amber-100">「${comp.quotes.sabaYomi(avgSaba)}」</p>
          </div>
        </div>
      </div>

      <!-- 使用中ルーティンプリセット切替バー -->
      <div class="bg-slate-800 border border-slate-700 rounded-xl p-2.5 flex items-center justify-between gap-2">
        <div class="flex-1 min-w-0">
          <div class="text-[10px] text-slate-400">現在の装備ルーティン：</div>
          <select onchange="changePreset(this.value)" class="w-full bg-slate-950 text-amber-300 text-xs font-bold py-1.5 px-2 rounded border border-slate-600 mt-0.5">
            ${state.presets.map(p => `<option value="${p.id}" ${p.id === state.activePresetId ? 'selected' : ''}>${escapeHtml(p.name)}（起床${p.wakeTarget}→着${p.arriveTarget}）</option>`).join('')}
          </select>
        </div>
        <button onclick="openPresetManagerModal()" class="btn-retro bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-2.5 py-2 rounded-lg shrink-0">
          ⚙️ 編集・追加
        </button>
      </div>

      <div class="space-y-2.5 pt-1">
        <div class="text-xs text-slate-300 font-bold flex items-center justify-between">
          <span>▼ 起動する冒険モードを選択</span>
          <span class="text-[10px] text-slate-400">どちらからでも直接起動OK</span>
        </div>

        <!-- ① 移動前バトル起動ボタン -->
        <button onclick="switchScreen('battle')" class="w-full text-left p-3.5 rounded-xl bg-gradient-to-r from-red-700 to-orange-600 hover:from-red-600 hover:to-orange-500 border-2 border-red-200 btn-retro flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="bg-red-950/70 p-2 rounded-lg border border-red-300 text-2xl">⚔️</div>
            <div>
              <div class="font-bold text-base text-white">移動前バトルを起動</div>
              <div class="text-[11px] text-red-100">起床打刻・二度寝サバ読み計測・出発準備クエスト</div>
            </div>
          </div>
          <span class="font-pixel-en text-xs bg-red-950/60 px-2 py-1 rounded text-amber-300">START▶</span>
        </button>

        <!-- ② 移動中クエスト起動ボタン -->
        <button onclick="switchScreen('commute')" class="w-full text-left p-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-amber-500 hover:from-sky-500 hover:to-amber-400 border-2 border-yellow-200 btn-retro flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="bg-sky-950/60 p-2 rounded-lg border border-yellow-200 text-2xl">🚃</div>
            <div>
              <div class="font-bold text-base text-white">移動中クエストを起動</div>
              <div class="text-[11px] text-yellow-50">スキマ時間ミニ課題消化 ＆ 冒険時間GET</div>
            </div>
          </div>
          <span class="font-pixel-en text-xs bg-slate-950/60 px-2 py-1 rounded text-yellow-300">QUEST▶</span>
        </button>
      </div>
    </div>
  `;
}

// 移動前画面
function renderBattle() {
  document.getElementById('bottom-nav').classList.remove('hidden');
  const m = calculateBattleMetrics();
  const pendingTasks = m.preset.tasks.filter(t => !t.done && !t.sacrificed);
  const completedCount = m.preset.tasks.filter(t => t.done).length;
  const comp = COMPANIONS[state.companionId] || COMPANIONS.knight;

  // HPバー
  const hpPercent = Math.max(5, 100 - m.panicPercent);
  const isCritical = m.panicPercent >= 70;
  const monsterType = isCritical ? 'critical' : 'sleep';
  const monsterName = isCritical ? '遅刻大魔王' : '睡眠不足モンスター';

  const cardColors = [
    'bg-sky-400 text-slate-950',
    'bg-amber-400 text-slate-950',
    'bg-emerald-400 text-slate-950',
    'bg-lime-400 text-slate-950'
  ];

  let companionMsg = comp.quotes.morningOk;
  if (m.snoozeLoss > 0) {
    companionMsg = comp.quotes.sabaYomi(getAverageSabaYomi());
  }
  if (isCritical) {
    companionMsg = comp.quotes.panic;
  }

  return `
    <div class="p-2.5 flex-1 flex flex-col bg-red-950">
      <div class="pixel-frame-battle rounded-2xl flex-1 flex flex-col overflow-hidden relative">

        <div class="bg-gradient-to-b from-orange-600 to-red-600 text-white py-2 px-3 border-b-4 border-red-900 flex items-center justify-between">
          <span class="text-xs bg-red-950/60 px-2 py-0.5 rounded font-bold">${escapeHtml(m.preset.name)}</span>
          <h2 class="text-base font-bold tracking-wider drop-shadow">朝前バトルモード</h2>
          <button onclick="resetBattleTasks()" class="text-[11px] bg-red-950/70 hover:bg-red-900 px-2 py-0.5 rounded border border-red-300">リセット</button>
        </div>

        <div class="bg-orange-100/90 px-2.5 pt-2.5 pb-2 border-b-2 border-red-300">
          <div class="flex items-center gap-2">
            <!-- 主人公アバター -->
            <div class="relative shrink-0">
              <div class="w-[74px] h-[74px] rounded-full border-4 ${isCritical ? 'border-red-600 animate-panic' : 'border-orange-600'} bg-sky-200 flex items-center justify-center overflow-hidden shadow-md">
                ${PixelArt.hero(m.heroMood, 62)}
              </div>
              <span class="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-900 text-white whitespace-nowrap">
                ${m.heroMood === 'despair' ? '絶望!' : m.heroMood === 'sweat' ? '焦り中' : '余裕!'}
              </span>
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between text-[11px] font-bold text-slate-900 mb-0.5">
                <span class="font-pixel-en text-[10px] text-red-700">PANIC / HP</span>
                <span class="text-red-700">焦り度 ${m.panicPercent}%</span>
              </div>
              <div class="w-full h-3.5 bg-slate-900 rounded-sm p-0.5 border border-slate-800">
                <div class="h-full bg-gradient-to-r from-orange-500 to-red-600 transition-all duration-300" style="width: ${m.panicPercent}%"></div>
              </div>
              <div class="w-full h-2.5 bg-slate-900 rounded-sm p-0.5 border border-slate-800 mt-1">
                <div class="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300" style="width: ${hpPercent}%"></div>
              </div>
              <div class="flex justify-between text-[10px] text-slate-700 mt-0.5 font-bold">
                <span>ロス: ${m.snoozeLoss}分</span>
                <span>到着予想: ${formatTimeHM(m.predictedArriveDate)}</span>
              </div>
            </div>

            <div class="w-[74px] bg-purple-950 border-2 border-slate-900 rounded-lg p-1 text-center text-white shrink-0 shadow">
              <div class="flex justify-center ${isCritical ? 'animate-panic' : 'animate-float'}">
                ${PixelArt.monster(monsterType, 36)}
              </div>
              <div class="text-[8px] leading-tight text-purple-200 mt-0.5 font-bold">${monsterName}</div>
            </div>
          </div>

          <!-- 起床打刻＆二度寝計測バー -->
          <div class="mt-2 bg-white/95 border-2 border-red-400 rounded-lg p-2 flex items-center justify-between gap-2">
            ${!state.battleSession.wokeUpAt ? `
              <div class="text-[11px] leading-tight">
                <span class="text-slate-600">目標起床 <b>${m.preset.wakeTarget}</b></span><br>
                <span class="text-red-600 font-bold">現在 +${m.snoozeLoss}分の二度寝ロス中！</span>
              </div>
              <button onclick="recordWakeUp()" class="btn-retro bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shrink-0">
                ⏰ 今起きた！打刻
              </button>
            ` : `
              <div class="text-[11px] leading-tight flex-1">
                <span class="text-emerald-700 font-bold">✓ 起床打刻済（${formatTimeHM(new Date(state.battleSession.wokeUpAt))}）</span>
                <span class="text-red-600 font-bold ml-1">二度寝ロス: ${state.battleSession.snoozeLossMin}分</span>
              </div>
              ${m.bufferMin < 0 ? `
                <button onclick="applyShortenedPlan()" class="btn-retro bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-1 rounded shrink-0">
                  ⚡短縮プラン発動
                </button>
              ` : ''}
            `}
          </div>

          <div class="mt-1.5 bg-slate-900 text-white rounded-lg px-2 py-1.5 flex items-center gap-2 text-[11px]">
            <div class="shrink-0">${PixelArt.companion(comp.id, 26)}</div>
            <div class="leading-snug text-amber-200 flex-1">${companionMsg}</div>
          </div>
        </div>

        <div class="flex-1 p-2.5 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <h3 class="text-sm font-bold text-slate-900 tracking-wide">残り ${pendingTasks.length}件・完了 ${completedCount}/${m.preset.tasks.length}件</h3>
              <span class="text-[11px] font-bold ${m.bufferMin < 0 ? 'text-red-600' : 'text-emerald-700'}">
                ${m.bufferMin < 0 ? `⚠️ ${Math.abs(m.bufferMin)}分オーバー中！` : `余裕 +${m.bufferMin}分`}
              </span>
            </div>

            ${pendingTasks.length === 0 ? '<div class="task-empty task-empty-light">残っている準備タスクはありません。</div>' : ''}
            <div class="grid grid-cols-2 gap-2.5">
              ${pendingTasks.map((task, idx) => {
                const bgClass = cardColors[idx % cardColors.length];
                const isDangerCut = !task.done && !task.sacrificed && m.bufferMin < 0 && task.priority >= 2;
                const showAlertBadge = !task.done && !task.sacrificed && (isDangerCut || idx === 1 || idx === 2);

                return `
                  <div onclick="toggleBattleTask('${task.id}')"
                       class="quest-tile ${bgClass} ${task.done ? 'completed' : ''} ${task.sacrificed ? 'sacrificed' : ''} rounded-xl p-2.5 cursor-pointer flex flex-col justify-between min-h-[86px]">
                    
                    <!-- アラート -->
                    ${showAlertBadge ? `
                      <span class="animate-badge absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-600 border-2 border-slate-900 text-white font-bold text-xs flex items-center justify-center shadow">
                        !
                      </span>
                    ` : ''}

                    <div class="flex items-center gap-2">
                      <div class="bg-white/80 p-1 rounded-lg border border-slate-800 shrink-0">
                        ${PixelArt.taskIcon(task.icon, 32)}
                      </div>
                      <div class="min-w-0">
                        <div class="font-bold text-sm leading-tight truncate ${task.done || task.sacrificed ? 'line-through' : ''}">
                          ${escapeHtml(task.name)}
                        </div>
                        <div class="text-[10px] font-bold mt-0.5 opacity-85">
                          ${task.sacrificed ? '💀 代償カット' : task.done ? '✅ 完了！' : `⏱ ${task.minutes}分`}
                        </div>
                      </div>
                    </div>

                    <div class="mt-1.5 flex items-center justify-between text-[10px]">
                      ${isDangerCut
                        ? `<span class="bg-red-700 text-white px-1.5 py-0.5 rounded font-bold">消滅危機！</span>`
                        : `<span class="bg-black/15 px-1.5 py-0.5 rounded font-bold">${task.done ? 'EXP +10' : 'タップで完了'}</span>`
                      }
                      ${!task.done && !task.sacrificed && m.bufferMin < 0
                        ? `<button onclick="event.stopPropagation(); sacrificeTask('${task.id}')" class="bg-slate-900 text-amber-300 px-1.5 py-0.5 rounded underline">削る</button>`
                        : ''
                      }
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            ${renderRoutineCompleted(m.preset)}
          </div>

          <!-- ステータスバー -->
          <div class="mt-2.5 bg-slate-900 border-4 border-slate-700 rounded-xl p-2.5 text-white flex items-center justify-between shadow-inner">
            <div>
              <div class="text-[10px] text-sky-300">現在時刻（リアル同期）</div>
              <div id="battle-big-clock" class="text-2xl font-bold tracking-tight text-white">
                ${formatJapaneseAmPm(m.now)}
              </div>
            </div>
            <div class="h-9 w-0.5 bg-slate-600"></div>
            <div class="text-right">
              <div class="text-[11px] text-amber-200">目的地到着まで</div>
              <div class="text-2xl font-bold ${m.minToArrive < m.preset.commuteMinutes ? 'text-red-400' : 'text-amber-400'}">
                ${m.minToArrive}<span class="text-sm ml-0.5">分</span>
              </div>
            </div>
          </div>

          <!-- 出発完了 → 移動中クエストへ移行ボタン -->
          <button onclick="completeDeparture()" class="w-full mt-2 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold rounded-xl btn-retro text-xs">
            🚪 家を出発した！（移動中クエストへ進む ▶）
          </button>
        </div>
      </div>
    </div>
  `;
}

// 移動中クエスト画面
function renderCommute() {
  document.getElementById('bottom-nav').classList.remove('hidden');
  const preset = getActivePreset();
  const comp = COMPANIONS[state.companionId] || COMPANIONS.knight;
  const availableMin = state.commuteSession.customAvailableMin ?? preset.commuteMinutes;
  const activeQuest = state.miniQuests.find(q => q.id === state.commuteSession.activeQuestId);

  // タイマー残り表示
  const remMin = Math.floor(state.commuteSession.remainingSec / 60);
  const remSec = state.commuteSession.remainingSec % 60;
  const timerStr = `${String(remMin).padStart(2, '0')}:${String(remSec).padStart(2, '0')}`;
  const progressPct = state.commuteSession.totalSec > 0
    ? Math.round(((state.commuteSession.totalSec - state.commuteSession.remainingSec) / state.commuteSession.totalSec) * 100)
    : 0;

  return `
    <div class="p-3.5 space-y-3 bg-gradient-to-b from-sky-900 via-slate-900 to-slate-950 text-white flex-1">
      <!-- ヘッダーバナー -->
      <div class="bg-gradient-to-r from-sky-500 to-cyan-400 text-slate-950 p-3 rounded-xl border-2 border-white shadow flex items-center justify-between">
        <div>
          <div class="font-pixel-en text-[9px] text-sky-950">COMMUTE QUEST MODE</div>
          <h2 class="text-base font-bold">🚃 移動中スキマ課題クエスト</h2>
        </div>
        <div class="bg-slate-950 text-amber-300 px-2.5 py-1 rounded-lg text-xs font-bold">
          冒険: ${formatGameTime()}
        </div>
      </div>

      <!-- お供キャラのメッセージ -->
      <div class="rpg-box rounded-xl p-2.5 flex items-center gap-2.5">
        <div class="bg-slate-950 p-1 rounded-lg border border-amber-400 shrink-0 animate-float">
          ${PixelArt.companion(comp.id, 42)}
        </div>
        <div class="text-xs leading-relaxed text-sky-100">
          <div class="text-[10px] text-amber-300 font-bold">${comp.name}</div>
          「${comp.quotes.commuteStart}」
        </div>
      </div>

      <div class="bg-slate-800/90 border border-slate-600 rounded-xl p-3">
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="text-slate-300">今回の移動・スキマ時間：</span>
          <span class="text-amber-300 font-bold text-sm">${availableMin} 分</span>
        </div>
        <input type="range" min="5" max="120" step="5" value="${availableMin}"
               onchange="setCommuteAvailableMin(this.value)"
               class="w-full accent-amber-400 cursor-pointer">
        <div class="flex justify-between text-[10px] text-slate-400">
          <span>5分</span>
          <span>移動時間に合わせて自動おすすめ表示</span>
          <span>120分</span>
        </div>
      </div>

      ${activeQuest ? `
        <!-- 実行中クエスト -->
        <div class="bg-gradient-to-b from-indigo-900 to-slate-900 border-4 border-amber-400 rounded-2xl p-4 text-center space-y-3 shadow-xl">
          <span class="inline-block bg-amber-400 text-slate-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
            ⚔️ クエスト挑戦中！
          </span>
          <h3 class="text-lg font-bold text-white">${escapeHtml(activeQuest.title)}</h3>
          <div class="text-xs text-amber-200">クリア報酬：冒険 +${formatGameTime(taskGameSeconds(activeQuest.minutes) * 1000)} ＆ EXP +${activeQuest.exp}</div>

          <!-- カウントダウン -->
          <div class="bg-slate-950 border-2 border-sky-400 rounded-xl py-3 px-4">
            <div class="font-pixel-en text-3xl text-amber-300 tracking-widest">${timerStr}</div>
            <div class="w-full h-3 bg-slate-800 rounded-full overflow-hidden mt-2 border border-slate-600">
              <div class="h-full bg-gradient-to-r from-sky-400 to-amber-400 transition-all duration-300" style="width: ${progressPct}%"></div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            <button onclick="toggleCommuteTimer()" ${state.commuteSession.remainingSec <= 0 ? 'disabled' : ''} class="btn-retro ${state.commuteSession.running ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-slate-950'} py-2.5 rounded-xl font-bold text-xs">
              ${state.commuteSession.remainingSec <= 0 ? '計測終了' : state.commuteSession.running ? '⏸ 一時停止' : '▶ 再開'}
            </button>
            <button onclick="completeCommuteQuest()" class="btn-retro bg-emerald-400 hover:bg-emerald-300 text-slate-950 py-2.5 rounded-xl font-bold text-xs">
              ✓ 課題が終わったら完了
            </button>
          </div>
          <button onclick="cancelCommuteQuest()" class="text-[11px] text-slate-400 underline">キャンセルして一覧へ戻る</button>
        </div>
      ` : `
        <!-- ミニ課題リスト -->
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-bold text-amber-200">📜 未完了 ${state.miniQuests.filter(q => !q.completedAt).length}件</h3>
            <button onclick="openAddMiniQuestModal()" class="text-[11px] bg-sky-600 hover:bg-sky-500 px-2.5 py-1 rounded text-white font-bold">+ 課題追加</button>
          </div>

          <div class="space-y-2">
            ${state.miniQuests.every(q => q.completedAt) ? '<div class="task-empty">すべての課題が完了しました。新しい課題を追加できます。</div>' : ''}
            ${state.miniQuests.filter(q => !q.completedAt).map(q => {
              const fits = q.minutes <= availableMin;
              return `
                <div class="bg-slate-800 border-2 ${fits ? 'border-amber-400/80' : 'border-slate-700 opacity-75'} rounded-xl p-3 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="bg-slate-950 p-1.5 rounded-lg border border-slate-600 shrink-0">
                      ${PixelArt.taskIcon('book', 30)}
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <span class="font-bold text-sm text-white truncate">${escapeHtml(q.title)}</span>
                        ${fits ? '<span class="text-[9px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.2 rounded shrink-0">ピッタリ!</span>' : ''}
                      </div>
                      <div class="text-[11px] text-emerald-300 mt-0.5">
                        所要 ${q.minutes}分 → 🎮冒険 +${formatGameTime(taskGameSeconds(q.minutes) * 1000)} / EXP +${q.exp}
                      </div>
                    </div>
                  </div>
                  <button onclick="startCommuteQuest('${q.id}')" class="btn-retro bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-3 py-2 rounded-lg shrink-0">
                    挑戦▶
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `}
      ${renderCompletedMiniQuests()}
    </div>
  `;
}

// クリア画面
function renderReward() {
  document.getElementById('bottom-nav').classList.add('hidden');
  const r = state.rewardData;
  const comp = COMPANIONS[state.companionId] || COMPANIONS.knight;

  // 紙吹雪、星、コイン
  const confettiColors = ['#facc15', '#f43f5e', '#38bdf8', '#4ade80', '#fb923c'];
  let particlesHtml = '';
  for (let i = 0; i < 18; i++) {
    const left = (i * 5.5) % 96;
    const delay = (i * 0.23) % 2;
    const dur = 2.2 + (i % 3) * 0.6;
    const color = confettiColors[i % confettiColors.length];
    const isCoin = i % 3 === 0;
    particlesHtml += `
      <div class="confetti-piece" style="left:${left}%; animation-delay:${delay}s; animation-duration:${dur}s;">
        ${isCoin
          ? `<div class="w-3.5 h-3.5 rounded-full bg-yellow-400 border-2 border-amber-700 flex items-center justify-center text-[8px] font-bold text-amber-900">★</div>`
          : `<div class="w-2.5 h-2.5 rotate-45" style="background:${color};"></div>`
        }
      </div>
    `;
  }

  return `
    <div class="p-2.5 flex-1 flex flex-col bg-amber-950">
      <div class="pixel-frame-reward rounded-2xl flex-1 flex flex-col justify-between overflow-hidden relative p-3">
        ${particlesHtml}

        <div class="relative z-10 bg-gradient-to-b from-amber-400 to-yellow-600 text-amber-950 py-2 px-3 rounded-xl border-4 border-amber-900 text-center shadow-md">
          <h2 class="text-base font-bold tracking-wider">✨ 報酬獲得クリア ✨</h2>
        </div>

        <div class="relative z-10 flex items-center justify-between gap-2 my-2">
          <!-- クエスト達成カード -->
          <div class="bg-white/95 border-3 border-slate-900 rounded-xl p-2.5 shadow-md flex-1">
            <div class="text-xs font-bold text-slate-900 border-b border-slate-300 pb-1 mb-1.5">
              ${escapeHtml(r.title)}
            </div>
            <ul class="space-y-1 text-xs font-bold text-slate-800">
              ${r.completedItems.map(item => `
                <li class="flex items-center gap-1.5">
                  <span class="inline-flex items-center justify-center w-4 h-4 bg-emerald-500 text-white rounded text-[10px]">✓</span>
                  <span>${escapeHtml(item)}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="flex flex-col items-center shrink-0">
            <div class="animate-happy drop-shadow-md">
              ${PixelArt.hero('happy', 78)}
            </div>
            <span class="bg-amber-400 border-2 border-slate-900 text-slate-950 font-pixel-en text-[9px] px-2 py-0.5 rounded-full font-bold mt-1">
              SUCCESS!
            </span>
          </div>
        </div>

        <div class="relative z-10 flex flex-col items-center my-1">
          <div class="flex items-center justify-center gap-3">
            <span class="bg-red-600 border-2 border-amber-200 text-white font-pixel-en text-[9px] px-2 py-1 -rotate-12 shadow">SUCCESS!</span>
            <div class="animate-float drop-shadow-lg">
              ${PixelArt.chest(84)}
            </div>
            <span class="bg-red-600 border-2 border-amber-200 text-white font-pixel-en text-[9px] px-2 py-1 rotate-12 shadow">SUCCESS!</span>
          </div>
          <div class="mt-1 text-center">
            <div class="text-lg font-bold text-slate-900 drop-shadow-sm">ダンジョンの冒険時間 獲得！</div>
            <div class="text-xs text-sky-900 font-bold">お供「${comp.quotes.success}」</div>
          </div>
        </div>

        <div class="relative z-10 space-y-2.5">
          <div class="bg-slate-900 border-4 border-amber-400 rounded-xl p-3 text-center text-white shadow-lg">
            <div class="text-base font-bold text-amber-300">今日の冒険 成功！</div>
            <div class="text-sm font-bold text-white mt-1">
              獲得した冒険時間：<span class="text-xl text-yellow-300">${formatGameTime((r.gainedGameSeconds || 0) * 1000)}</span>
            </div>
            <div class="text-[11px] text-emerald-300 mt-0.5">
              経験値 +${r.gainedExp} EXP（冒険できる時間：${formatGameTime()}）
            </div>
          </div>

          <button onclick="switchScreen('game')" class="w-full py-3 bg-emerald-400 text-slate-950 font-bold rounded-xl btn-retro text-sm">
            🎮 ダンジョンで遊ぶ
          </button>
          <button onclick="switchScreen('commute')" class="w-full py-2 text-slate-900 text-xs font-bold underline">
            続けて課題に取り組む
          </button>
          <button onclick="switchScreen('home')" class="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl btn-retro text-sm">
            🏰 ホームへ戻る
          </button>
        </div>
      </div>
    </div>
  `;
}

// 過去データ履歴
function renderStats() {
  document.getElementById('bottom-nav').classList.remove('hidden');
  const avgSaba = getAverageSabaYomi();
  const totalSnooze = state.history.reduce((s, h) => s + h.snoozeLoss, 0);
  const totalGain = state.history.reduce((s, h) => s + h.studyGain, 0);
  const balance = totalGain - totalSnooze;

  // 直近7日分のグラフ用データ
  const recent = state.history.slice(-7);
  const maxVal = Math.max(30, ...recent.map(r => Math.max(r.snoozeLoss, r.studyGain)));

  return `
    <div class="p-3.5 space-y-3.5 bg-slate-900 text-white flex-1">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-bold text-amber-300">📊 戦績分析 ＆ 学習グラフ</h2>
        <button onclick="openClockSyncModal()" class="text-[11px] bg-slate-800 border border-slate-600 px-2.5 py-1 rounded text-sky-300">
          ⏱ 時刻微調整
        </button>
      </div>

      <!-- サバ読み学習サマリーカード -->
      <div class="grid grid-cols-3 gap-2 text-center">
        <div class="bg-slate-800 border border-red-500/60 rounded-xl p-2">
          <div class="text-[10px] text-red-300">平均サバ読み</div>
          <div class="text-base font-bold text-red-400 mt-0.5">${avgSaba}分</div>
          <div class="text-[9px] text-slate-400">自己申告5分比</div>
        </div>
        <div class="bg-slate-800 border border-emerald-500/60 rounded-xl p-2">
          <div class="text-[10px] text-emerald-300">累計課題消化</div>
          <div class="text-base font-bold text-emerald-400 mt-0.5">+${totalGain}分</div>
          <div class="text-[9px] text-slate-400">移動中の努力</div>
        </div>
        <div class="bg-slate-800 border border-amber-500/60 rounded-xl p-2">
          <div class="text-[10px] text-amber-300">時間収支</div>
          <div class="text-base font-bold ${balance >= 0 ? 'text-amber-300' : 'text-red-400'} mt-0.5">
            ${balance >= 0 ? `+${balance}` : balance}分
          </div>
          <div class="text-[9px] text-slate-400">アメ − ムチ</div>
        </div>
      </div>

      <div class="rpg-box rounded-xl p-3">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold text-white">📈 日別ムチ＆アメ収支グラフ</span>
          <div class="flex items-center gap-2 text-[10px]">
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 bg-red-500 inline-block"></span>二度寝ロス</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 bg-emerald-400 inline-block"></span>課題消化</span>
          </div>
        </div>

        <div class="h-36 flex items-end justify-around gap-1.5 pt-4 pb-1 px-1 bg-slate-950 rounded-lg border border-slate-700">
          ${recent.map(item => {
            const lossH = Math.round((item.snoozeLoss / maxVal) * 90);
            const gainH = Math.round((item.studyGain / maxVal) * 90);
            return `
              <div class="flex-1 flex flex-col items-center">
                <div class="w-full flex items-end justify-center gap-1 h-24">
                  <div class="w-2.5 bg-red-500 rounded-t transition-all" style="height:${Math.max(4, lossH)}px" title="ロス:${item.snoozeLoss}分"></div>
                  <div class="w-2.5 bg-emerald-400 rounded-t transition-all" style="height:${Math.max(4, gainH)}px" title="消化:${item.studyGain}分"></div>
                </div>
                <div class="text-[10px] text-slate-400 mt-1">${escapeHtml(item.date)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- ログ履歴一覧 -->
      <div class="bg-slate-800 border border-slate-700 rounded-xl p-3">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold text-amber-200">📜 過去の冒険ログ</span>
          <button onclick="resetHistoryData()" class="text-[10px] text-slate-400 underline">サンプル履歴クリア</button>
        </div>
        <div class="space-y-1.5 max-h-40 overflow-y-auto pr-1">
          ${[...state.history].reverse().map(h => `
            <div class="bg-slate-950 p-2 rounded border border-slate-700 flex items-center justify-between text-xs">
              <div>
                <span class="text-slate-400 mr-1.5">${escapeHtml(h.date)}</span>
                <span class="text-white">${escapeHtml(h.note)}</span>
              </div>
              <div class="shrink-0 text-[11px] font-bold">
                <span class="text-red-400">-${h.snoozeLoss}m</span> / <span class="text-emerald-400">+${h.studyGain}m</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- お供の変更、再起動 -->
      <div class="grid grid-cols-2 gap-2">
        <button onclick="openCompanionSelectModal()" class="btn-retro bg-indigo-600 text-white py-2.5 rounded-xl text-xs font-bold">
          🐾 お供キャラ変更
        </button>
        <button onclick="restartWizard()" class="btn-retro bg-slate-700 text-slate-200 py-2.5 rounded-xl text-xs font-bold">
          🔄 初期質問から再設定
        </button>
      </div>

      <button onclick="openLevelResetModal()" class="w-full btn-retro bg-slate-700 text-amber-200 py-2.5 rounded-xl text-xs font-bold">
        レベル・経験値をリセット
      </button>
    </div>
  `;
}


// オンボーディング操作
function selectOnboardingCompanion(id) {
  RetroAudio.click();
  tempOnboarding.companionId = id;
  renderApp();
}
function nextOnboardingStep(step) {
  RetroAudio.click();
  onboardingStep = step;
  renderApp();
}
function addOnboardingTask() {
  RetroAudio.click();
  tempOnboarding.tasks.push({ name: '持ち物確認', minutes: 5, icon: 'bag', priority: 1 });
  renderApp();
}
function removeOnboardingTask(idx) {
  RetroAudio.click();
  tempOnboarding.tasks.splice(idx, 1);
  renderApp();
}
function addOnboardingQuest() {
  RetroAudio.click();
  tempOnboarding.miniQuests.push({ title: '新しい課題', minutes: 15 });
  renderApp();
}
function removeOnboardingQuest(idx) {
  RetroAudio.click();
  tempOnboarding.miniQuests.splice(idx, 1);
  renderApp();
}
function finishOnboarding() {
  RetroAudio.fanfare();
  state.companionId = tempOnboarding.companionId;
  state.presets[0] = {
    ...state.presets[0],
    wakeTarget: tempOnboarding.wakeTarget,
    arriveTarget: tempOnboarding.arriveTarget,
    commuteMinutes: tempOnboarding.commuteMinutes,
    tasks: tempOnboarding.tasks.map((t, i) => ({
      id: 'task_' + Date.now() + '_' + i,
      name: t.name || '準備',
      minutes: clampMinutes(t.minutes),
      icon: t.icon || 'bag',
      priority: t.priority || 1,
      done: false,
      sacrificed: false
    }))
  };
  state.miniQuests = tempOnboarding.miniQuests.map((q, i) => ({
    id: 'mq_' + Date.now() + '_' + i,
    title: q.title || 'ミニ課題',
    minutes: clampMinutes(q.minutes, 10, 120),
    exp: clampMinutes(q.minutes, 10, 120) * 3,
    completedAt: null
  }));
  state.onboarded = true;
  saveState();
  currentScreen = 'home';
  renderApp();
  showToast('⚔️ 冒険者登録完了！サバ読みバスターズへようこそ！', 'success');
}
function restartWizard() {
  RetroAudio.click();
  onboardingStep = 1;
  currentScreen = 'onboarding';
  renderApp();
}

// プリセットの切替
function changePreset(presetId) {
  ensureCurrentDay();
  const preset = state.presets.find(p => p.id === presetId);
  if (!preset) return;
  RetroAudio.click();
  state.activePresetId = preset.id;
  state.battleSession = preset.session;
  saveState();
  renderApp();
  showToast('ルーティン装備を切り替えました！');
}

function openPresetManagerModal() {
  presetEditor = JSON.parse(JSON.stringify(getActivePreset()));
  renderPresetEditor();
}

function saveEditedPreset() {
  ensureCurrentDay();
  if (!capturePresetEditor()) return;
  const index = state.presets.findIndex(p => p.id === presetEditor.id);
  if (index < 0 || presetEditor.tasks.length === 0) return;
  const current = state.presets[index];
  presetEditor.session = current.session;
  presetEditor.tasks.forEach(task => {
    const progress = current.tasks.find(t => t.id === task.id);
    task.done = Boolean(progress?.done);
    task.sacrificed = Boolean(progress?.sacrificed);
    task.completedAt = progress?.completedAt || null;
  });
  state.presets[index] = presetEditor;
  state.activePresetId = presetEditor.id;
  state.battleSession = state.presets[index].session;
  presetEditor = null;
  saveState();
  closeModal();
  renderApp();
  showToast('ルーティン設定を更新しました！', 'success');
}

function createNewPreset() {
  if (presetEditor && capturePresetEditor()) {
    const index = state.presets.findIndex(p => p.id === presetEditor.id);
    if (index >= 0) state.presets[index] = presetEditor;
  }
  const preset = {
    id: makeId('preset'), name: '新しい予定ルーティン', wakeTarget: '09:00',
    arriveTarget: '10:30', commuteMinutes: 35,
    tasks: [{ id: makeId('task'), name: '新しい準備', minutes: 5, icon: 'bag', priority: 1, done: false, sacrificed: false }],
    session: freshBattleSession()
  };
  state.presets.push(preset);
  state.activePresetId = preset.id;
  state.battleSession = preset.session;
  saveState();
  renderApp();
  openPresetManagerModal();
  showToast('新しいルーティンを追加しました！', 'success');
}

// 朝の操作
function recordWakeUp() {
  ensureCurrentDay();
  if (state.battleSession.wokeUpAt) return;
  const m = calculateBattleMetrics();
  state.battleSession.wokeUpAt = m.now.getTime();
  state.battleSession.snoozeLossMin = m.snoozeLoss;
  if (m.snoozeLoss > 0) {
    RetroAudio.damage();
    showToast(`二度寝ロス ${m.snoozeLoss}分を記録しました。`, 'danger');
  } else {
    RetroAudio.completeTask();
    const reward = grantTaskReward(`wake:${state.taskDay}:${m.preset.id}`, 0, 25);
    showToast(reward.exp ? '定刻起床！EXP +25 獲得！' : '起床を記録しました。', 'success');
  }
  saveState();
  renderApp();
}

function toggleBattleTask(taskId) {
  ensureCurrentDay();
  const preset = getActivePreset();
  const task = preset.tasks.find(t => t.id === taskId);
  if (!task || task.sacrificed) return;
  if (task.done) {
    task.done = false;
    task.completedAt = null;
    RetroAudio.click();
  } else {
    task.done = true;
    task.completedAt = Date.now();
    RetroAudio.completeTask();
    const reward = grantTaskReward(`routine:${state.taskDay}:${preset.id}:${task.id}`, taskGameSeconds(task.minutes), 10);
    showToast(reward.seconds ? `完了！冒険時間 +${formatGameTime(reward.seconds * 1000)}` : '完了しました。このタスクの本日の報酬は獲得済みです。', 'success');
  }
  saveState();
  renderApp();
}

function sacrificeTask(taskId) {
  ensureCurrentDay();
  const preset = getActivePreset();
  const task = preset.tasks.find(t => t.id === taskId);
  if (!task || task.done || task.sacrificed) return;
  RetroAudio.damage();
  task.sacrificed = true;
  task.done = false;
  saveState();
  renderApp();
  showToast(`💀 代償発動！「${escapeHtml(task.name)}（${task.minutes}分）」をカットして時間を捻出！`, 'danger');
}

function applyShortenedPlan() {
  ensureCurrentDay();
  const preset = getActivePreset();
  let cutCount = 0;
  preset.tasks.forEach(t => {
    if (!t.done && !t.sacrificed && t.priority >= 2) {
      t.sacrificed = true;
      cutCount++;
    }
  });
  RetroAudio.damage();
  saveState();
  renderApp();
  showToast(cutCount > 0 ? `⚡ 短縮プラン発動！低優先タスク${cutCount}件をカットしました！` : 'すでに最小限のタスクのみです！', 'danger');
}

function resetBattleTasks() {
  ensureCurrentDay();
  RetroAudio.click();
  const preset = getActivePreset();
  preset.tasks.forEach(t => { t.done = false; t.sacrificed = false; t.completedAt = null; });
  preset.session = freshBattleSession();
  state.battleSession = preset.session;
  saveState();
  renderApp();
  showToast('準備の状態を戻しました。本日獲得済みの報酬は再加算されません。');
}

function completeDeparture() {
  ensureCurrentDay();
  const m = calculateBattleMetrics();
  if (m.preset.tasks.some(t => !t.done && !t.sacrificed)) {
    showToast('残っている準備を完了するか、省略するタスクを選んでください。', 'danger');
    return;
  }
  const key = `departure:${state.taskDay}:${m.preset.id}`;
  if (state.battleSession.departedAt || state.rewardLedger[key]) {
    switchScreen('commute');
    return;
  }
  const today = `${m.now.getMonth() + 1}/${m.now.getDate()}`;
  const isOnTime = m.minToArrive >= m.preset.commuteMinutes;
  state.battleSession.departedAt = Date.now();

  // 履歴に二度寝ロスを記録
  state.history.push({
    date: today, snoozeLoss: m.snoozeLoss, studyGain: 0,
    declaredSnooze: m.snoozeLoss > 0 ? 5 : 0,
    note: isOnTime ? '定刻出発成功！' : `ロス${m.snoozeLoss}分から出発`
  });
  const reward = grantTaskReward(key, isOnTime ? 60 : 0, isOnTime ? 40 : 0);
  if (isOnTime) {
    RetroAudio.fanfare();
    state.rewardData = {
      title: m.preset.name,
      completedItems: ['準備タスクを整理', '定刻通り家を出発', '冒険時間を獲得'],
      gainedGameSeconds: reward.seconds, gainedExp: reward.exp
    };
    saveState();
    switchScreen('reward');
  } else {
    saveState();
    showToast('出発を記録しました。移動中の課題へ進もう！');
    switchScreen('commute');
  }
}

// 移動中クエスト操作
function setCommuteAvailableMin(val) {
  state.commuteSession.customAvailableMin = Number(val);
  saveState();
  renderApp();
}

function startCommuteQuest(questId) {
  const q = state.miniQuests.find(item => item.id === questId);
  if (!q || q.completedAt) return;
  if (state.commuteSession.activeQuestId) {
    showToast('実行中の課題を完了するか、キャンセルしてください。');
    return;
  }
  pauseDungeon(false);
  RetroAudio.click();
  state.commuteSession.activeQuestId = q.id;
  state.commuteSession.totalSec = q.minutes * 60;
  state.commuteSession.remainingSec = q.minutes * 60;
  state.commuteSession.running = true;
  state.commuteSession.lastTickMs = Date.now();
  saveState();
  renderApp();
}

function toggleCommuteTimer() {
  if (!state.commuteSession.activeQuestId) return;
  syncCommuteTimer();
  if (state.commuteSession.remainingSec <= 0) return;
  RetroAudio.click();
  state.commuteSession.running = !state.commuteSession.running;
  state.commuteSession.lastTickMs = Date.now();
  saveState();
  renderApp();
}

function cancelCommuteQuest() {
  RetroAudio.click();
  state.commuteSession.activeQuestId = null;
  state.commuteSession.running = false;
  saveState();
  renderApp();
}

function completeCommuteQuest() {
  const q = state.miniQuests.find(item => item.id === state.commuteSession.activeQuestId);
  if (!q || q.completedAt) return;
  q.completedAt = Date.now();
  state.commuteSession.activeQuestId = null;
  state.commuteSession.running = false;
  state.commuteSession.remainingSec = 0;
  state.commuteSession.lastTickMs = null;
  const reward = grantTaskReward(`mini:${q.id}`, taskGameSeconds(q.minutes), q.exp);
  const now = getSyncedNow();
  state.history.push({
    date: `${now.getMonth() + 1}/${now.getDate()}`, snoozeLoss: 0,
    studyGain: q.minutes, declaredSnooze: 0, note: `移動課題「${q.title}」達成`
  });
  state.rewardData = {
    title: '移動中スキマクエスト',
    completedItems: ['移動時間を活用', `「${q.title}」完了`, '冒険時間を獲得'],
    gainedGameSeconds: reward.seconds, gainedExp: reward.exp
  };
  RetroAudio.fanfare();
  saveState();
  switchScreen('reward');
}

function openAddMiniQuestModal() {
  openModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between border-b border-slate-600 pb-2">
        <h3 class="font-bold text-amber-300 text-sm">📚 移動中ミニ課題の追加</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <div>
        <label class="block text-xs text-slate-300">課題内容</label>
        <input type="text" id="new-mq-title" placeholder="例：TOEICリスニング15分" class="w-full bg-slate-950 border border-slate-600 rounded px-2.5 py-2 text-xs text-white mt-1">
      </div>
      <div>
        <label class="block text-xs text-slate-300">所要時間（分）／5分の課題で冒険1分・1件最大10分</label>
        <input type="number" id="new-mq-min" value="15" min="3" max="120" class="w-full bg-slate-950 border border-slate-600 rounded px-2.5 py-2 text-xs text-amber-300 mt-1">
      </div>
      <button onclick="saveNewMiniQuest()" class="w-full btn-retro bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-xl text-xs">
        ＋ リストに追加する
      </button>
    </div>
  `);
}

function saveNewMiniQuest() {
  const title = document.getElementById('new-mq-title').value.trim();
  const min = clampMinutes(document.getElementById('new-mq-min').value, 10, 120);
  if (!title) { showToast('課題内容を入力してください。', 'danger'); return; }
  state.miniQuests.push({ id: makeId('mq'), title, minutes: min, exp: min * 3, completedAt: null });
  saveState();
  closeModal();
  renderApp();
  showToast(`ミニ課題「${escapeHtml(title)}」を追加しました！`, 'success');
}

// ご褒美ショップ
function openRewardShopModal() {
  switchScreen('game');
}

function redeemFreeTime() {
  switchScreen('game');
}

// 時間調節
function openClockSyncModal() {
  const realSys = new Date();
  const synced = getSyncedNow();
  openModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between border-b border-slate-600 pb-2">
        <h3 class="font-bold text-sky-300 text-sm">⏱ リアル時刻同期 ＆ 微調整</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <p class="text-xs text-slate-300 leading-relaxed">
        本アプリは端末のシステム時計（<code>Date.now()</code>）と1ミリ秒単位でリアルタイム同期しています。電波時計等とさらに秒単位で合わせたい場合は以下で調整できます。
      </p>
      <div class="bg-slate-950 p-2.5 rounded-lg border border-slate-700 text-xs space-y-1">
        <div>OSシステム時刻：<b class="text-white font-pixel-en">${formatTimeHMS(realSys)}</b></div>
        <div>アプリ表示時刻：<b class="text-amber-300 font-pixel-en">${formatTimeHMS(synced)}</b></div>
        <div>現在の補正値：<b class="text-sky-300">${state.clockOffsetSec >= 0 ? '+' : ''}${state.clockOffsetSec} 秒</b></div>
      </div>
      <div class="grid grid-cols-4 gap-1.5">
        <button onclick="adjustClockOffset(-5)" class="btn-retro bg-slate-700 py-2 rounded text-xs">-5秒</button>
        <button onclick="adjustClockOffset(-1)" class="btn-retro bg-slate-700 py-2 rounded text-xs">-1秒</button>
        <button onclick="adjustClockOffset(1)" class="btn-retro bg-slate-700 py-2 rounded text-xs">+1秒</button>
        <button onclick="adjustClockOffset(5)" class="btn-retro bg-slate-700 py-2 rounded text-xs">+5秒</button>
      </div>
      <button onclick="resetClockOffset()" class="w-full btn-retro bg-sky-500 text-slate-950 font-bold py-2 rounded-lg text-xs">
        🔄 補正リセット（OS時計と完全一致にする）
      </button>
    </div>
  `);
}

function adjustClockOffset(delta) {
  state.clockOffsetSec = (state.clockOffsetSec || 0) + delta;
  saveState();
  openClockSyncModal();
}
function resetClockOffset() {
  state.clockOffsetSec = 0;
  saveState();
  openClockSyncModal();
  showToast('OSのリアル時刻と完全に同期しました！', 'success');
}

// お供の変更
function openCompanionSelectModal() {
  openModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between border-b border-slate-600 pb-2">
        <h3 class="font-bold text-amber-300 text-sm">🐾 お供キャラクター変更</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <div class="space-y-2">
        ${Object.values(COMPANIONS).map(c => `
          <div onclick="changeCompanion('${c.id}')" class="cursor-pointer p-2.5 rounded-lg border ${state.companionId === c.id ? 'bg-amber-950/70 border-amber-400' : 'bg-slate-900 border-slate-700'} flex items-center gap-2.5">
            ${PixelArt.companion(c.id, 40)}
            <div>
              <div class="text-xs font-bold text-amber-200">${c.name}</div>
              <div class="text-[11px] text-slate-300">${c.role}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `);
}
function changeCompanion(id) {
  state.companionId = id;
  saveState();
  closeModal();
  renderApp();
  showToast(`お供を「${COMPANIONS[id].name}」に変更しました！`, 'success');
}

// 保存済みデータがある場合は初期値より優先されるため、明示操作で進行度だけを戻す。
function openLevelResetModal() {
  const defaults = getDefaultState();
  openModal(`
    <div class="space-y-3">
      <h3 class="font-bold text-amber-300 text-sm">レベル・経験値のリセット</h3>
      <p class="text-xs text-slate-300 leading-relaxed">
        現在のレベル ${state.level}・経験値 ${state.exp} を、
        レベル ${defaults.level}・経験値 ${defaults.exp} に戻します。
        ルーティン設定・履歴・冒険時間は保持されます。
      </p>
      <div class="grid grid-cols-2 gap-2">
        <button onclick="closeModal()" class="btn-retro bg-slate-700 text-slate-200 py-2.5 rounded-xl text-xs font-bold">
          キャンセル
        </button>
        <button onclick="resetLevelProgress()" class="btn-retro bg-amber-400 text-slate-950 py-2.5 rounded-xl text-xs font-bold">
          レベル${defaults.level}に戻す
        </button>
      </div>
    </div>
  `);
}

function resetLevelProgress() {
  const defaults = getDefaultState();
  state.level = defaults.level;
  state.exp = defaults.exp;
  state.nextLevelExp = defaults.nextLevelExp;
  saveState();
  closeModal();
  renderApp();
  showToast(`レベル${state.level}・経験値${state.exp}に戻しました`, 'success');
}

function resetHistoryData() {
  state.history = [];
  saveState();
  renderApp();
  showToast('履歴データをクリアしました');
}


// リアルタイム時計
function renderApp() {
  ensureCurrentDay();
  expireGameAccess();
  const viewport = document.getElementById('main-viewport');
  if (currentScreen === 'onboarding') {
    viewport.innerHTML = renderOnboarding();
  } else if (currentScreen === 'home') {
    viewport.innerHTML = renderHome();
  } else if (currentScreen === 'battle') {
    viewport.innerHTML = renderBattle();
  } else if (currentScreen === 'commute') {
    viewport.innerHTML = renderCommute();
  } else if (currentScreen === 'reward') {
    viewport.innerHTML = renderReward();
  } else if (currentScreen === 'stats') {
    viewport.innerHTML = renderStats();
  } else if (currentScreen === 'game') {
    viewport.innerHTML = renderDungeon();
  }

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const isMatch = btn.getAttribute('data-nav') === currentScreen;
    btn.classList.toggle('text-amber-300', isMatch);
    btn.classList.toggle('font-bold', isMatch);
    btn.classList.toggle('text-slate-400', !isMatch);
  });

  document.getElementById('sound-icon').textContent = state.soundEnabled ? '🔊' : '🔇';
}

// タイマー更新ループ
let lastDisplayedSecond = -1;
function startRealtimeEngine() {
  setInterval(() => {
    const now = getSyncedNow();
    const sec = now.getSeconds();
    const dayChanged = ensureCurrentDay();
    const expired = expireGameAccess();
    const resolved = resolveDungeonPair();

    // 秒が変わった瞬間だけDOMを更新
    if (sec !== lastDisplayedSecond) {
      lastDisplayedSecond = sec;
      const topClock = document.getElementById('top-clock');
      if (topClock) topClock.textContent = formatTimeHMS(now);
      const offsetInd = document.getElementById('offset-indicator');
      if (offsetInd) {
        offsetInd.classList.toggle('hidden', state.clockOffsetSec === 0);
        offsetInd.textContent = state.clockOffsetSec ? `補正${state.clockOffsetSec > 0 ? '+' : ''}${state.clockOffsetSec}s` : '';
      }
      const battleBigClock = document.getElementById('battle-big-clock');
      if (battleBigClock) battleBigClock.textContent = formatJapaneseAmPm(now);

      // 移動中クエストのカウントダウン処理
      const commuteChanged = syncCommuteTimer();
      if (commuteChanged && currentScreen === 'commute') renderApp();
      document.querySelectorAll('[data-game-clock]').forEach(el => { el.textContent = formatGameTime(); });
    }
    if (dayChanged || expired || (resolved && currentScreen === 'game')) renderApp();
  }, 100);
}

// 初期化実行
window.onload = function () {
  ensureCurrentDay();
  syncCommuteTimer();
  saveState();
  renderApp();
  startRealtimeEngine();
};

function makeId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 11)}`;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function clampMinutes(value, fallback = 5, max = 720) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? Math.min(max, Math.max(1, Math.round(number))) : fallback;
}

function getDayKey() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function freshBattleSession() {
  return { wokeUpAt: null, snoozeLossMin: 0, shortenedPlanActive: false, departedAt: null };
}

function normalizeState(input) {
  const defaults = getDefaultState();
  const data = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const result = { ...defaults, ...data };
  result.rewardLedger = data.rewardLedger && typeof data.rewardLedger === 'object' && !Array.isArray(data.rewardLedger) ? { ...data.rewardLedger } : {};
  result.presets = (Array.isArray(data.presets) && data.presets.length ? data.presets : defaults.presets).map(p => {
    const preset = { ...p };
    preset.id = String(p.id || makeId('preset'));
    preset.tasks = (Array.isArray(p.tasks) && p.tasks.length ? p.tasks : defaults.presets[0].tasks).map(t => ({
      ...t, id: String(t.id || makeId('task')), name: String(t.name || '準備'),
      minutes: clampMinutes(t.minutes), priority: [1, 2, 3].includes(Number(t.priority)) ? Number(t.priority) : 1,
      done: Boolean(t.done), sacrificed: Boolean(t.sacrificed), completedAt: t.done ? (t.completedAt || Date.now()) : null
    }));
    preset.session = { ...freshBattleSession(), ...(p.session || (p.id === result.activePresetId ? data.battleSession : null)) };
    if (!data.dataVersion) {
      preset.tasks.filter(t => t.done).forEach(t => { result.rewardLedger[`routine:${result.taskDay}:${preset.id}:${t.id}`] = { seconds: 0, exp: 0 }; });
      if (preset.session.wokeUpAt) result.rewardLedger[`wake:${result.taskDay}:${preset.id}`] = { seconds: 0, exp: 0 };
    }
    return preset;
  });
  const active = result.presets.find(p => p.id === result.activePresetId) || result.presets[0];
  result.activePresetId = active.id;
  result.battleSession = active.session;
  result.miniQuests = (Array.isArray(data.miniQuests) ? data.miniQuests : defaults.miniQuests).map(q => ({
    ...q, id: String(q.id || makeId('mq')), title: String(q.title || 'ミニ課題'),
    minutes: clampMinutes(q.minutes, 10, 120),
    exp: Math.max(0, Number(q.exp) || clampMinutes(q.minutes, 10, 120) * 3), completedAt: q.completedAt || null
  }));
  result.commuteSession = { ...defaults.commuteSession, ...data.commuteSession };
  if (!result.miniQuests.some(q => q.id === result.commuteSession.activeQuestId && !q.completedAt)) {
    result.commuteSession.activeQuestId = null;
    result.commuteSession.running = false;
  }
  result.history = Array.isArray(data.history) ? data.history : defaults.history;
  result.gameAccess = { ...defaults.gameAccess, ...data.gameAccess };
  result.gameAccess.bankMs = Math.max(0, Number(result.gameAccess.bankMs) || 0);
  result.gameAccess.endsAt = Number(result.gameAccess.endsAt) > 0 ? Number(result.gameAccess.endsAt) : null;
  if (result.gameAccess.endsAt) result.gameAccess.bankMs = 0;
  result.dungeon = { ...defaults.dungeon, ...data.dungeon };
  const board = result.dungeon.board;
  const validBoard = Array.isArray(board) && board.length === 16 && Array.from({ length: 8 }, (_, i) => board.filter(n => n === i).length).every(n => n === 2);
  result.dungeon.floor = Math.max(1, Math.floor(Number(result.dungeon.floor) || 1));
  result.dungeon.bestFloor = Math.max(result.dungeon.floor, Math.floor(Number(result.dungeon.bestFloor) || 1));
  if (!validBoard) result.dungeon = { ...defaults.dungeon, floor: result.dungeon.floor, bestFloor: result.dungeon.bestFloor };
  else {
    result.dungeon.matched = Array.isArray(result.dungeon.matched) ? [...new Set(result.dungeon.matched.filter(n => Number.isInteger(n) && n >= 0 && n < 16))] : [];
    result.dungeon.revealed = Array.isArray(result.dungeon.revealed) ? [...new Set(result.dungeon.revealed.filter(n => Number.isInteger(n) && n >= 0 && n < 16 && !result.dungeon.matched.includes(n)))].slice(0, 2) : [];
    result.dungeon.heroHp = Math.max(0, Math.min(100, Number(result.dungeon.heroHp) || 0));
    result.dungeon.monsterHp = Math.max(0, Math.min(120, Number(result.dungeon.monsterHp) || 0));
  }
  result.dataVersion = 2;
  return result;
}

function ensureCurrentDay() {
  const today = getDayKey();
  if (state.taskDay === today) return false;
  state.taskDay = today;
  state.presets.forEach(p => {
    p.tasks.forEach(t => { t.done = false; t.sacrificed = false; t.completedAt = null; });
    p.session = freshBattleSession();
  });
  state.battleSession = getActivePreset().session;
  saveState();
  return true;
}

function taskGameSeconds(minutes) {
  return Math.min(600, clampMinutes(minutes) * 12);
}

function getRemainingGameMs() {
  return state.gameAccess.endsAt ? Math.max(0, state.gameAccess.endsAt - Date.now()) : state.gameAccess.bankMs;
}

function formatGameTime(milliseconds = getRemainingGameMs()) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function grantTaskReward(key, seconds, exp) {
  if (Object.prototype.hasOwnProperty.call(state.rewardLedger, key)) return { seconds: 0, exp: 0 };
  expireGameAccess();
  state.rewardLedger[key] = { seconds, exp, earnedAt: Date.now() };
  if (state.gameAccess.endsAt) state.gameAccess.endsAt += seconds * 1000;
  else state.gameAccess.bankMs += seconds * 1000;
  gainExp(exp);
  return { seconds, exp };
}

function renderRoutineCompleted(preset) {
  const finished = preset.tasks.filter(t => t.done || t.sacrificed);
  if (!finished.length) return '';
  return `<details class="task-archive task-archive-light" open>
    <summary>完了済み・省略したタスク ${finished.length}件</summary>
    <div class="task-archive-list">${finished.map(t => `<div class="task-archive-row">
      <span class="task-archive-name">${t.done ? '✓ 完了' : '− 省略'}　${escapeHtml(t.name)}</span>
      <button type="button" onclick="restoreRoutineTask('${t.id}')">未完了に戻す</button>
    </div>`).join('')}</div>
  </details>`;
}

function restoreRoutineTask(taskId) {
  ensureCurrentDay();
  const task = getActivePreset().tasks.find(t => t.id === taskId);
  if (!task) return;
  task.done = false;
  task.sacrificed = false;
  task.completedAt = null;
  saveState();
  renderApp();
}

function renderCompletedMiniQuests() {
  const completed = state.miniQuests.filter(q => q.completedAt).sort((a, b) => b.completedAt - a.completedAt);
  if (!completed.length) return '';
  return `<details class="task-archive" open>
    <summary>完了済みの課題 ${completed.length}件</summary>
    <div class="task-archive-list">${completed.map(q => {
      const date = new Date(q.completedAt);
      return `<div class="task-archive-row">
        <span class="task-archive-name">✓ ${escapeHtml(q.title)}<small>${date.getMonth() + 1}/${date.getDate()} ${formatTimeHM(date)} 完了</small></span>
        <button type="button" onclick="repeatMiniQuest('${q.id}')">もう一度追加</button>
      </div>`;
    }).join('')}</div>
  </details>`;
}

function repeatMiniQuest(id) {
  const source = state.miniQuests.find(q => q.id === id && q.completedAt);
  if (!source) return;
  state.miniQuests.push({ ...source, id: makeId('mq'), completedAt: null });
  saveState();
  renderApp();
  showToast('新しい未完了の課題として追加しました。');
}

function renderPresetEditor() {
  if (!presetEditor) return;
  openModal(`<div class="space-y-3">
    <div class="flex items-center justify-between border-b border-slate-600 pb-2">
      <h3 class="font-bold text-amber-300 text-sm">⚙️ ルーティン編集・新規追加</h3>
      <button type="button" onclick="closeModal()" class="text-slate-400 text-sm" aria-label="閉じる">✕</button>
    </div>
    <div>
      <label for="edit-preset-name" class="block text-xs text-slate-300">ルーティン名</label>
      <input id="edit-preset-name" value="${escapeHtml(presetEditor.name)}" class="w-full bg-slate-950 border border-slate-600 rounded px-2 py-1.5 text-xs text-white">
    </div>
    <div class="grid grid-cols-3 gap-2">
      <label class="text-xs text-slate-300">起床目標<input type="time" id="edit-preset-wake" value="${escapeHtml(presetEditor.wakeTarget)}" class="w-full bg-slate-950 border border-slate-600 rounded px-1 py-1 text-amber-300"></label>
      <label class="text-xs text-slate-300">到着目標<input type="time" id="edit-preset-arrive" value="${escapeHtml(presetEditor.arriveTarget)}" class="w-full bg-slate-950 border border-slate-600 rounded px-1 py-1 text-sky-300"></label>
      <label class="text-xs text-slate-300">移動(分)<input type="number" min="1" max="240" id="edit-preset-commute" value="${presetEditor.commuteMinutes}" class="w-full bg-slate-950 border border-slate-600 rounded px-1 py-1 text-emerald-300"></label>
    </div>
    <div class="flex items-center justify-between">
      <span class="text-xs text-amber-200">準備タスク ${presetEditor.tasks.length}件・個数の上限なし</span>
      <button type="button" onclick="addPresetTask()" class="bg-sky-600 px-2 py-1 rounded text-xs">＋ 追加</button>
    </div>
    <div class="routine-editor-list">${presetEditor.tasks.map((task, i) => `<div class="routine-editor-row">
      <input data-task-name="${i}" value="${escapeHtml(task.name)}" aria-label="タスク${i + 1}の名前" placeholder="タスク名">
      <input type="number" min="1" max="720" data-task-min="${i}" value="${task.minutes}" aria-label="タスク${i + 1}の所要分数" title="所要時間（分）">
      <select data-task-priority="${i}" aria-label="タスク${i + 1}の優先度">${[[1, '必須'], [2, '普通'], [3, '省略可']].map(([value, text]) => `<option value="${value}" ${Number(task.priority) === value ? 'selected' : ''}>${text}</option>`).join('')}</select>
      <button type="button" onclick="removePresetTask(${i})" aria-label="タスク${i + 1}を削除" ${presetEditor.tasks.length <= 1 ? 'disabled' : ''}>✕</button>
    </div>`).join('')}</div>
    <div class="grid grid-cols-2 gap-2 pt-2">
      <button type="button" onclick="createNewPreset()" class="btn-retro bg-sky-600 text-white py-2 rounded-lg text-xs font-bold">＋ ルーティン作成</button>
      <button type="button" onclick="saveEditedPreset()" class="btn-retro bg-emerald-500 text-slate-950 py-2 rounded-lg text-xs font-bold">保存して閉じる</button>
    </div>
  </div>`);
}

function capturePresetEditor() {
  if (!presetEditor) return false;
  const name = document.getElementById('edit-preset-name');
  if (!name) return false;
  presetEditor.name = name.value.trim() || '新しいルーティン';
  presetEditor.wakeTarget = document.getElementById('edit-preset-wake').value || presetEditor.wakeTarget;
  presetEditor.arriveTarget = document.getElementById('edit-preset-arrive').value || presetEditor.arriveTarget;
  presetEditor.commuteMinutes = clampMinutes(document.getElementById('edit-preset-commute').value, 30, 240);
  presetEditor.tasks.forEach((task, i) => {
    const nameEl = document.querySelector(`[data-task-name="${i}"]`);
    const minEl = document.querySelector(`[data-task-min="${i}"]`);
    const priorityEl = document.querySelector(`[data-task-priority="${i}"]`);
    if (nameEl) task.name = nameEl.value.trim() || '準備';
    if (minEl) task.minutes = clampMinutes(minEl.value);
    if (priorityEl) task.priority = Number(priorityEl.value);
  });
  return true;
}

function addPresetTask() {
  if (!capturePresetEditor()) return;
  presetEditor.tasks.push({ id: makeId('task'), name: '新しい準備', minutes: 5, icon: 'bag', priority: 1, done: false, sacrificed: false });
  renderPresetEditor();
}

function removePresetTask(index) {
  if (!capturePresetEditor() || presetEditor.tasks.length <= 1 || !Number.isInteger(index) || index < 0 || index >= presetEditor.tasks.length) return;
  presetEditor.tasks.splice(index, 1);
  renderPresetEditor();
}

function syncCommuteTimer() {
  const session = state.commuteSession;
  if (!session.running || !session.activeQuestId) return false;
  const now = Date.now();
  const elapsed = Math.max(0, Math.floor((now - (session.lastTickMs || now)) / 1000));
  if (!elapsed) return false;
  session.lastTickMs = (session.lastTickMs || now) + elapsed * 1000;
  session.remainingSec = Math.max(0, session.remainingSec - elapsed);
  if (session.remainingSec === 0) {
    session.running = false;
    showToast('課題の設定時間になりました。終わったら「課題完了」を押してください。', 'success');
  }
  saveState();
  return true;
}

function expireGameAccess() {
  if (!state.gameAccess.endsAt || state.gameAccess.endsAt > Date.now()) return false;
  state.gameAccess = { bankMs: 0, endsAt: null, owner: null };
  saveState();
  return true;
}

function isDungeonPlaying() {
  return currentScreen === 'game' && state.gameAccess.owner === PAGE_INSTANCE_ID && state.gameAccess.endsAt > Date.now();
}

function buildDungeonBoard() {
  const board = Array.from({ length: 16 }, (_, i) => i % 8);
  for (let i = board.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [board[i], board[j]] = [board[j], board[i]];
  }
  state.dungeon = {
    ...state.dungeon, heroHp: 100, monsterHp: 120, board,
    revealed: [], matched: [], resolveAt: null, outcome: null,
    message: '同じ紋章を2枚そろえて攻撃しよう。'
  };
}

function beginDungeon() {
  syncCommuteTimer();
  expireGameAccess();
  if (state.commuteSession.running) {
    showToast('実行中の課題を完了するか、一時停止してから冒険を始めてください。');
    return;
  }
  const remaining = getRemainingGameMs();
  if (remaining <= 0) {
    renderApp();
    showToast('タスクをクリアすると冒険できる時間が増えます。');
    return;
  }
  if (!state.dungeon.board.length) buildDungeonBoard();
  if (!state.gameAccess.endsAt) state.gameAccess.endsAt = Date.now() + remaining;
  state.gameAccess.bankMs = 0;
  state.gameAccess.owner = PAGE_INSTANCE_ID;
  currentScreen = 'game';
  resolveDungeonPair();
  saveState();
  renderApp();
}

function pauseDungeon(render = true) {
  if (state.gameAccess.owner === PAGE_INSTANCE_ID && state.gameAccess.endsAt) {
    state.gameAccess.bankMs = getRemainingGameMs();
    state.gameAccess.endsAt = null;
    state.gameAccess.owner = null;
    saveState();
  }
  if (render) renderApp();
}

function pickDungeonCard(index) {
  if (expireGameAccess()) { renderApp(); return; }
  if (!isDungeonPlaying()) return;
  resolveDungeonPair();
  const dungeon = state.dungeon;
  if (dungeon.outcome || dungeon.revealed.length >= 2 || !Number.isInteger(index) || index < 0 || index >= 16 || dungeon.revealed.includes(index) || dungeon.matched.includes(index)) return;
  dungeon.revealed.push(index);
  RetroAudio.click();
  if (dungeon.revealed.length === 2) {
    const [a, b] = dungeon.revealed;
    if (dungeon.board[a] === dungeon.board[b]) {
      dungeon.matched.push(a, b);
      dungeon.revealed = [];
      dungeon.monsterHp = Math.max(0, dungeon.monsterHp - 15);
      dungeon.message = '紋章がそろった！敵に15ダメージ。';
      RetroAudio.completeTask();
      if (dungeon.monsterHp === 0) {
        dungeon.outcome = 'won';
        dungeon.bestFloor = Math.max(dungeon.bestFloor, dungeon.floor);
        dungeon.message = '討伐成功！次の階へ進めます。';
        RetroAudio.fanfare();
      }
    } else {
      dungeon.resolveAt = Date.now() + 700;
      dungeon.message = '紋章が違う……敵が反撃！';
    }
  }
  saveState();
  renderApp();
}

function resolveDungeonPair() {
  const dungeon = state.dungeon;
  if (!isDungeonPlaying() || !dungeon.resolveAt || dungeon.resolveAt > Date.now()) return false;
  dungeon.revealed = [];
  dungeon.resolveAt = null;
  dungeon.heroHp = Math.max(0, dungeon.heroHp - 15);
  dungeon.message = dungeon.heroHp ? '15ダメージ。紋章の場所を覚えて反撃しよう。' : 'HPがなくなりました。同じ階で再挑戦できます。';
  if (!dungeon.heroHp) dungeon.outcome = 'lost';
  RetroAudio.damage();
  saveState();
  return true;
}

function nextDungeonRound() {
  if (expireGameAccess()) { renderApp(); return; }
  if (!isDungeonPlaying() || !state.dungeon.outcome) return;
  if (state.dungeon.outcome === 'won') state.dungeon.floor += 1;
  state.dungeon.bestFloor = Math.max(state.dungeon.bestFloor, state.dungeon.floor);
  buildDungeonBoard();
  saveState();
  renderApp();
}

function renderDungeon() {
  document.getElementById('bottom-nav').classList.remove('hidden');
  const dungeon = state.dungeon;
  const playing = isDungeonPlaying();
  const remaining = getRemainingGameMs();
  const elsewhere = state.gameAccess.endsAt && state.gameAccess.owner !== PAGE_INSTANCE_ID;
  const runes = ['火', '水', '風', '土', '光', '闇', '剣', '盾'];
  return `<div class="dungeon-screen">
    <div class="dungeon-heading"><div><span class="font-pixel-en">RUNE DUNGEON</span><h2>紋章のダンジョン</h2></div><div class="dungeon-time"><small>冒険できる時間</small><strong data-game-clock>${formatGameTime()}</strong></div></div>
    <p class="dungeon-rule">同じ紋章を2枚そろえて敵を攻撃。間違えるとHPが減ります。</p>
    <div class="dungeon-floor">第 ${dungeon.floor} 階　<span>最高到達 ${dungeon.bestFloor} 階</span></div>
    <div class="dungeon-combatants">
      <div>${PixelArt.hero(dungeon.heroHp ? 'normal' : 'despair', 56)}<span>勇者　${dungeon.heroHp}/100 HP</span><progress max="100" value="${dungeon.heroHp}"></progress></div>
      <div>${PixelArt.monster(dungeon.floor % 3 === 0 ? 'critical' : 'sleep', 56)}<span>守護獣　${dungeon.monsterHp}/120 HP</span><progress class="enemy" max="120" value="${dungeon.monsterHp}"></progress></div>
    </div>
    <div class="dungeon-board-wrap">
      <div class="dungeon-board" aria-label="16枚の紋章カード">${Array.from({ length: 16 }, (_, i) => {
        const matched = dungeon.matched.includes(i);
        const revealed = playing && dungeon.revealed.includes(i);
        return `<button type="button" class="rune-card ${matched ? 'is-matched' : revealed ? 'is-revealed' : ''}" onclick="pickDungeonCard(${i})" aria-label="カード${i + 1}${matched ? ' 完了' : revealed ? ` ${runes[dungeon.board[i]]}` : ''}" ${!playing || matched || dungeon.outcome ? 'disabled' : ''}>${matched ? '✓' : revealed ? runes[dungeon.board[i]] : '◇'}</button>`;
      }).join('')}</div>
      ${!playing ? `<div class="dungeon-cover"><strong>${remaining <= 0 ? '冒険時間がありません' : elsewhere ? '別の画面で冒険中' : '冒険は一時停止中'}</strong><span>${remaining <= 0 ? 'タスクをクリアして、続きを遊ぼう。' : '残り時間と戦いの状態は保存されます。'}</span></div>` : ''}
    </div>
    <div class="dungeon-message" role="status">${escapeHtml(dungeon.message)}</div>
    ${playing && dungeon.outcome ? `<button type="button" onclick="nextDungeonRound()" class="dungeon-primary">${dungeon.outcome === 'won' ? '次の階へ進む' : 'この階で再挑戦する'}</button>` : ''}
    ${remaining > 0 ? `<button type="button" onclick="${playing ? 'pauseDungeon()' : 'beginDungeon()'}" class="dungeon-primary">${playing ? '一時停止する' : elsewhere ? 'この画面で続きを遊ぶ' : '冒険を始める'}</button>` : ''}
    <div class="dungeon-actions"><button type="button" onclick="switchScreen('battle')">準備タスクへ</button><button type="button" onclick="switchScreen('commute')">移動中の課題へ</button></div>
    <p class="dungeon-rule">タスク5分につき冒険1分（1件最大10分）。時間切れになると操作できなくなります。中断すると残り時間を保持し、ほかのタブに移った間も冒険中の時間は進みます。</p>
  </div>`;
}

window.addEventListener('storage', event => {
  if (event.key !== STORAGE_KEY) return;
  try {
    state = normalizeState(event.newValue ? JSON.parse(event.newValue) : getDefaultState());
    ensureCurrentDay();
    renderApp();
  } catch (e) {}
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  ensureCurrentDay();
  syncCommuteTimer();
  expireGameAccess();
  resolveDungeonPair();
  renderApp();
});
