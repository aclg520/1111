/* ===========================
   關卡 5：魔術師基地內 - 影子配對
   畫面上方顯示一個黑色影子輪廓，
   下方 3 個彩色選項中選出對應的正確圖案
   共 4 輪，每輪換一個影子
   =========================== */

window.LEVELS = window.LEVELS || [];

window.LEVELS[4] = {
  init(ctx) {
    const { playArea, setHint, setFeedback, onComplete, ART } = ctx;

    const pool = ['icon_butterfly', 'icon_carrot', 'icon_flower', 'icon_heart', 'icon_star', 'icon_tree'];
    const rounds = 4;

    // 隨機選出本次要出現的正確答案（不重複）
    const answers = [...pool].sort(() => Math.random() - 0.5).slice(0, rounds);

    let roundIndex = 0;
    let mistakes = 0;
    let timers = [];

    setHint('上面是豬豬的影子，找出下面跟影子一樣形狀的圖案！');

    // 影子展示區
    const shadowBox = document.createElement('div');
    shadowBox.style.width = '100px';
    shadowBox.style.height = '100px';
    shadowBox.style.margin = '0 auto 20px';
    shadowBox.style.background = '#3A2E47';
    shadowBox.style.borderRadius = '16px';
    shadowBox.style.display = 'flex';
    shadowBox.style.alignItems = 'center';
    shadowBox.style.justifyContent = 'center';
    shadowBox.style.padding = '16px';
    playArea.appendChild(shadowBox);

    const shadowIcon = document.createElement('div');
    shadowIcon.style.width = '100%';
    shadowIcon.style.height = '100%';
    shadowIcon.style.filter = 'brightness(0) invert(1)'; // 變成白色剪影（深色底上）
    shadowBox.appendChild(shadowIcon);

    // 選項區
    const optionsGrid = document.createElement('div');
    optionsGrid.className = 'grid';
    optionsGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
    optionsGrid.style.maxWidth = '300px';
    playArea.appendChild(optionsGrid);

    const roundLabel = document.createElement('div');
    roundLabel.style.textAlign = 'center';
    roundLabel.style.marginTop = '14px';
    roundLabel.style.color = '#b89c80';
    roundLabel.style.fontSize = '0.9rem';
    playArea.appendChild(roundLabel);

    function renderRound() {
      const correct = answers[roundIndex];

      // 影子
      shadowIcon.innerHTML = ART[correct];

      // 選項：1 正確 + 2 隨機錯誤（不重複、不等於正確答案）
      const wrongPool = pool.filter((i) => i !== correct);
      const wrongs = wrongPool.sort(() => Math.random() - 0.5).slice(0, 2);
      const options = [correct, ...wrongs].sort(() => Math.random() - 0.5);

      optionsGrid.innerHTML = '';
      options.forEach((icon) => {
        const el = document.createElement('div');
        el.className = 'card';
        el.style.background = '#fff';
        el.style.border = '3px solid #9AD1D4';
        el.style.padding = '10px';

        const wrap = document.createElement('div');
        wrap.style.width = '100%';
        wrap.style.height = '100%';
        wrap.innerHTML = ART[icon];
        el.appendChild(wrap);

        el.addEventListener('click', () => onOptionClick(icon, correct, el));
        optionsGrid.appendChild(el);
      });

      roundLabel.textContent = `第 ${roundIndex + 1} / ${rounds} 關`;
      setFeedback('', '');
    }

    function onOptionClick(icon, correct, el) {
      if (icon === correct) {
        el.style.border = '3px solid #6FB368';
        el.style.background = '#EAF7E8';
        setFeedback('找到豬豬了！', 'success');

        roundIndex++;
        if (roundIndex >= rounds) {
          const stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
          setFeedback('全部影子都找到了！豬豬出現了！', 'success');
          const t = setTimeout(() => onComplete(stars), 800);
          timers.push(t);
        } else {
          const t = setTimeout(renderRound, 700);
          timers.push(t);
        }
      } else {
        mistakes++;
        setFeedback('形狀不一樣喔，再看看！', 'error');
        el.style.transform = 'scale(0.9)';
        setTimeout(() => { el.style.transform = 'scale(1)'; }, 150);
      }
    }

    renderRound();

    return () => timers.forEach((t) => clearTimeout(t));
  },
};
