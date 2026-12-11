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
          <!-- ズボン＆足（ジャンプ） -->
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
    desc: '甘い自己申告を許さない熱血騎士。自分でできない人向け',
    quotes: {
      morningOk: 'よし、定刻通りの出陣だ！この調子で準備を片付けるぞ！',
      sabaYomi: (avg) => `貴様の「あと5分」は過去統計で平均${avg}分だ！甘えを捨てて今すぐ動け！`,
      panic: '時間が押している！優先度の低いタスクを切り捨てて出発を死守しろ！',
      commuteStart: '移動時間も戦場だ！スキマ時間でミニ課題を討伐せよ！',
      success: '見事な勝利だ！朝の遅れを努力で帳消しにし、自由時間を勝ち取ったな！'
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
      success: 'やったぁ〜！大成功だよっ！頑張った分だけ夜の自由時間が増えたね！'
    }
  },
  robo: {
    id: 'robo',
    name: '毒舌データロボ「サバヨミくん」',
    role: '冷徹・統計分析AI',
    desc: '過去のサバ読み誤差を小数点第1位まで計算して突きつける分析ロボ。真面目向け',
    quotes: {
      morningOk: '誤差0分。生体反応正常。極めて稀な優等生パターンを検出しました。',
      sabaYomi: (avg) => `警告：あなたの自己申告「あと5分」の実測平均は${avg}分（乖離率+${Math.round((avg/5 - 1)*100)}%）です。`,
      panic: '遅刻確率87.4%に上昇。朝食および整髪プロセスの強制パージを推奨します。',
      commuteStart: '移動フェーズ移行。余剰時間を自由時間資産へ変換する最適解を提示します。',
      success: 'タスク完遂を確認。自由時間残高が加算されました。効率的なリソース運用です。'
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
    freeTimeBank: 65, // 自由時間貯金（分）

    // 複数ルーティンの作成(朝用やバイト前用など)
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
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return { ...getDefaultState(), ...parsed };
  } catch (e) {
    return getDefaultState();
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
                <label class="text-xs font-bold text-amber-200">朝の準備クエスト（4つ推奨）</label>
                <button onclick="addOnboardingTask()" class="text-[11px] bg-sky-600 px-2 py-0.5 rounded text-white">+ 追加</button>
              </div>
              <div class="space-y-2 max-h-48 overflow-y-auto pr-1">
                ${tempOnboarding.tasks.map((t, idx) => `
                  <div class="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-700">
                    <input type="text" value="${t.name}" placeholder="タスク名"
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
          <p class="text-xs text-slate-300 mt-1">スキマ時間に消化すると「帰宅後の自由時間」に変わる課題を登録！</p>
        </div>

        <div class="bg-slate-800 p-3 rounded-xl border border-slate-700 mt-3 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-300">ミニ課題リスト</span>
            <button onclick="addOnboardingQuest()" class="text-[11px] bg-emerald-600 px-2 py-0.5 rounded text-white">+ 課題追加</button>
          </div>
          <div class="space-y-2 max-h-56 overflow-y-auto">
            ${tempOnboarding.miniQuests.map((q, idx) => `
              <div class="flex items-center gap-1.5 bg-slate-900 p-2 rounded border border-slate-700">
                <input type="text" value="${q.title}" placeholder="例：英単語20個"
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
            <div class="text-[10px] text-amber-200">🎁 自由時間貯金</div>
            <div class="text-lg font-bold text-amber-300 leading-tight">${state.freeTimeBank}<span class="text-xs ml-0.5">分</span></div>
            <div class="text-[9px] text-amber-400 underline">タップでご褒美消費</div>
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
            ${state.presets.map(p => `<option value="${p.id}" ${p.id === state.activePresetId ? 'selected' : ''}>${p.name}（起床${p.wakeTarget}→着${p.arriveTarget}）</option>`).join('')}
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
              <div class="text-[11px] text-yellow-50">スキマ時間ミニ課題消化 ＆ 自由時間貯金GET</div>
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
          <span class="text-xs bg-red-950/60 px-2 py-0.5 rounded font-bold">${m.preset.name}</span>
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
              <h3 class="text-sm font-bold text-slate-900 tracking-wide">朝前ルーティンクエスト</h3>
              <span class="text-[11px] font-bold ${m.bufferMin < 0 ? 'text-red-600' : 'text-emerald-700'}">
                ${m.bufferMin < 0 ? `⚠️ ${Math.abs(m.bufferMin)}分オーバー中！` : `余裕 +${m.bufferMin}分`}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              ${m.preset.tasks.map((task, idx) => {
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
                          ${task.name}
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
          貯金: ${state.freeTimeBank}分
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
          <h3 class="text-lg font-bold text-white">${activeQuest.title}</h3>
          <div class="text-xs text-amber-200">クリア報酬：自由時間貯金 +${activeQuest.minutes}分 ＆ EXP +${activeQuest.exp}</div>

          <!-- カウントダウン -->
          <div class="bg-slate-950 border-2 border-sky-400 rounded-xl py-3 px-4">
            <div class="font-pixel-en text-3xl text-amber-300 tracking-widest">${timerStr}</div>
            <div class="w-full h-3 bg-slate-800 rounded-full overflow-hidden mt-2 border border-slate-600">
              <div class="h-full bg-gradient-to-r from-sky-400 to-amber-400 transition-all duration-300" style="width: ${progressPct}%"></div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            <button onclick="toggleCommuteTimer()" class="btn-retro ${state.commuteSession.running ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-slate-950'} py-2.5 rounded-xl font-bold text-xs">
              ${state.commuteSession.running ? '⏸ 一時停止' : '▶ 再開'}
            </button>
            <button onclick="completeCommuteQuest()" class="btn-retro bg-emerald-400 hover:bg-emerald-300 text-slate-950 py-2.5 rounded-xl font-bold text-xs">
              🎉 課題完了！(即クリア)
            </button>
          </div>
          <button onclick="cancelCommuteQuest()" class="text-[11px] text-slate-400 underline">キャンセルして一覧へ戻る</button>
        </div>
      ` : `
        <!-- ミニ課題リスト -->
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-bold text-amber-200">📜 挑戦するミニ課題を選択</h3>
            <button onclick="openAddMiniQuestModal()" class="text-[11px] bg-sky-600 hover:bg-sky-500 px-2.5 py-1 rounded text-white font-bold">+ 課題追加</button>
          </div>

          <div class="space-y-2">
            ${state.miniQuests.map(q => {
              const fits = q.minutes <= availableMin;
              return `
                <div class="bg-slate-800 border-2 ${fits ? 'border-amber-400/80' : 'border-slate-700 opacity-75'} rounded-xl p-3 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="bg-slate-950 p-1.5 rounded-lg border border-slate-600 shrink-0">
                      ${PixelArt.taskIcon('book', 30)}
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <span class="font-bold text-sm text-white truncate">${q.title}</span>
                        ${fits ? '<span class="text-[9px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.2 rounded shrink-0">ピッタリ!</span>' : ''}
                      </div>
                      <div class="text-[11px] text-emerald-300 mt-0.5">
                        所要 ${q.minutes}分 → 🎁自由時間 +${q.minutes}分 / EXP +${q.exp}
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
              ${r.title}
            </div>
            <ul class="space-y-1 text-xs font-bold text-slate-800">
              ${r.completedItems.map(item => `
                <li class="flex items-center gap-1.5">
                  <span class="inline-flex items-center justify-center w-4 h-4 bg-emerald-500 text-white rounded text-[10px]">✓</span>
                  <span>${item}</span>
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
            <div class="text-lg font-bold text-slate-900 drop-shadow-sm">夕方の自由時間 獲得！</div>
            <div class="text-xs text-sky-900 font-bold">お供「${comp.quotes.success}」</div>
          </div>
        </div>

        <div class="relative z-10 space-y-2.5">
          <div class="bg-slate-900 border-4 border-amber-400 rounded-xl p-3 text-center text-white shadow-lg">
            <div class="text-base font-bold text-amber-300">今日の冒険 成功！</div>
            <div class="text-sm font-bold text-white mt-1">
              獲得した自由時間：<span class="text-xl text-yellow-300">${r.gainedMinutes}分</span>
            </div>
            <div class="text-[11px] text-emerald-300 mt-0.5">
              経験値 +${r.gainedExp} EXP（累計自由時間貯金：${state.freeTimeBank}分）
            </div>
          </div>

          <button onclick="switchScreen('home')" class="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl btn-retro text-sm">
            🏰 ホームへ戻る（貯金を確認）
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
                <div class="text-[10px] text-slate-400 mt-1">${item.date}</div>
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
                <span class="text-slate-400 mr-1.5">${h.date}</span>
                <span class="text-white">${h.note}</span>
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
      minutes: t.minutes || 5,
      icon: t.icon || 'bag',
      priority: t.priority || 1,
      done: false,
      sacrificed: false
    }))
  };
  state.miniQuests = tempOnboarding.miniQuests.map((q, i) => ({
    id: 'mq_' + Date.now() + '_' + i,
    title: q.title || 'ミニ課題',
    minutes: q.minutes || 10,
    exp: (q.minutes || 10) * 3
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
  RetroAudio.click();
  state.activePresetId = presetId;
  state.battleSession = { wokeUpAt: null, snoozeLossMin: 0, shortenedPlanActive: false };
  saveState();
  renderApp();
  showToast('ルーティン装備を切り替えました！');
}

function openPresetManagerModal() {
  const preset = getActivePreset();
  openModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between border-b border-slate-600 pb-2">
        <h3 class="font-bold text-amber-300 text-sm">⚙️ ルーティン編集・新規追加</h3>
        <button onclick="closeModal()" class="text-slate-400 text-sm">✕</button>
      </div>

      <div>
        <label class="block text-[11px] text-slate-300">ルーティン名（例：バイト前用）</label>
        <input type="text" id="edit-preset-name" value="${preset.name}" class="w-full bg-slate-950 border border-slate-600 rounded px-2 py-1.5 text-xs text-white mt-0.5">
      </div>

      <div class="grid grid-cols-3 gap-2">
        <div>
          <label class="block text-[10px] text-slate-300">起床目標</label>
          <input type="time" id="edit-preset-wake" value="${preset.wakeTarget}" class="w-full bg-slate-950 border border-slate-600 rounded px-1.5 py-1 text-xs text-amber-300">
        </div>
        <div>
          <label class="block text-[10px] text-slate-300">到着目標</label>
          <input type="time" id="edit-preset-arrive" value="${preset.arriveTarget}" class="w-full bg-slate-950 border border-slate-600 rounded px-1.5 py-1 text-xs text-sky-300">
        </div>
        <div>
          <label class="block text-[10px] text-slate-300">移動(分)</label>
          <input type="number" id="edit-preset-commute" value="${preset.commuteMinutes}" class="w-full bg-slate-950 border border-slate-600 rounded px-1.5 py-1 text-xs text-emerald-300">
        </div>
      </div>

      <div>
        <div class="text-[11px] text-amber-200 font-bold mb-1">準備タスク（最大4〜6個）</div>
        <div class="space-y-1.5" id="edit-preset-tasks">
          ${preset.tasks.map((t, i) => `
            <div class="flex items-center gap-1.5">
              <input type="text" data-task-name="${i}" value="${t.name}" class="flex-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white">
              <input type="number" data-task-min="${i}" value="${t.minutes}" class="w-14 bg-slate-950 border border-slate-700 rounded px-1.5 py-1 text-xs text-amber-300 text-right">
              <span class="text-[10px] text-slate-400">分</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 pt-2">
        <button onclick="createNewPreset()" class="btn-retro bg-sky-600 text-white py-2 rounded-lg text-xs font-bold">
          ＋ 新規プリセット作成
        </button>
        <button onclick="saveEditedPreset()" class="btn-retro bg-emerald-500 text-slate-950 py-2 rounded-lg text-xs font-bold">
          💾 保存して閉じる
        </button>
      </div>
    </div>
  `);
}

function saveEditedPreset() {
  const preset = getActivePreset();
  preset.name = document.getElementById('edit-preset-name').value || preset.name;
  preset.wakeTarget = document.getElementById('edit-preset-wake').value || preset.wakeTarget;
  preset.arriveTarget = document.getElementById('edit-preset-arrive').value || preset.arriveTarget;
  preset.commuteMinutes = Number(document.getElementById('edit-preset-commute').value) || 30;

  preset.tasks.forEach((t, i) => {
    const nameEl = document.querySelector(`[data-task-name="${i}"]`);
    const minEl = document.querySelector(`[data-task-min="${i}"]`);
    if (nameEl) t.name = nameEl.value || t.name;
    if (minEl) t.minutes = Number(minEl.value) || 5;
  });

  saveState();
  closeModal();
  renderApp();
  showToast('ルーティン設定を更新しました！', 'success');
}

function createNewPreset() {
  const newId = 'preset_' + Date.now();
  state.presets.push({
    id: newId,
    name: '新しい予定ルーティン',
    wakeTarget: '09:00',
    arriveTarget: '10:30',
    commuteMinutes: 35,
    tasks: [
      { id: 'nt1_' + Date.now(), name: '身支度', minutes: 10, icon: 'face', priority: 1, done: false, sacrificed: false },
      { id: 'nt2_' + Date.now(), name: '食事・休憩', minutes: 15, icon: 'food', priority: 3, done: false, sacrificed: false },
      { id: 'nt3_' + Date.now(), name: '荷物チェック', minutes: 5, icon: 'bag', priority: 1, done: false, sacrificed: false },
      { id: 'nt4_' + Date.now(), name: '家を出る', minutes: 5, icon: 'door', priority: 1, done: false, sacrificed: false }
    ]
  });
  state.activePresetId = newId;
  saveState();
  closeModal();
  renderApp();
  showToast('新しいルーティンセットを追加しました！', 'success');
}

// 朝の操作
function recordWakeUp() {
  const m = calculateBattleMetrics();
  state.battleSession.wokeUpAt = m.now.getTime();
  state.battleSession.snoozeLossMin = m.snoozeLoss;
  saveState();

  if (m.snoozeLoss > 0) {
    RetroAudio.damage();
    const avg = getAverageSabaYomi();
    showToast(`💥 二度寝ロス <b>${m.snoozeLoss}分</b> 確定！あなたの「あと5分」は平均${avg}分です！`, 'danger');
  } else {
    RetroAudio.completeTask();
    gainExp(25);
    showToast('✨ 定刻起床ボーナス！EXP +25 獲得！', 'success');
  }
  renderApp();
}

function toggleBattleTask(taskId) {
  const preset = getActivePreset();
  const task = preset.tasks.find(t => t.id === taskId);
  if (!task || task.sacrificed) return;
  task.done = !task.done;
  if (task.done) {
    RetroAudio.completeTask();
    gainExp(10);
  } else {
    RetroAudio.click();
  }
  saveState();
  renderApp();
}

function sacrificeTask(taskId) {
  const preset = getActivePreset();
  const task = preset.tasks.find(t => t.id === taskId);
  if (!task) return;
  RetroAudio.damage();
  task.sacrificed = true;
  task.done = false;
  saveState();
  renderApp();
  showToast(`💀 代償発動！「${task.name}（${task.minutes}分）」をカットして時間を捻出！`, 'danger');
}

function applyShortenedPlan() {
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
  RetroAudio.click();
  const preset = getActivePreset();
  preset.tasks.forEach(t => { t.done = false; t.sacrificed = false; });
  state.battleSession = { wokeUpAt: null, snoozeLossMin: 0, shortenedPlanActive: false };
  saveState();
  renderApp();
  showToast('朝前バトルの状態をリセットしました');
}

function completeDeparture() {
  const m = calculateBattleMetrics();
  const today = `${m.now.getMonth() + 1}/${m.now.getDate()}`;
  const isOnTime = m.minToArrive >= m.preset.commuteMinutes;

  // 履歴に二度寝ロスを記録
  state.history.push({
    date: today,
    snoozeLoss: m.snoozeLoss,
    studyGain: 0,
    declaredSnooze: m.snoozeLoss > 0 ? 5 : 0,
    note: isOnTime ? '定刻出発成功！' : `ロス${m.snoozeLoss}分から出発`
  });

  if (isOnTime) {
    RetroAudio.fanfare();
    gainExp(40);
    state.freeTimeBank += 10;
    state.rewardData = {
      title: m.preset.name,
      completedItems: ['起床・準備クエスト完了', '定刻通り家を出発', '遅刻モンスター撃退'],
      gainedMinutes: 10,
      gainedExp: 40
    };
    saveState();
    switchScreen('reward');
  } else {
    RetroAudio.completeTask();
    saveState();
    showToast('🚪 出発完了！移動中クエストで朝のロスを取り返そう！', 'info');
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
  if (!q) return;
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
  if (!q) return;

  RetroAudio.fanfare();
  state.freeTimeBank += q.minutes;
  gainExp(q.exp);

  const now = getSyncedNow();
  const today = `${now.getMonth() + 1}/${now.getDate()}`;
  state.history.push({
    date: today,
    snoozeLoss: 0,
    studyGain: q.minutes,
    declaredSnooze: 0,
    note: `移動課題「${q.title}」達成`
  });

  state.rewardData = {
    title: '移動中スキマクエスト',
    completedItems: ['移動時間を活用', `「${q.title}」完了`, '自由時間貯金を獲得'],
    gainedMinutes: q.minutes,
    gainedExp: q.exp
  };

  state.commuteSession.activeQuestId = null;
  state.commuteSession.running = false;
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
        <label class="block text-xs text-slate-300">所要時間（分）＝ 獲得自由時間</label>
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
  const min = Number(document.getElementById('new-mq-min').value) || 10;
  if (!title) return;
  state.miniQuests.push({
    id: 'mq_' + Date.now(),
    title,
    minutes: min,
    exp: min * 3
  });
  saveState();
  closeModal();
  renderApp();
  showToast(`ミニ課題「${title}」を追加しました！`, 'success');
}

// ご褒美ショップ
function openRewardShopModal() {
  const rewards = [
    { name: '🎮 ゲーム・YouTube満喫タイム', cost: 30 },
    { name: '🍰 コンビニスイーツ解禁権', cost: 20 },
    { name: '🛌 休日の昼寝フリーパス', cost: 45 }
  ];
  openModal(`
    <div class="space-y-3">
      <div class="flex items-center justify-between border-b border-slate-600 pb-2">
        <h3 class="font-bold text-amber-300 text-sm">🎁 自由時間ご褒美ショップ</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <div class="bg-amber-950/70 border border-amber-400 rounded-lg p-2.5 text-center">
        <div class="text-xs text-amber-200">現在の自由時間貯金残高</div>
        <div class="text-2xl font-bold text-amber-300">${state.freeTimeBank} 分</div>
      </div>
      <div class="space-y-2">
        ${rewards.map(rw => `
          <div class="bg-slate-900 border border-slate-700 rounded-lg p-2.5 flex items-center justify-between">
            <div>
              <div class="text-xs font-bold text-white">${rw.name}</div>
              <div class="text-[11px] text-amber-300">消費：${rw.cost}分</div>
            </div>
            <button onclick="redeemFreeTime(${rw.cost}, '${rw.name}')"
                    class="btn-retro ${state.freeTimeBank >= rw.cost ? 'bg-amber-400 text-slate-950' : 'bg-slate-700 text-slate-400'} px-3 py-1.5 rounded text-xs font-bold">
              交換する
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `);
}

function redeemFreeTime(cost, name) {
  if (state.freeTimeBank < cost) {
    RetroAudio.damage();
    showToast('自由時間貯金が足りません！移動中の課題で貯めよう！', 'danger');
    return;
  }
  RetroAudio.fanfare();
  state.freeTimeBank -= cost;
  saveState();
  closeModal();
  renderApp();
  showToast(`🎉 「${name}」を発動！堂々と自由時間を楽しもう！`, 'success');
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
        ルーティン設定・履歴・自由時間貯金は保持されます。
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

    // 秒が変わった瞬間だけDOMを更新
    if (sec !== lastDisplayedSecond) {
      lastDisplayedSecond = sec;

      const topClock = document.getElementById('top-clock');
      if (topClock) topClock.textContent = formatTimeHMS(now);

      const offsetInd = document.getElementById('offset-indicator');
      if (offsetInd) {
        if (state.clockOffsetSec !== 0) {
          offsetInd.classList.remove('hidden');
          offsetInd.textContent = `補正${state.clockOffsetSec > 0 ? '+' : ''}${state.clockOffsetSec}s`;
        } else {
          offsetInd.classList.add('hidden');
        }
      }

      const battleBigClock = document.getElementById('battle-big-clock');
      if (battleBigClock) {
        battleBigClock.textContent = formatJapaneseAmPm(now);
      }

      // 移動中クエストのカウントダウン処理
      if (state.commuteSession.running && state.commuteSession.activeQuestId) {
        const nowMs = Date.now();
        const elapsedSec = Math.floor((nowMs - (state.commuteSession.lastTickMs || nowMs)) / 1000);
        if (elapsedSec >= 1) {
          state.commuteSession.lastTickMs = nowMs;
          state.commuteSession.remainingSec = Math.max(0, state.commuteSession.remainingSec - elapsedSec);
          if (state.commuteSession.remainingSec === 0) {
            completeCommuteQuest();
            return;
          }
          if (currentScreen === 'commute') {
            renderApp();
          }
        }
      }
    }
  }, 100);
}

// 初期化実行
window.onload = function () {
  renderApp();
  startRealtimeEngine();
};
