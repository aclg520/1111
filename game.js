/* ===========================
   救回豬豬 - 主流程控制
   負責畫面切換、進度條、星星評分、線索收集
   每一關的遊戲邏輯放在 levels/levelN.js，
   並透過 window.LEVELS[N] 註冊
   =========================== */

(function () {
  // LEVELS 由各 levels/levelN.js 自行 push 進來
  window.LEVELS = window.LEVELS || [];

  const state = {
    currentLevel: 0, // 0-based index
    totalStars: 0,
    cleanup: null, // 目前關卡的清除函式
  };

  const LEVEL_META = [
    {
      id: 1,
      sceneArt: 'scene_home',
      title: '家中客廳',
      shortLabel: '家中',
      speaker: 'xiangwen',
      speakerName: '向雯姐姐',
      intro: '咦？豬豬怎麼不見了！地上留下了好多卡片，翻開看看，找出兩張一樣的圖案，說不定能找到線索！',
      clueIcon: 'clue_footprint',
      clueText: '你找到了一串神秘的「腳印卡」！順著腳印，似乎通向公園的方向……',
    },
    {
      id: 2,
      sceneArt: 'scene_park',
      title: '公園',
      shortLabel: '公園',
      speaker: 'xiangwen',
      speakerName: '向雯姐姐',
      intro: '腳印一直延伸到公園的滑梯這裡！仔細看看燈光亮起的順序，再照著同樣的順序點一次吧！',
      clueIcon: 'clue_scarf',
      clueText: '你在滑梯旁發現了一條「紫色圍巾」，看起來像是魔術師掉的！',
    },
    {
      id: 3,
      sceneArt: 'scene_forest',
      title: '森林',
      shortLabel: '森林',
      speaker: 'xiangwen',
      speakerName: '向雯姐姐',
      intro: '森林裡的路好複雜，豬豬好像就在前面！點一下旁邊的空地，小心避開大樹，走到豬豬身邊吧！',
      clueIcon: 'clue_hat',
      clueText: '你在樹洞裡找到了魔術師的「黑色帽子」！他一定就在附近……',
    },
    {
      id: 4,
      sceneArt: 'scene_outside',
      title: '魔術師基地外',
      shortLabel: '基地外',
      speaker: 'xiangwen',
      speakerName: '向雯姐姐',
      intro: '魔術師在地上灑了好多魔法符號！仔細數一數，找出指定數量的圖案，門就會打開！',
      clueIcon: 'clue_map',
      clueText: '數對了！地上發現一張「祕密地圖」，畫著通往魔術師基地深處的通道！',
    },
    {
      id: 5,
      sceneArt: 'scene_inside',
      title: '魔術師基地內',
      shortLabel: '基地內',
      speaker: 'xiangwen',
      speakerName: '向雯姐姐',
      intro: '最後一關了！魔術師把豬豬的影子藏在這裡，找出每個影子對應的正確圖案，就能讓豬豬現身！',
      clueIcon: 'clue_key',
      clueText: '太棒了！你找到了「金色鑰匙」，打開了豬豬被關住的籠子！',
    },
  ];

  // ---------- 畫面切換 ----------
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  // ---------- 進度條 ----------
  function renderProgress() {
    const track = document.getElementById('progress-track');
    track.innerHTML = '';
    for (let i = 0; i < LEVEL_META.length; i++) {
      const step = document.createElement('div');
      step.className = 'progress-step';
      if (i < state.currentLevel) step.classList.add('done');
      if (i === state.currentLevel) step.classList.add('current');

      const dot = document.createElement('div');
      dot.className = 'progress-dot';
      dot.textContent = i < state.currentLevel ? '✓' : String(i + 1);

      const label = document.createElement('div');
      label.className = 'progress-label';
      label.textContent = LEVEL_META[i].shortLabel;

      step.appendChild(dot);
      step.appendChild(label);
      track.appendChild(step);

      if (i < LEVEL_META.length - 1) {
        const line = document.createElement('div');
        line.className = 'progress-line';
        if (i < state.currentLevel) line.classList.add('done');
        track.appendChild(line);
      }
    }
  }

  // ---------- 設定畫面內 SVG ----------
  function setArt(elId, key) {
    const el = document.getElementById(elId);
    if (el && ART[key]) el.innerHTML = ART[key];
  }

  // ---------- 開始一關：顯示關前對話 ----------
  function startLevelIntro() {
    const meta = LEVEL_META[state.currentLevel];

    renderProgress();
    setArt('game-intro-art', meta.sceneArt);
    setArt('game-intro-avatar', meta.speaker);
    document.getElementById('game-intro-name').textContent = meta.speakerName;
    document.getElementById('game-intro-text').textContent = meta.intro;

    document.getElementById('game-intro').style.display = 'flex';
    document.getElementById('game-play').style.display = 'none';
    document.getElementById('game-result').style.display = 'none';

    showScreen('screen-game');
  }

  // ---------- 進入遊戲本體 ----------
  function startLevelPlay() {
    const meta = LEVEL_META[state.currentLevel];
    const levelModule = window.LEVELS[state.currentLevel];

    document.getElementById('game-intro').style.display = 'none';
    document.getElementById('game-result').style.display = 'none';
    document.getElementById('game-play').style.display = 'flex';

    document.getElementById('play-title').textContent = meta.title;
    document.getElementById('play-hint').textContent = '';
    document.getElementById('play-feedback').textContent = '';
    document.getElementById('play-feedback').className = 'feedback';

    const playArea = document.getElementById('play-area');
    playArea.innerHTML = '';

    // 呼叫對應關卡模組，並傳入完成callback
    if (state.cleanup) {
      try { state.cleanup(); } catch (e) { /* ignore */ }
      state.cleanup = null;
    }

    const ctx = {
      playArea,
      setHint: (msg) => { document.getElementById('play-hint').textContent = msg; },
      setFeedback: (msg, type) => {
        const fb = document.getElementById('play-feedback');
        fb.textContent = msg;
        fb.className = 'feedback' + (type ? ' ' + type : '');
      },
      onComplete: (stars) => showLevelResult(stars || 3),
      ART,
    };

    state.cleanup = levelModule.init(ctx) || null;
  }

  // ---------- 過關結果畫面 ----------
  function showLevelResult(stars) {
    const meta = LEVEL_META[state.currentLevel];
    state.totalStars += stars;

    document.getElementById('game-play').style.display = 'none';
    document.getElementById('game-result').style.display = 'flex';

    setArt('result-art', meta.sceneArt);

    const starEls = document.querySelectorAll('#result-stars .star');
    starEls.forEach((el, i) => {
      el.classList.toggle('earned', i < stars);
    });

    setArt('clue-icon', meta.clueIcon);
    document.getElementById('clue-text').textContent = meta.clueText;

    const nextBtn = document.getElementById('btn-next');
    nextBtn.textContent = (state.currentLevel < LEVEL_META.length - 1) ? '前往下一關' : '完成冒險！';
  }

  // ---------- 前往下一關或結局 ----------
  function goNext() {
    if (state.cleanup) {
      try { state.cleanup(); } catch (e) { /* ignore */ }
      state.cleanup = null;
    }

    state.currentLevel++;

    if (state.currentLevel >= LEVEL_META.length) {
      showEndScreen();
    } else {
      startLevelIntro();
    }
  }

  // ---------- 結局畫面 ----------
  function showEndScreen() {
    setArt('end-art', 'scene_home');
    setArt('zhuzhu-avatar-end', 'zhuzhu');

    const totalPossible = LEVEL_META.length * 3;
    const earned = Math.round((state.totalStars / totalPossible) * 5);

    const starEls = document.querySelectorAll('#end-stars .star');
    starEls.forEach((el, i) => {
      el.classList.toggle('earned', i < earned);
    });

    showScreen('screen-end');
  }

  // ---------- 重新開始 ----------
  function restart() {
    if (state.cleanup) {
      try { state.cleanup(); } catch (e) { /* ignore */ }
      state.cleanup = null;
    }
    state.currentLevel = 0;
    state.totalStars = 0;
    showScreen('screen-start');
  }

  // ---------- 初始化 ----------
  function init() {
    setArt('start-art', 'scene_home');
    setArt('xiangwen-avatar-start', 'xiangwen');

    document.getElementById('btn-start').addEventListener('click', () => {
      state.currentLevel = 0;
      state.totalStars = 0;
      startLevelIntro();
    });

    document.getElementById('btn-play').addEventListener('click', startLevelPlay);
    document.getElementById('btn-next').addEventListener('click', goNext);
    document.getElementById('btn-restart').addEventListener('click', restart);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
