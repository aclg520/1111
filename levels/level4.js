/* ===========================
   關卡 4：魔術師基地外 - 數一數（數學計數）
   畫面顯示一堆魔法圖示，玩家要點出指定數量的目標圖示
   共 2 輪，第二輪數量增加、圖示種類更多
   =========================== */

window.LEVELS = window.LEVELS || [];

window.LEVELS[3] = {
  init(ctx) {
    const { playArea, setHint, setFeedback, onComplete, ART } = ctx;

    const decoyPool = ['icon_heart', 'icon_ball', 'icon_flower', 'icon_leaf', 'icon_cloud'];
    const targetPool = ['icon_star', 'icon_key', 'icon_moon', 'icon_sun'];

    const rounds = [
      { target: 3, total: 6 },
      { target: 4, total: 9 },
    ];

    let roundIndex = 0;
    let mistakes = 0;
    let targetIcon = '';
    let targetCount = 0;
    let done = false;

    const headerIcon = document.createElement('div');
    headerIcon.style.width = '48px';
    headerIcon.style.height = '48px';
    headerIcon.style.margin = '0 auto 8px';
    playArea.appendChild(headerIcon);

    const titleEl = document.createElement('div');
    titleEl.style.textAlign = 'center';
    titleEl.style.fontSize = '1.1rem';
    titleEl.style.fontWeight = 'bold';
    titleEl.style.color = '#ef6f6c';
    titleEl.style.marginBottom = '12px';
    playArea.appendChild(titleEl);

    const grid = document.createElement('div');
    grid.className = 'grid';
    grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
    grid.style.maxWidth = '300px';
    playArea.appendChild(grid);

    const confirmBtn = document.createElement('button');
    confirmBtn.className = 'btn';
    confirmBtn.textContent = '確認答案';
    confirmBtn.style.marginTop = '16px';
    confirmBtn.addEventListener('click', onConfirm);
    playArea.appendChild(confirmBtn);

    function renderRound() {
      const { target, total } = rounds[roundIndex];
      targetCount = target;
      done = false;
      setFeedback('', '');

      targetIcon = targetPool[Math.floor(Math.random() * targetPool.length)];
      const decoys = [...decoyPool].sort(() => Math.random() - 0.5);

      headerIcon.innerHTML = ART[targetIcon];
      titleEl.textContent = `請找出 ${target} 個這個圖案！`;
      setHint('點選圖案來選取，選好之後按「確認答案」！');

      // 建立卡片清單：target 數量的目標圖示 + 其餘為干擾圖示
      const items = [];
      for (let i = 0; i < target; i++) items.push(targetIcon);
      let di = 0;
      while (items.length < total) {
        const decoy = decoys[di % decoys.length];
        items.push(decoy);
        di++;
      }
      const shuffled = items.sort(() => Math.random() - 0.5);

      grid.innerHTML = '';
      shuffled.forEach((icon) => {
        const el = document.createElement('div');
        el.className = 'card';
        el.style.background = '#fff';
        el.style.border = '3px solid #E8D3B8';
        el.style.padding = '10px';
        el.dataset.icon = icon;
        el.dataset.selected = '0';

        const wrap = document.createElement('div');
        wrap.style.width = '100%';
        wrap.style.height = '100%';
        wrap.innerHTML = ART[icon];
        el.appendChild(wrap);

        el.addEventListener('click', () => onItemClick(el));
        grid.appendChild(el);
      });
    }

    function onItemClick(el) {
      if (done) return;

      if (el.dataset.selected === '1') {
        el.dataset.selected = '0';
        el.style.border = '3px solid #E8D3B8';
        el.style.background = '#fff';
      } else {
        el.dataset.selected = '1';
        el.style.border = '3px solid #9AD1D4';
        el.style.background = '#EAF7FA';
      }
    }

    function onConfirm() {
      if (done) return;

      const cards = [...grid.children];
      const selected = cards.filter((el) => el.dataset.selected === '1');
      const allCorrectIcon = selected.every((el) => el.dataset.icon === targetIcon);

      if (selected.length === targetCount && allCorrectIcon) {
        done = true;
        setFeedback('數對了！太棒了！', 'success');
        roundIndex++;
        if (roundIndex >= rounds.length) {
          const stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
          setTimeout(() => onComplete(stars), 700);
        } else {
          setTimeout(renderRound, 800);
        }
      } else {
        mistakes++;
        setFeedback('不對喔，再數一次看看！', 'error');
      }
    }

    renderRound();

    return null;
  },
};
