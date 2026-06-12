/* ===========================
   關卡 2：公園 - 動物順序記憶（Simon Says）
   5 種動物圖案依序亮起後，玩家依相同順序點擊
   難度：先 3 步，成功後變 4 步
   =========================== */

window.LEVELS = window.LEVELS || [];

window.LEVELS[1] = {
  init(ctx) {
    const { playArea, setHint, setFeedback, onComplete, ART } = ctx;

    const animals = [
      { key: 'icon_pig', bg: '#FFE3EA', active: '#FFB3C1' },
      { key: 'icon_dog', bg: '#FBF1E4', active: '#E8C39E' },
      { key: 'icon_cat', bg: '#FFF1DA', active: '#F6A623' },
      { key: 'icon_snake', bg: '#E8F5E4', active: '#6FB36C' },
      { key: 'icon_monkey', bg: '#F1E4D8', active: '#8A5A35' },
    ];

    let round = 1; // 1 -> 3步, 2 -> 4步
    const sequence = [];
    let playerStep = 0;
    let mistakes = 0;
    let accepting = false;

    setHint('仔細看動物亮起的順序喔！');

    const grid = document.createElement('div');
    grid.className = 'grid';
    grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
    grid.style.maxWidth = '300px';
    playArea.appendChild(grid);

    const buttons = animals.map((a) => {
      const el = document.createElement('div');
      el.className = 'card';
      el.style.background = a.bg;
      el.style.padding = '10px';
      el.style.transition = 'background 0.15s ease, transform 0.1s ease';

      const wrap = document.createElement('div');
      wrap.style.width = '100%';
      wrap.style.height = '100%';
      wrap.innerHTML = ART[a.key];
      el.appendChild(wrap);

      el.addEventListener('click', () => onButtonClick(a.key, el));
      grid.appendChild(el);
      return { ...a, el };
    });

    const replayBtn = document.createElement('button');
    replayBtn.className = 'btn secondary';
    replayBtn.textContent = '🔁 再看一次';
    replayBtn.style.marginTop = '16px';
    replayBtn.addEventListener('click', () => {
      if (!accepting) playSequence();
    });
    playArea.appendChild(replayBtn);

    let timers = [];

    function clearTimers() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    }

    function lightUp(key, duration = 450) {
      const btn = buttons.find((b) => b.key === key);
      btn.el.style.background = btn.active;
      btn.el.style.transform = 'scale(1.12)';
      return new Promise((resolve) => {
        const t = setTimeout(() => {
          btn.el.style.background = btn.bg;
          btn.el.style.transform = 'scale(1)';
          resolve();
        }, duration);
        timers.push(t);
      });
    }

    function generateSequence(length) {
      sequence.length = 0;
      for (let i = 0; i < length; i++) {
        sequence.push(animals[Math.floor(Math.random() * animals.length)].key);
      }
    }

    async function playSequence() {
      accepting = false;
      playerStep = 0;
      setFeedback('', '');
      setHint('仔細看動物亮起的順序喔！');
      await wait(500);
      for (const key of sequence) {
        await lightUp(key, 500);
        await wait(250);
      }
      setHint('現在輪到你了！照剛剛的順序點一下吧！');
      accepting = true;
    }

    function wait(ms) {
      return new Promise((resolve) => {
        const t = setTimeout(resolve, ms);
        timers.push(t);
      });
    }

    function onButtonClick(key, el) {
      if (!accepting) return;

      const btn = animals.find((a) => a.key === key);
      el.style.background = btn.active;
      setTimeout(() => {
        el.style.background = btn.bg;
      }, 200);

      if (key === sequence[playerStep]) {
        playerStep++;
        if (playerStep === sequence.length) {
          accepting = false;
          if (round === 1) {
            setFeedback('答對了！再來一輪，更長一點喔！', 'success');
            round = 2;
            setTimeout(() => {
              generateSequence(4);
              playSequence();
            }, 1000);
          } else {
            setFeedback('全部都對！太厲害了！', 'success');
            const stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
            setTimeout(() => onComplete(stars), 800);
          }
        }
      } else {
        mistakes++;
        accepting = false;
        setFeedback('順序不對，再看一次！', 'error');
        setTimeout(() => playSequence(), 900);
      }
    }

    generateSequence(3);
    const startTimer = setTimeout(playSequence, 600);
    timers.push(startTimer);

    return () => clearTimers();
  },
};
