// === ГАРАНТИРОВАННАЯ ОТРИСОВКА СМЫСЛОВЫХ SVG-МЕДАЛЬОНОВ ДЛЯ ВСЕХ 1 004 ДОСТИЖЕНИЙ (ОТКРЫТЫХ И ЗАКРЫТЫХ) ===
function buildSvgMedalV2(ach, isUnlocked) {
  const txt = ((ach.title || '') + ' ' + (ach.desc || '')).toLowerCase();
  const cat = ach.cat || 'GOOD';

  let ringCol = '#52525b', bgCol = '#14141a', iconCol = '#71717a', glow = 'none';
  if (isUnlocked) {
    if (cat === 'GOOD')      { ringCol = '#10b981'; bgCol = '#06281e'; iconCol = '#34d399'; glow = 'drop-shadow(0 0 8px rgba(16,185,129,0.6))'; }
    else if (cat === 'EVIL') { ringCol = '#ef4444'; bgCol = '#2b0b0e'; iconCol = '#f87171'; glow = 'drop-shadow(0 0 8px rgba(239,68,68,0.6))'; }
    else if (cat === 'MAD')  { ringCol = '#f59e0b'; bgCol = '#291a06'; iconCol = '#fbbf24'; glow = 'drop-shadow(0 0 8px rgba(245,158,11,0.6))'; }
    else                     { ringCol = '#38bdf8'; bgCol = '#092030'; iconCol = '#7dd3fc'; glow = 'drop-shadow(0 0 10px rgba(56,189,248,0.7))'; }
  } else {
    // Для заблокированных — чёткий металлический контур по категории
    if (cat === 'GOOD')      { ringCol = '#1f4d3e'; iconCol = '#4d7c6f'; }
    else if (cat === 'EVIL') { ringCol = '#5c2126'; iconCol = '#8c4a50'; }
    else if (cat === 'MAD')  { ringCol = '#5c4119'; iconCol = '#8c6b3b'; }
    else                     { ringCol = '#1e425c'; iconCol = '#4a7391'; }
  }

  let shape = '';
  if (txt.includes('физик') || txt.includes('матем') || txt.includes('счёт') || txt.includes('процент') || txt.includes('наук') || txt.includes('рентген')) {
    shape = `<circle cx="32" cy="32" r="3.5" fill="${iconCol}"/><ellipse cx="32" cy="32" rx="15" ry="5.5" transform="rotate(30 32 32)" fill="none" stroke="${iconCol}" stroke-width="2"/><ellipse cx="32" cy="32" rx="15" ry="5.5" transform="rotate(-30 32 32)" fill="none" stroke="${iconCol}" stroke-width="2"/><ellipse cx="32" cy="32" rx="15" ry="5.5" transform="rotate(90 32 32)" fill="none" stroke="${iconCol}" stroke-width="2"/>`;
  } else if (txt.includes('памят') || txt.includes('ключ') || txt.includes('дворец') || txt.includes('загад') || txt.includes('цеп') || txt.includes('титан')) {
    shape = `<circle cx="24" cy="26" r="5.5" fill="none" stroke="${iconCol}" stroke-width="2.4"/><path d="M 28 30 L 44 45 M 37 39 L 41 35 M 41 43 L 45 39" stroke="${iconCol}" stroke-width="2.4" stroke-linecap="round"/>`;
  } else if (txt.includes('биполяр') || txt.includes('маск') || txt.includes('лиц') || txt.includes('эмпат') || txt.includes('лож') || txt.includes('тень')) {
    shape = `<path d="M 14 32 Q 32 16 50 32 Q 32 48 14 32 Z" fill="none" stroke="${iconCol}" stroke-width="2.2"/><circle cx="32" cy="32" r="5" fill="${iconCol}"/>`;
  } else if (txt.includes('зеркал') || txt.includes('180') || txt.includes('измерен') || txt.includes('безум') || txt.includes('сингуляр') || txt.includes('хаос')) {
    shape = `<polygon points="32,13 49,32 32,51 15,32" fill="none" stroke="${iconCol}" stroke-width="2.2"/><polygon points="32,20 42,32 32,44 22,32" fill="none" stroke="${iconCol}" stroke-width="1.5"/>`;
  } else if (txt.includes('скам') || txt.includes('щит') || txt.includes('туман') || txt.includes('защит') || txt.includes('сейф') || txt.includes('миротвор')) {
    shape = `<path d="M 20 18 L 32 14 L 44 18 L 44 33 C 44 42 32 49 32 49 C 32 49 20 42 20 33 Z" fill="none" stroke="${iconCol}" stroke-width="2.2"/><path d="M 27 31 L 31 35 L 38 26" fill="none" stroke="${iconCol}" stroke-width="2.2" stroke-linecap="round"/>`;
  } else if (txt.includes('запис') || txt.includes('книж') || txt.includes('инсайт') || txt.includes('чтен') || txt.includes('слов') || txt.includes('голос')) {
    shape = `<path d="M 43 17 C 35 19 25 29 21 44 L 25 45 C 29 36 37 28 45 22 Z" fill="${iconCol}"/><line x1="18" y1="47" x2="44" y2="47" stroke="${iconCol}" stroke-width="2"/>`;
  } else {
    shape = `<polygon points="32,14 37,26 50,27 40,36 43,49 32,42 21,49 24,36 14,27 27,26" fill="none" stroke="${iconCol}" stroke-width="2.1"/>`;
  }

  return `<svg width="52" height="52" viewBox="0 0 64 64" style="flex-shrink:0;filter:${glow};">
    <polygon points="32,3 58,18 58,46 32,61 6,46 6,18" fill="${bgCol}" stroke="${ringCol}" stroke-width="2.5"/>
    <polygon points="32,8 53,20 53,44 32,56 11,44 11,20" fill="none" stroke="${ringCol}" stroke-width="0.9" stroke-dasharray="3,2"/>
    ${shape}
  </svg>`;
}

// Перехватываем любую функцию отрисовки сетки достижений (renderAchievements и renderAchPage)
function applySvgMedalsToGrid() {
  const grid = document.getElementById('ach-grid');
  if (!grid || typeof all1000Achievements === 'undefined') return;
  const unlockedSet = new Set(JSON.parse(localStorage.getItem('unlocked_achs_1000') || '[]'));

  Array.from(grid.children).forEach(card => {
    if (card.dataset.svgInjected === '1') return;
    const titleText = card.innerText || '';
    const found = all1000Achievements.find(a => titleText.includes(a.title));
    if (found) {
      const isOk = unlockedSet.has(found.id);
      card.dataset.svgInjected = '1';
      card.style.display = 'flex';
      card.style.alignItems = 'center';
      card.style.gap = '10px';
      const oldHtml = card.innerHTML;
      card.innerHTML = `${buildSvgMedalV2(found, isOk)}<div style="min-width:0;flex:1;">${oldHtml}</div>`;
    }
  });
}

// Следим за изменениями в контейнере достижений, чтобы иконки появлялись на каждой странице и при любом фильтре
setTimeout(() => {
  const grid = document.getElementById('ach-grid');
  if (grid) {
    const obs = new MutationObserver(() => applySvgMedalsToGrid());
    obs.observe(grid, { childList: true });
    applySvgMedalsToGrid();
  }
}, 500);
