/* ===========================
   救回豬豬 - SVG 圖像資源庫
   所有角色與物件以 SVG 字串形式提供，方便在各關卡重複使用
   =========================== */

const ART = {

  // ---- 角色：正祥（弟弟，玩家） ----
  zhengxiang: `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="62" r="46" fill="#FFE3C2"/>
    <path d="M18 58 Q20 18 60 16 Q100 18 102 58 Q70 40 60 40 Q50 40 18 58 Z" fill="#7A4E2D"/>
    <circle cx="44" cy="64" r="5" fill="#5B4636"/>
    <circle cx="76" cy="64" r="5" fill="#5B4636"/>
    <path d="M48 82 Q60 92 72 82" stroke="#5B4636" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="76" r="6" fill="#FFB3A7" opacity="0.7"/>
    <circle cx="80" cy="76" r="6" fill="#FFB3A7" opacity="0.7"/>
    <path d="M30 100 Q60 116 90 100 L94 120 L26 120 Z" fill="#6FB3B8"/>
  </svg>`,

  // ---- 角色：向雯（姐姐，引導者） ----
  xiangwen: `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="64" r="44" fill="#FFE3C2"/>
    <path d="M16 60 Q14 10 60 12 Q106 10 104 60 Q104 30 90 26 Q80 50 60 50 Q40 50 30 26 Q16 30 16 60 Z" fill="#3D2B1F"/>
    <path d="M18 60 Q16 90 26 104 L34 70 Z" fill="#3D2B1F"/>
    <path d="M102 60 Q104 90 94 104 L86 70 Z" fill="#3D2B1F"/>
    <circle cx="46" cy="66" r="5" fill="#5B4636"/>
    <circle cx="74" cy="66" r="5" fill="#5B4636"/>
    <path d="M48 84 Q60 94 72 84" stroke="#5B4636" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="78" r="6" fill="#FFB3A7" opacity="0.7"/>
    <circle cx="78" cy="78" r="6" fill="#FFB3A7" opacity="0.7"/>
    <path d="M28 102 Q60 120 92 102 L96 120 L24 120 Z" fill="#EF6F6C"/>
    <circle cx="34" cy="40" r="6" fill="#FFD166"/>
    <circle cx="86" cy="40" r="6" fill="#FFD166"/>
  </svg>`,

  // ---- 豬豬（豬娃娃） ----
  zhuzhu: `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="68" rx="48" ry="42" fill="#FFC2D1"/>
    <ellipse cx="34" cy="36" rx="14" ry="14" fill="#FFC2D1"/>
    <ellipse cx="86" cy="36" rx="14" ry="14" fill="#FFC2D1"/>
    <ellipse cx="34" cy="38" rx="7" ry="7" fill="#FF8FAB"/>
    <ellipse cx="86" cy="38" rx="7" ry="7" fill="#FF8FAB"/>
    <ellipse cx="60" cy="76" rx="20" ry="14" fill="#FF8FAB"/>
    <ellipse cx="52" cy="76" rx="4" ry="5" fill="#C9576B"/>
    <ellipse cx="68" cy="76" rx="4" ry="5" fill="#C9576B"/>
    <circle cx="44" cy="58" r="5" fill="#5B4636"/>
    <circle cx="76" cy="58" r="5" fill="#5B4636"/>
    <circle cx="40" cy="66" r="6" fill="#FF8FAB" opacity="0.6"/>
    <circle cx="80" cy="66" r="6" fill="#FF8FAB" opacity="0.6"/>
  </svg>`,

  // ---- 黑帽先生（神秘魔術師壞人） ----
  villain: `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="70" rx="44" ry="46" fill="#7E6A8C"/>
    <rect x="30" y="14" width="60" height="34" rx="6" fill="#3A2E47"/>
    <rect x="20" y="40" width="80" height="12" rx="6" fill="#3A2E47"/>
    <rect x="38" y="20" width="44" height="10" fill="#EF6F6C"/>
    <circle cx="46" cy="70" r="5" fill="#fff"/>
    <circle cx="74" cy="70" r="5" fill="#fff"/>
    <circle cx="46" cy="70" r="2.4" fill="#2B2233"/>
    <circle cx="74" cy="70" r="2.4" fill="#2B2233"/>
    <path d="M44 90 Q60 82 76 90" stroke="#2B2233" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M30 60 Q10 70 26 86" stroke="#3A2E47" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M90 60 Q110 70 94 86" stroke="#3A2E47" stroke-width="6" fill="none" stroke-linecap="round"/>
  </svg>`,

  // ---- 場景：家中客廳 ----
  scene_home: `
  <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="240" fill="#FFF6E9"/>
    <rect x="0" y="170" width="320" height="70" fill="#F3DCC0"/>
    <rect x="20" y="40" width="90" height="70" rx="6" fill="#FFD166" opacity="0.6"/>
    <rect x="140" y="60" width="70" height="50" rx="6" fill="#9AD1D4" opacity="0.6"/>
    <rect x="60" y="150" width="120" height="50" rx="10" fill="#EF6F6C" opacity="0.75"/>
    <rect x="60" y="150" width="120" height="14" rx="7" fill="#fff" opacity="0.4"/>
    <circle cx="250" cy="80" r="26" fill="#FFE9A8"/>
    <rect x="230" y="170" width="60" height="50" rx="8" fill="#C8A27C"/>
  </svg>`,

  // ---- 場景：公園 ----
  scene_park: `
  <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="240" fill="#E0F4FF"/>
    <rect y="160" width="320" height="80" fill="#BDE5B5"/>
    <circle cx="70" cy="140" r="34" fill="#8FCB7E"/>
    <rect x="64" y="160" width="12" height="40" fill="#A9764B"/>
    <circle cx="250" cy="120" r="40" fill="#8FCB7E"/>
    <rect x="242" y="150" width="14" height="50" fill="#A9764B"/>
    <circle cx="240" cy="50" r="22" fill="#FFE9A8"/>
    <ellipse cx="160" cy="210" rx="60" ry="14" fill="#9AD1D4" opacity="0.6"/>
  </svg>`,

  // ---- 場景：森林 ----
  scene_forest: `
  <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="240" fill="#D9F2E6"/>
    <rect y="180" width="320" height="60" fill="#A9764B" opacity="0.4"/>
    <circle cx="60" cy="120" r="46" fill="#6FB36C"/>
    <rect x="52" y="150" width="16" height="60" fill="#8A5A35"/>
    <circle cx="160" cy="90" r="56" fill="#7CC57A"/>
    <rect x="150" y="130" width="20" height="80" fill="#8A5A35"/>
    <circle cx="262" cy="120" r="46" fill="#6FB36C"/>
    <rect x="254" y="150" width="16" height="60" fill="#8A5A35"/>
    <circle cx="120" cy="60" r="3" fill="#FFD166"/>
    <circle cx="200" cy="40" r="3" fill="#FFD166"/>
    <circle cx="240" cy="70" r="3" fill="#FFD166"/>
  </svg>`,

  // ---- 場景：魔術師基地外部 ----
  scene_outside: `
  <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="240" fill="#E6E0F0"/>
    <rect y="180" width="320" height="60" fill="#9C8FB3" opacity="0.5"/>
    <rect x="80" y="60" width="160" height="130" rx="6" fill="#7E6A8C"/>
    <polygon points="60,60 260,60 160,10" fill="#3A2E47"/>
    <rect x="145" y="120" width="30" height="70" fill="#3A2E47"/>
    <circle cx="160" cy="145" r="4" fill="#FFD166"/>
    <rect x="100" y="80" width="30" height="30" fill="#C2B8D6"/>
    <rect x="190" y="80" width="30" height="30" fill="#C2B8D6"/>
    <circle cx="270" cy="40" r="18" fill="#FFE9A8"/>
  </svg>`,

  // ---- 場景：魔術師基地內部 ----
  scene_inside: `
  <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="240" fill="#3A2E47"/>
    <rect y="190" width="320" height="50" fill="#2B2233"/>
    <circle cx="160" cy="100" r="70" fill="#7E6A8C" opacity="0.5"/>
    <rect x="40" y="60" width="50" height="120" rx="6" fill="#5C4A6B"/>
    <rect x="230" y="60" width="50" height="120" rx="6" fill="#5C4A6B"/>
    <circle cx="160" cy="110" r="40" fill="#FFD166" opacity="0.8"/>
    <circle cx="100" cy="40" r="2" fill="#fff"/>
    <circle cx="220" cy="30" r="2" fill="#fff"/>
    <circle cx="250" cy="55" r="2" fill="#fff"/>
    <circle cx="70" cy="60" r="2" fill="#fff"/>
  </svg>`,

  // ---- 小物件圖示（用於各關卡） ----
  icon_ball: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="26" fill="#EF6F6C"/><path d="M6 32 Q32 10 58 32" stroke="#fff" stroke-width="3" fill="none"/><path d="M6 32 Q32 54 58 32" stroke="#fff" stroke-width="3" fill="none"/></svg>`,

  icon_star: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><polygon points="32,4 41,24 63,24 45,38 52,60 32,47 12,60 19,38 1,24 23,24" fill="#FFD166"/></svg>`,

  icon_leaf: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M32 4 C56 16 56 48 32 60 C8 48 8 16 32 4 Z" fill="#6FB36C"/><line x1="32" y1="8" x2="32" y2="56" stroke="#fff" stroke-width="2"/></svg>`,

  icon_heart: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M32 56 C8 40 4 22 18 12 C28 6 32 18 32 18 C32 18 36 6 46 12 C60 22 56 40 32 56 Z" fill="#EF6F6C"/></svg>`,

  icon_sun: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="14" fill="#FFD166"/><g stroke="#FFD166" stroke-width="4" stroke-linecap="round"><line x1="32" y1="2" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="62"/><line x1="2" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="62" y2="32"/><line x1="10" y1="10" x2="18" y2="18"/><line x1="46" y1="46" x2="54" y2="54"/><line x1="10" y1="54" x2="18" y2="46"/><line x1="46" y1="18" x2="54" y2="10"/></g></svg>`,

  icon_moon: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M44 8 A26 26 0 1 0 44 56 A20 20 0 1 1 44 8 Z" fill="#9AD1D4"/></svg>`,

  icon_flower: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="#FFB3A7"><circle cx="32" cy="16" r="10"/><circle cx="32" cy="48" r="10"/><circle cx="16" cy="32" r="10"/><circle cx="48" cy="32" r="10"/></g><circle cx="32" cy="32" r="10" fill="#FFD166"/></svg>`,

  icon_cloud: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="26" cy="38" rx="18" ry="14" fill="#fff" stroke="#9AD1D4" stroke-width="2"/><ellipse cx="42" cy="32" rx="16" ry="14" fill="#fff" stroke="#9AD1D4" stroke-width="2"/></svg>`,

  icon_tree: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="24" r="20" fill="#6FB36C"/><rect x="27" y="36" width="10" height="24" fill="#8A5A35"/></svg>`,

  icon_carrot: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M30 16 L48 34 L26 56 L18 48 Z" fill="#F6A623"/><path d="M28 14 Q32 4 38 8" stroke="#6FB36C" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 12 Q36 2 42 8" stroke="#6FB36C" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,

  icon_butterfly: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="#9AD1D4"><ellipse cx="20" cy="22" rx="16" ry="12"/><ellipse cx="44" cy="22" rx="16" ry="12"/><ellipse cx="20" cy="42" rx="14" ry="10"/><ellipse cx="44" cy="42" rx="14" ry="10"/></g><rect x="30" y="14" width="4" height="36" rx="2" fill="#5B4636"/></svg>`,

  icon_key: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="22" r="14" fill="none" stroke="#FFD166" stroke-width="6"/><rect x="30" y="30" width="28" height="8" fill="#FFD166" transform="rotate(45 30 30)"/></svg>`,

  // ---- 動物臉孔圖示（第一關翻牌配對） ----
  icon_pig: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="34" r="24" fill="#FFB3C1"/><ellipse cx="14" cy="16" rx="8" ry="9" fill="#FFB3C1"/><ellipse cx="50" cy="16" rx="8" ry="9" fill="#FFB3C1"/><circle cx="22" cy="30" r="4" fill="#5B4636"/><circle cx="42" cy="30" r="4" fill="#5B4636"/><ellipse cx="32" cy="40" rx="10" ry="7" fill="#F792A8"/><circle cx="27" cy="40" r="2" fill="#5B4636"/><circle cx="37" cy="40" r="2" fill="#5B4636"/></svg>`,

  icon_dog: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="34" r="24" fill="#E8C39E"/><ellipse cx="12" cy="20" rx="9" ry="14" fill="#C99B6E" transform="rotate(-20 12 20)"/><ellipse cx="52" cy="20" rx="9" ry="14" fill="#C99B6E" transform="rotate(20 52 20)"/><circle cx="22" cy="30" r="4" fill="#5B4636"/><circle cx="42" cy="30" r="4" fill="#5B4636"/><ellipse cx="32" cy="42" rx="9" ry="6" fill="#fff"/><ellipse cx="32" cy="40" rx="5" ry="4" fill="#5B4636"/></svg>`,

  icon_cat: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="36" r="22" fill="#F6A623"/><polygon points="14,18 26,14 22,30" fill="#F6A623"/><polygon points="50,18 38,14 42,30" fill="#F6A623"/><circle cx="23" cy="34" r="4" fill="#5B4636"/><circle cx="41" cy="34" r="4" fill="#5B4636"/><polygon points="32,42 28,46 36,46" fill="#EF6F6C"/><g stroke="#5B4636" stroke-width="2" stroke-linecap="round"><line x1="6" y1="38" x2="20" y2="36"/><line x1="6" y1="46" x2="20" y2="44"/><line x1="58" y1="38" x2="44" y2="36"/><line x1="58" y1="46" x2="44" y2="44"/></g></svg>`,

  icon_snake: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 50 Q10 30 30 30 Q50 30 50 14" stroke="#6FB36C" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="50" cy="12" r="9" fill="#6FB36C"/><circle cx="47" cy="10" r="2" fill="#5B4636"/><circle cx="53" cy="10" r="2" fill="#5B4636"/><path d="M50 18 L54 23 L50 23 Z" fill="#EF6F6C"/></svg>`,

  icon_monkey: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="13" cy="32" r="10" fill="#8A5A35"/><circle cx="51" cy="32" r="10" fill="#8A5A35"/><circle cx="13" cy="32" r="5" fill="#D9B08C"/><circle cx="51" cy="32" r="5" fill="#D9B08C"/><circle cx="32" cy="32" r="23" fill="#8A5A35"/><ellipse cx="32" cy="38" rx="15" ry="14" fill="#D9B08C"/><circle cx="25" cy="32" r="4" fill="#5B4636"/><circle cx="39" cy="32" r="4" fill="#5B4636"/><ellipse cx="32" cy="40" rx="6" ry="5" fill="#C99B6E"/><circle cx="29" cy="40" r="1.5" fill="#5B4636"/><circle cx="35" cy="40" r="1.5" fill="#5B4636"/><path d="M27 46 Q32 50 37 46" stroke="#5B4636" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,

  // ---- 過關線索圖示 ----
  clue_footprint: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="32" cy="38" rx="14" ry="20" fill="#7E6A8C"/><circle cx="20" cy="14" r="5" fill="#7E6A8C"/><circle cx="30" cy="8" r="5" fill="#7E6A8C"/><circle cx="40" cy="8" r="5" fill="#7E6A8C"/><circle cx="48" cy="14" r="5" fill="#7E6A8C"/></svg>`,

  clue_scarf: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M8 20 Q32 6 56 20 L56 30 Q32 18 8 30 Z" fill="#EF6F6C"/><rect x="26" y="28" width="10" height="32" fill="#EF6F6C"/></svg>`,

  clue_hat: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="14" width="36" height="28" rx="4" fill="#3A2E47"/><rect x="6" y="38" width="52" height="10" rx="5" fill="#3A2E47"/><rect x="18" y="24" width="28" height="8" fill="#EF6F6C"/></svg>`,

  clue_map: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="52" height="52" rx="4" fill="#FFE9A8" stroke="#F6A623" stroke-width="2"/><path d="M14 50 Q24 20 32 36 Q42 50 50 14" stroke="#EF6F6C" stroke-width="3" fill="none" stroke-dasharray="4 3"/><circle cx="50" cy="14" r="4" fill="#EF6F6C"/></svg>`,

  clue_key: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="22" r="14" fill="none" stroke="#FFD166" stroke-width="6"/><rect x="30" y="30" width="28" height="8" fill="#FFD166" transform="rotate(45 30 30)"/></svg>`,
};
