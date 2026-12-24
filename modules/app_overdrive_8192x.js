// === СИНГУЛЯРНОСТЬ ОМЕГА 8192X: ЧИСТЫЙ ДОК ИНСТРУМЕНТОВ, КОНТР-УДАР 10/10 И ПОЛНЫЙ СИНХРОНИЗАТОР ===

// 1. УПОРЯДОЧИВАЕМ ПАНЕЛЬ КНОПОК И ВЕРХНИЕ ПЛАШКИ НА АРЕНЕ, ЧТОБЫ НИЧЕГО НЕ СЖИМАЛО ТЕКСТ
function optimizeArenaLayout8192X() {
  if (document.getElementById('arena-clean-dock-8192x')) return;
  const style = document.createElement('style');
  style.id = 'arena-clean-dock-8192x';
  style.textContent = `
    #mem-anchor-1024x, #thinking-lens-4096x, #arena-event-banner-256x {
      padding: 4px 10px !important;
      margin-bottom: 4px !important;
      font-size: 11px !important;
    }
    #input-row {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 6px !important;
    }
    #player-text {
      min-width: 280px !important;
      flex: 1 1 320px !important;
    }
  `;
  document.head.appendChild(style);
}

// 2. КНОПКА «⚖️ КОНТР-УДАР» (ПОКАЗЫВАЕТ ЭТАЛОННЫЙ ОТВЕТ 10/10 И ДОБАВЛЯЕТ В ПАМЯТЬ ЭББИНГАУЗА)
function injectCounterStrikeBtn8192X() {
  const row = document.getElementById('input-row');
  if (!row || document.getElementById('btn-counter-8192x')) return;

  const btn = document.createElement('button');
  btn.id = 'btn-counter-8192x';
  btn.type = 'button';
  btn.innerText = '⚖️ КОНТР-УДАР';
  btn.title = 'Показать эталонный ответ 10/10 по формуле Ярлык + Факт + Вопрос «Как?»';
  btn.style.cssText = 'padding:0 12px;background:#141419;border:1px solid #3f3f46;border-radius:8px;color:#fbbf24;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;';
  btn.onclick = () => {
    const etalon = (curSc && curSc.example)
      ? curSc.example
      : '«Похоже, сейчас у вас высокая загрузка и мало времени. Как нам зафиксировать понятные условия, чтобы никто не рисковал вслепую?»';

    const fb = document.getElementById('analysis-feedback');
    if (fb) {
      fb.innerHTML = `
        <div style="background:#1a150c;border-left:3px solid #fbbf24;padding:8px 12px;border-radius:5px;color:#fef3c7;font-size:12.5px;line-height:1.45;">
          <b>⚖️ ЭТАЛОННЫЙ КОНТР-УДАР 10/10 (ЯРЛЫК + ФАКТ + ВОПРОС «КАК?»):</b><br>
          <i>${etalon}</i>
        </div>
      `;
    }

    if (typeof registerSpacedCard === 'function' && curSc && curSc.name) {
      registerSpacedCard(
        'CS_' + curSc.name.slice(0, 18),
        curSc.name,
        `Какой эталонный ответ 10/10 работает против «${curSc.name}»?`,
        etalon,
        [etalon, 'Начать оправдываться и спорить', 'Согласиться на всё в спешке'],
        0,
        true
      );
    }
  };
  row.insertBefore(btn, document.getElementById('send-text-btn'));
}

// 3. ЕДИНЫЙ ЭКСПОРТ ВСЕЙ ЭКОСИСТЕМЫ (ИГРА + ПАМЯТЬ ЭББИНГАУЗА + ЗАПИСНАЯ КНИЖКА + ТОЧНОСТЬ)
window.exportFullEcosystem8192X = function() {
  const fullDump = {
    version: "SINGULARITY_OMEGA_8192X",
    savedAt: new Date().toISOString(),
    st: typeof st !== 'undefined' ? st : {},
    siqBonus: localStorage.getItem('singularity_iq_bonus') || '0',
    ebbinghaus: JSON.parse(localStorage.getItem('ebbinghaus_cards_v1') || '[]'),
    notebook: JSON.parse(localStorage.getItem('profiler_vintage_notebook_v1') || '[]'),
    achievements: JSON.parse(localStorage.getItem('unlocked_achs_1000') || '[]'),
    accuracy: JSON.parse(localStorage.getItem('accuracy_history_16x') || '[]'),
    dailyPlan: JSON.parse(localStorage.getItem('daily_plan_4x_state') || '{}')
  };

  const blob = new Blob([JSON.stringify(fullDump, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `SINGULARITY_FULL_BACKUP_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
};

setTimeout(() => {
  optimizeArenaLayout8192X();
  injectCounterStrikeBtn8192X();
}, 800);
