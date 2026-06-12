/* ===========================
   關卡 3：森林 - 迷宮路徑
   5x5 格子迷宮，點擊與目前位置相鄰的「空地」即可往該方向移動，
   從起點（左上）走到終點（豬豬，右下）
   =========================== */

window.LEVELS = window.LEVELS || [];

window.LEVELS[2] = {
  init(ctx) {
    const { playArea, setHint, setFeedback, onComplete, ART } = ctx;

    const SIZE = 5;
    // 1 = 樹（障礙物，不可走），0 = 空地（可走）
    // 多組迷宮版面，隨機挑一組增加重玩變化
    const layouts = [
      [
        [0, 0, 1, 0, 0],
        [1, 0, 1, 0, 1],
        [0, 0, 0, 0, 1],
        [0, 1, 1, 0, 0],
        [0, 0, 0, 1, 0],
      ],
      [
        [0, 1, 0, 0, 0],
        [0, 1, 0, 1, 0],
        [0, 0, 0, 1, 0],
        [1, 1, 0, 0, 0],
        [0, 0, 0, 1, 0],
      ],
      [
        [0, 0, 0, 1, 0],
        [1, 1, 0, 1, 0],
        [0, 0, 0, 0, 0],
        [0, 1, 1, 1, 0],
        [0, 0, 0, 0, 0],
      ],
    ];

    const grid = layouts[Math.floor(Math.random() * layouts.length)];

    let player = { r: 0, c: 0 };
    const goal = { r: SIZE - 1, c: SIZE - 1 };
    let moves = 0;
    let mistakes = 0;
    let done = false;

    setHint('點一下旁邊的空地，帶著正祥走到豬豬身邊吧！');

    const mazeEl = document.createElement('div');
    mazeEl.className = 'grid';
    mazeEl.style.gridTemplateColumns = `repeat(${SIZE}, 1fr)`;
    mazeEl.style.maxWidth = '320px';
    playArea.appendChild(mazeEl);

    const cellEls = [];

    for (let r = 0; r < SIZE; r++) {
      const row = [];
      for (let c = 0; c < SIZE; c++) {
        const el = document.createElement('div');
        el.className = 'card';
        el.style.padding = '6px';
        el.style.borderRadius = '10px';
        el.addEventListener('click', () => onCellClick(r, c));
        mazeEl.appendChild(el);
        row.push(el);
      }
      cellEls.push(row);
    }

    function render() {
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          const el = cellEls[r][c];
          el.innerHTML = '';

          if (grid[r][c] === 1) {
            el.style.background = '#D9F2E6';
            const tree = document.createElement('div');
            tree.style.width = '100%';
            tree.style.height = '100%';
            tree.innerHTML = ART.icon_tree;
            el.appendChild(tree);
          } else if (r === player.r && c === player.c) {
            el.style.background = '#FFE9A8';
            const icon = document.createElement('div');
            icon.style.width = '100%';
            icon.style.height = '100%';
            icon.innerHTML = ART.icon_pig;
            el.appendChild(icon);
          } else if (r === goal.r && c === goal.c) {
            el.style.background = '#FFD9E5';
            const icon = document.createElement('div');
            icon.style.width = '100%';
            icon.style.height = '100%';
            icon.innerHTML = ART.zhuzhu;
            el.appendChild(icon);
          } else {
            el.style.background = '#F7FBF8';
          }

          // 標示玩家目前可走的相鄰格子
          if (!done && isAdjacent(r, c) && grid[r][c] === 0 && !(r === player.r && c === player.c)) {
            el.style.boxShadow = '0 0 0 3px #9AD1D4 inset';
          } else {
            el.style.boxShadow = '';
          }
        }
      }
    }

    function isAdjacent(r, c) {
      const dr = Math.abs(r - player.r);
      const dc = Math.abs(c - player.c);
      return (dr + dc) === 1;
    }

    function onCellClick(r, c) {
      if (done) return;

      if (grid[r][c] === 1) {
        mistakes++;
        setFeedback('那裡有大樹擋住了，走不過去！', 'error');
        return;
      }

      if (!isAdjacent(r, c)) {
        setFeedback('要先走到旁邊的格子才行喔！', 'error');
        return;
      }

      player = { r, c };
      moves++;
      setFeedback('', '');
      render();

      if (player.r === goal.r && player.c === goal.c) {
        done = true;
        setFeedback('找到豬豬了！太棒了！', 'success');
        const stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
        setTimeout(() => onComplete(stars), 700);
      }
    }

    render();

    return null;
  },
};
