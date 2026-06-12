/* ===========================
   關卡 1：家中客廳 - 翻牌配對
   10 張卡（5 對），翻開找出相同圖案
   =========================== */

window.LEVELS = window.LEVELS || [];

window.LEVELS[0] = {
  init(ctx) {
    const { playArea, setHint, setFeedback, onComplete, ART } = ctx;

    const icons = ['icon_pig', 'icon_dog', 'icon_cat', 'icon_snake', 'icon_monkey'];
    let cards = [...icons, ...icons]
      .map((icon, i) => ({ icon, id: i }))
      .sort(() => Math.random() - 0.5);

    let flipped = [];
    let matched = 0;
    let mistakes = 0;
    let lock = false;

    setHint('翻開兩張卡片，找出一樣的圖案！');

    const grid = document.createElement('div');
    grid.className = 'grid';
    grid.style.gridTemplateColumns = 'repeat(5, 1fr)';
    grid.style.maxWidth = '360px';
    playArea.appendChild(grid);

    const cardEls = cards.map((card) => {
      const el = document.createElement('div');
      el.className = 'card';
      el.style.background = '#FFE9A8';
      el.style.border = '3px solid #F6A623';
      el.innerHTML = '<span style="font-size:1.8rem;">❓</span>';
      el.dataset.icon = card.icon;
      el.dataset.state = 'hidden';

      el.addEventListener('click', () => onCardClick(el));
      grid.appendChild(el);
      return el;
    });

    function onCardClick(el) {
      if (lock) return;
      if (el.dataset.state !== 'hidden') return;
      if (flipped.includes(el)) return;

      revealCard(el);
      flipped.push(el);

      if (flipped.length === 2) {
        lock = true;
        const [a, b] = flipped;
        if (a.dataset.icon === b.dataset.icon) {
          matched++;
          setFeedback('找到一對了！🎉', 'success');
          setTimeout(() => {
            a.style.visibility = 'hidden';
            b.style.visibility = 'hidden';
            flipped = [];
            lock = false;
            setFeedback('', '');
            if (matched === icons.length) {
              const stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
              setFeedback('太棒了！全部配對成功！', 'success');
              setTimeout(() => onComplete(stars), 700);
            }
          }, 500);
        } else {
          mistakes++;
          setFeedback('不一樣喔，再試一次！', 'error');
          setTimeout(() => {
            hideCard(a);
            hideCard(b);
            flipped = [];
            lock = false;
            setFeedback('', '');
          }, 700);
        }
      }
    }

    function revealCard(el) {
      el.dataset.state = 'shown';
      el.style.background = '#fff';
      el.style.border = '3px solid #9AD1D4';
      el.innerHTML = ART[el.dataset.icon];
    }

    function hideCard(el) {
      el.dataset.state = 'hidden';
      el.style.background = '#FFE9A8';
      el.style.border = '3px solid #F6A623';
      el.innerHTML = '<span style="font-size:1.8rem;">❓</span>';
    }

    // 無需特別的 cleanup
    return null;
  },
};
