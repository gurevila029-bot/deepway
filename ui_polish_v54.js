(function(){
  // 1. Горячие клавиши для сверхбыстрой работы без мышки
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['modal-radar-999','modal-gbook','modal-prompter','modal-vocab-999','modal-twin-999'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
    }
    if (e.ctrlKey && e.code === 'Space') {
      e.preventDefault();
      if (window.sim) window.sim();
    }
    if (e.altKey && (e.key === 'n' || e.key === 'N' || e.key === 'т' || e.key === 'Т')) {
      e.preventDefault();
      if (window.nextTask) window.nextTask();
    }
    if (e.altKey && (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р')) {
      e.preventDefault();
      if (window.dk) window.dk();
    }
  });

  // 2. Живой индикатор статуса Ollama + Командная панель со счётчиками
  async function pingOllama() {
    try {
      const c = new AbortController(); setTimeout(() => c.abort(), 1500);
      const r = await fetch('http://localhost:11434/api/tags', { signal: c.signal });
      return r.ok;
    } catch (e) { return false; }
  }

  async function refreshCommandBar() {
    const hdr = document.querySelector('#lobby .hdr');
    if (!hdr) return;

    const online = await pingOllama();
    const st = JSON.parse(localStorage.getItem('abyss_17_real_v2') || '{"sk":{}}');
    const vocab = JSON.parse(localStorage.getItem('abyss_vocab_999') || '[]');
    const book = JSON.parse(localStorage.getItem('abyss_golden_book_v1') || '[]');
    const bestSurv = localStorage.getItem('abyss_survival_best_v1') || '0';
    const evo = localStorage.getItem('abyss_evo_level_v1') || '1';
    const iqObj = window.calcIQ999 ? window.calcIQ999() : { iq: 117, avg: '2.0' };

    let bar = document.getElementById('cmd-hub-54');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'cmd-hub-54';
      bar.style.cssText = 'max-width:1280px;margin:10px auto 0;background:#0c0a12;border:1px solid #3f1d24;padding:10px 14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;';
      hdr.parentNode.insertBefore(bar, hdr.nextSibling);
    }

    // Скрываем старый разрозненный ряд кнопок в заголовке, чтобы не было дублей
    const oldBox = document.getElementById('btn-radar-999')?.parentNode;
    if (oldBox && oldBox.id !== 'cmd-hub-54') oldBox.style.display = 'none';

    bar.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        <button id="btn-radar-999" class="btn" style="background:#1e1b4b;border-color:#6366f1;" onclick="window.openRadar999()">🕸️ РАДАР (${iqObj.iq} IQ)</button>
        <button id="btn-vocab-999" class="btn" style="background:#500724;border-color:#ec4899;" onclick="window.openVocab999()">📚 СЛОВАРЬ (${vocab.length})</button>
        <button class="btn" style="background:#713f12;border-color:#eab308;" onclick="window.openGoldenBook()">📖 КНИГА (${book.length})</button>
        <button class="btn" style="background:#14532d;border-color:#22c55e;" onclick="window.openRealPrompter()">📱 СУФЛЁР</button>
        <button id="btn-evo-999" class="btn" style="background:#3b0764;border-color:#a855f7;" onclick="window.runAutoEvolution(false)">🧬 ЭВО УР.${evo}</button>
        <button id="btn-boss-999" class="btn" style="background:#450a0a;border-color:#f87171;" onclick="window.startBossHybrid()">💀 БОСС ×3</button>
        <button id="btn-antifail-999" class="btn" style="background:#431407;border-color:#fb923c;" onclick="window.trainWeaknessBug()">🎯 АНТИ-БАГ</button>
        <button id="btn-surv-999" class="btn" style="background:#7c2d12;border-color:#f97316;" onclick="window.startSurvivalRun()">🔥 ВЫЖИВАНИЕ (РЕК: ${bestSurv})</button>
        <button id="btn-backup-999" class="btn" style="background:#1e293b;border-color:#64748b;" title="ЛКМ — скачать бэкап; ПКМ — загрузить" onclick="window.exportBrainBackup()" oncontextmenu="event.preventDefault();window.importBrainBackup()">💾 БЭКАП</button>
      </div>
      <div style="font-size:11px;font-weight:800;padding:4px 8px;border:1px solid ${online?'#22c55e':'#eab308'};color:${online?'#4ade80':'#fde047'};background:#090d0b;">
        ${online ? '🟢 OLLAMA: В СЕТИ' : '🟡 OLLAMA: ОФЛАЙН-РЕЖИМ'}
      </div>
    `;

    // Подсветка самого отстающего навыка в сетке карточек
    const modes = window.M17 || [];
    if (modes.length) {
      let minId = modes[0][0], minVal = 999;
      modes.forEach(m => {
        const v = typeof st.sk[m[0]] === 'number' ? st.sk[m[0]] : 2.0;
        if (v < minVal) { minVal = v; minId = m[0]; }
      });
      document.querySelectorAll('#grid .card').forEach((card, idx) => {
        if (modes[idx] && modes[idx][0] === minId && !card.dataset.taggedWeak) {
          card.dataset.taggedWeak = '1';
          card.style.borderColor = '#fbbf24';
          card.style.boxShadow = '0 0 12px rgba(251,191,36,0.25)';
          const badge = document.createElement('div');
          badge.style.cssText = 'font-size:10px;font-weight:800;color:#fbbf24;margin-bottom:4px;';
          badge.innerText = '🎯 ПРИОРИТЕТ ДНЯ (САМЫЙ СЛАБЫЙ НАВЫК)';
          card.insertBefore(badge, card.firstChild);
        }
      });
    }
  }

  // Подсказка горячих клавиш под полем ввода в арене
  setInterval(() => {
    const inp = document.getElementById('inp');
    if (inp && !document.getElementById('hotkey-hint-54')) {
      const hint = document.createElement('div');
      hint.id = 'hotkey-hint-54';
      hint.style.cssText = 'margin-top:6px;font-size:11px;color:#6b7280;text-align:right;';
      hint.innerText = '⌨️ Горячие клавиши: Enter — Удар | Ctrl+Space — Прогноз | Alt+N — Новая задача | Alt+H — Как думать | Esc — Закрыть окна';
      inp.parentNode.parentNode.appendChild(hint);
    }
  }, 600);

  window.addEventListener('DOMContentLoaded', () => {
    refreshCommandBar();
    setInterval(refreshCommandBar, 5000);
  });
})();
