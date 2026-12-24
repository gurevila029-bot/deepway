(function(){
  let combo25 = 0, qStart25 = Date.now(), hintLit25 = false;
  // 1. Авто-старт выбранной волны на страницах задач
  const st = JSON.parse(localStorage.getItem('abyss_omega20_stats_553') || '{"waveMode":0}');
  if (st.waveMode > 0 && !/home_999|index/i.test(location.pathname)) {
    setTimeout(() => { if (window.cycleWaveMode554) { st.waveMode -= 1; localStorage.setItem('abyss_omega20_stats_553', JSON.stringify(st)); window.cycleWaveMode554(); } }, 500);
  }
  // 2. Турбо-управление с клавиатуры (1-4 выбор, Пробел подтверждение, Backspace назад)
  window.addEventListener('keydown', e => {
    if (['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) return;
    const idx = ['1','2','3','4'].indexOf(e.key);
    if (idx !== -1) {
      const btns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent !== null && (/^\[?[1-4]\]?/.test((b.innerText||'').trim()) || b.classList.contains('obtn')));
      if (btns[idx]) { e.preventDefault(); btns[idx].click(); return; }
    }
    if (e.code === 'Space') {
      const okBtn = document.getElementById('oa-ok-546') || Array.from(document.querySelectorAll('button')).find(b => b.offsetParent !== null && /Понятно|В бой|Новый раунд/i.test(b.innerText||''));
      if (okBtn) { e.preventDefault(); okBtn.click(); }
    }
    if (e.key === 'Backspace' && !/home_999|index/i.test(location.pathname)) {
      e.preventDefault(); location.href = 'home_999.html';
    }
  });
  // 3. Предиктивный прогрев страниц при наведении
  document.addEventListener('pointerover', e => {
    const el = e.target.closest('[onclick*=".html"]');
    const m = el && (el.getAttribute('onclick')||'').match(/['"]([^'"]+\.html)['"]/);
    if (m && !document.querySelector(`link[href="${m[1]}"]`)) {
      const l = document.createElement('link'); l.rel = 'prefetch'; l.href = m[1]; document.head.appendChild(l);
    }
  }, { passive: true });
  // 4. Детектор ступора (18 сек) — тихо подсвечивает кнопку подсказки, если она есть
  setInterval(() => {
    if (!hintLit25 && Date.now() - qStart25 > 18000) {
      const hb = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent !== null && /Как решать|Подсказка/i.test(b.innerText||''));
      if (hb) { hb.style.boxShadow = '0 0 16px rgba(251,191,36,0.7)'; hintLit25 = true; }
    }
  }, 1500);
  // 5. Вибро-отклик + бонус +3 RP за 10 точных подряд + сброс таймера вопроса
  const h25 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    qStart25 = Date.now(); hintLit25 = false;
    if (typeof h25 === 'function') h25.call(this, isWin, rtMs);
    if (isWin) {
      combo25++;
      try { navigator.vibrate?.(18); } catch(e){}
      if (combo25 % 10 === 0) {
        const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
        lg.rp = (Number(lg.rp)||0) + 3; localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
      }
    } else { combo25 = 0; try { navigator.vibrate?.([30,40,30]); } catch(e){} }
  };
  window.addEventListener('beforeunload', e => {
    if (!/home_999|index|profile_999/i.test(location.pathname) && combo25 > 0) { e.preventDefault(); e.returnValue = ''; }
  });
})();