  // Прицельный Омега-Квест: бьёт сразу в самый слабый навык + главный речевой баг игрока
  window.startDynamicOmegaQuest = async function() {
    const sk = JSON.parse(localStorage.getItem('abyss_17_real_v2') || '{"sk":{}}').sk || {};
    const modes = window.M17 || [];
    const weakest = [...modes].sort((a,b) => (sk[a[0]] || 2.0) - (sk[b[0]] || 2.0))[0] || ['met','7. Мета-позиция','','','',''];
    const bugs = JSON.parse(localStorage.getItem('abyss_bug_stats_v1') || '{}');
    const topBug = Object.entries(bugs).sort((a,b) => b[1] - a[1])[0]?.[0] || 'оправдания и потеря позиции';

    const modeObj = [weakest[0], '🌀 ОМЕГА-КВЕСТ ×5: ' + weakest[1].replace(/^\d+\.\s*/,''), 'Прицельный удар по слабому навыку и главному багу', 'Моделирование ловушки...', `Победить через ${weakest[1]}, не допустив ошибку: ${topBug}`, weakest[5] || ''];
    if (window.openM) window.openM(modeObj);
    resistance = 95;
    motiveText = 'Провокация на твою уязвимость: ' + topBug.split('(')[0].trim();
    window.renderOmegaHud58();

    const as = document.getElementById('as');
    if (as) as.innerText = `⏳ Qwen2.5 строит ловушку под твой слабый навык (${weakest[1]}) и баг (${topBug.split('(')[0]})...`;

    if (window.ai) {
      const r = await window.ai('qwen2.5:3b',
        `Создай жёсткую жизненную провокацию от 1-го лица, которая проверяет навык "${weakest[1]}" и специально провоцирует игрока на ошибку "${topBug}". Формат строго:\nСИТУАЦИЯ: (2-3 предложения)\nЦЕЛЬ: (1 предложение)\nМОТИВ: (скрытый мотив оппонента в 5 словах)`,
        'Омега-ловушка', 160
      );
      if (r && as) {
        const ls = r.split('\n').filter(Boolean);
        as.innerText = (ls[0] || r).replace(/^СИТУАЦИЯ:\s*/i, '');
        const ag = document.getElementById('ag');
        if (ag) ag.innerHTML = '🎯 ' + (ls[1] || 'ЦЕЛЬ: Обнулить сопротивление без ошибок.');
        const mLine = ls.find(l => l.toUpperCase().startsWith('МОТИВ:'));
        motiveText = mLine ? mLine.replace(/^МОТИВ:\s*/i, '') : motiveText;
        window.renderOmegaHud58();
      }
    }
  };

  // Интерактивный Плейбук с мгновенным поиском в окне + скачивание HTML
  const origExport = window.exportBattlePlaybook;
  window.exportBattlePlaybook = function() {
    let m = document.getElementById('modal-playbook-58');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-playbook-58';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(5,5,8,0.98);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas;';
      document.body.appendChild(m);
    }
    const book = JSON.parse(localStorage.getItem('abyss_golden_book_v1') || '[]');
    const vocab = JSON.parse(localStorage.getItem('abyss_vocab_999') || '[]');
    const iqObj = window.calcIQ999 ? window.calcIQ999() : { iq: 120, avg: '2.5' };

    m.innerHTML = `<div style="max-width:920px;margin:0 auto;border:1px solid #10b981;background:#090d0c;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #065f46;padding-bottom:10px;gap:8px;flex-wrap:wrap;">
        <b style="color:#34d399;font-size:17px;">📜 ЖИВОЙ БОЕВОЙ ПЛЕЙБУК // ${iqObj.iq} / 999 IQ</b>
        <div style="display:flex;gap:8px;">
          <button class="btn" style="background:#065f46;border-color:#10b981;" id="pb-dl-html">💾 СКАЧАТЬ ФАЙЛ HTML</button>
          <button class="btn" onclick="document.getElementById('modal-playbook-58').style.display='none'">✕ ЗАКРЫТЬ</button>
        </div>
      </div>
      <input id="pb-search" placeholder="🔍 Поиск по ситуациям, лучшим ходам и словарю..." style="width:100%;box-sizing:border-box;margin:10px 0;background:#050807;border:1px solid #10b981;color:#fff;padding:10px;font-size:13.5px;">
      <div id="pb-list" style="display:flex;flex-direction:column;gap:8px;"></div>
    </div>`;
    m.style.display = 'block';

    document.getElementById('pb-dl-html').onclick = () => { if (origExport) origExport(); };

    function renderList(q = '') {
      const low = q.toLowerCase();
      const bItems = book.filter(b => (b.sit + b.move + b.mode).toLowerCase().includes(low)).map(b =>
        `<div style="background:#0f1714;border-left:4px solid #22c55e;padding:10px;"><div style="font-size:11px;color:#4ade80;">🏆 ${b.mode}</div><div style="font-size:12px;color:#9ca3af;">${b.sit}</div><div style="font-size:13.5px;margin-top:4px;"><b>Ход:</b> ${b.move}</div></div>`
      );
      const vItems = vocab.filter(v => v.toLowerCase().includes(low)).map(v =>
        `<div style="background:#160b14;border-left:4px solid #ec4899;padding:9px;font-size:13px;">📚 ${v}</div>`
      );
      document.getElementById('pb-list').innerHTML = [...bItems, ...vItems].join('') || '<div style="color:#9ca3af;">Ничего не найдено или база пока пуста.</div>';
    }
    renderList();
    document.getElementById('pb-search').oninput = e => renderList(e.target.value);
  };

  // Наблюдатель за чатом: обновляет фазу сопротивления и добавляет кнопку Перековки на забагованные ходы
  const nxObs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;

    chat.querySelectorAll('div[style*="text-align:right"]').forEach(uBox => {
      if (!uBox.dataset.reforgeChecked && uBox.innerText.includes('ДЕТЕКТОР БАГОВ:')) {
        uBox.dataset.reforgeChecked = '1';
        const badTxt = uBox.innerText.replace(/^РАУНД \d+ ИЗ 3\s*/, '').replace(/^\[ТЫ\]:\s*/, '').split('\n')[0];
        const sitTxt = (document.getElementById('as') || {}).innerText || '';
        const rb = document.createElement('button');
        rb.className = 'btn';
        rb.style.cssText = 'margin-top:5px;background:#0c4a6e;border-color:#38bdf8;color:#e0f2fe;font-size:10.5px;padding:3px 9px;';
        rb.innerText = '🪄 ПЕРЕКОВАТЬ ХОД В 999 IQ';
        rb.onclick = () => window.reforgeMove999(rb, badTxt, sitTxt);
        uBox.appendChild(rb);
      }
    });

    chat.querySelectorAll('div[id^="m"]').forEach(box => {
      if (!box.dataset.nxDone && box.innerText.includes('ОЦЕНКА:')) {
        box.dataset.nxDone = '1';
        const mSc = box.innerText.match(/ОЦЕНКА:\s*(\d+(?:[.,]\d+)?)/i);
        const sc = mSc ? parseFloat(mSc[1].replace(',', '.')) : 5.0;
        if (sc >= 7.0) {
          resistance = Math.max(0, resistance - 35);
          motiveText = resistance === 0 ? 'Капитуляция: инициатива полностью у тебя' : 'Защита пробита, поиск компромисса';
        } else if (sc >= 5.5) {
          resistance = Math.max(10, resistance - 15);
          motiveText = 'Осторожное отступление, проверка условий';
        } else {
          resistance = Math.min(100, resistance + 15);
          motiveText = 'Усиление давления на твою уязвимость';
        }
        window.renderOmegaHud58();
      }
    });
  });

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) nxObs.observe(ch, { childList: true, subtree: true });
    setInterval(window.renderOmegaHud58, 700);
  });
})();
