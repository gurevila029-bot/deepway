(function(){
  let resistance = 85;
  let motiveText = 'Проверка границ и попытка удержать контроль';

  function renderOpponentHud() {
    const arena = document.getElementById('arena');
    if (!arena || arena.style.display === 'none') return;
    let hud = document.getElementById('omega-motive-hud');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'omega-motive-hud';
      hud.style.cssText = 'margin-top:8px;background:#0c0a14;border:1px solid #4c1d95;padding:8px 12px;font-size:12px;';
      const ag = document.getElementById('ag');
      if (ag && ag.parentNode) ag.parentNode.appendChild(hud);
    }
    const col = resistance > 60 ? '#ef4444' : resistance > 30 ? '#f59e0b' : '#22c55e';
    hud.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="color:#c4b5fd;">🧭 <b>СКРЫТЫЙ МОТИВ ОППОНЕНТА:</b> <span id="om-motive-txt" style="color:#f3f4f6;">${motiveText}</span></span>
        <span style="font-weight:800;color:${col};">СОПРОТИВЛЕНИЕ: ${resistance}%</span>
      </div>
      <div style="height:6px;background:#1e1b4b;border-radius:3px;overflow:hidden;">
        <div style="height:100%;width:${resistance}%;background:${col};transition:width 0.35s ease;"></div>
      </div>
    `;
  }

  // Генерация нового 5-шагового Омега-квеста через Qwen2.5-3B
  window.startDynamicOmegaQuest = async function() {
    const modeObj = ['met', '🌀 ОМЕГА-КВЕСТ (ДИНАМИЧЕСКИЙ)', 'Ветвящаяся 5-ходовая кризисная дуэль', 'Генерация уникальной кризисной ситуации...', 'Перехватить инициативу и снизить сопротивление оппонента до 0%', 'ФОРМУЛА: [Холодный факт] + [Ярлык на мотив] + [Условие или вопрос «Как?»]'];
    if (window.openM) window.openM(modeObj);
    resistance = 90;
    motiveText = 'Анализ скрытого намерения...';
    renderOpponentHud();

    const as = document.getElementById('as');
    if (as) as.innerText = '⏳ Qwen2.5-3B моделирует нестандартную кризисную сцену...';

    if (window.ai) {
      const r = await window.ai('qwen2.5:3b',
        'Придумай сложную, реалистичную конфликтную или переговорную сцену от 1-го лица (деньги, власть, отношения, скрытый обман). Ответь строго в 3 строках:\nСИТУАЦИЯ: (2-3 жёстких предложения)\nЦЕЛЬ: (что должен сделать игрок)\nМОТИВ: (скрытый страх или цель оппонента в 5 словах)',
        'Омега-сценарий', 160
      );
      if (r) {
        const ls = r.split('\n').filter(Boolean);
        if (as) as.innerText = (ls[0] || r).replace(/^СИТУАЦИЯ:\s*/i, '');
        const ag = document.getElementById('ag');
        if (ag) ag.innerHTML = '🎯 ' + (ls[1] || 'ЦЕЛЬ: Снизить сопротивление оппонента до нуля.');
        const mLine = ls.find(l => l.toUpperCase().startsWith('МОТИВ:'));
        motiveText = mLine ? mLine.replace(/^МОТИВ:\s*/i, '') : 'Давление ради односторонней выгоды';
        renderOpponentHud();
      }
    }
  };

  // Сборка и скачивание персонального боевого плейбука в HTML
  window.exportBattlePlaybook = function() {
    const book = JSON.parse(localStorage.getItem('abyss_golden_book_v1') || '[]');
    const vocab = JSON.parse(localStorage.getItem('abyss_vocab_999') || '[]');
    const bugs = JSON.parse(localStorage.getItem('abyss_bug_stats_v1') || '{}');
    const iqObj = window.calcIQ999 ? window.calcIQ999() : { iq: 120, avg: '2.5' };

    const htmlDoc = `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>Боевой Плейбук 999 IQ</title>
    <style>body{background:#09090b;color:#f4f4f5;font-family:Segoe UI,sans-serif;padding:30px;max-width:900px;margin:0 auto;line-height:1.5}h1,h2{color:#ef4444;border-bottom:1px solid #3f3f46;padding-bottom:6px}.card{background:#18181b;border-left:4px solid #22c55e;padding:12px;margin-bottom:10px}.voc{background:#18181b;border-left:4px solid #ec4899;padding:10px;margin-bottom:8px}</style></head><body>
    <h1>⚡ ПЕРСОНАЛЬНЫЙ БОЕВОЙ ПЛЕЙБУК // ИНДЕКС ${iqObj.iq} / 999 IQ</h1>
    <p>Дата сборки: ${new Date().toLocaleString('ru-RU')} | Средняя прокачка навыков: <b>${iqObj.avg}%</b></p>
    <h2>1. ЗОЛОТАЯ КНИГА ТВОИХ ЛУЧШИХ РЕШЕНИЙ (${book.length})</h2>
    ${book.length ? book.map(b => `<div class="card"><b>[${b.mode}]</b><br><i>Ситуация:</i> ${b.sit}<br><b>Твой ход:</b> ${b.move}</div>`).join('') : '<p>Пока нет записей.</p>'}
    <h2>2. СЛОВАРЬ СИЛЬНЫХ ОБОРОТОВ (${vocab.length})</h2>
    ${vocab.length ? vocab.map(v => `<div class="voc">${v}</div>`).join('') : '<p>Пока нет записей.</p>'}
    <h2>3. КАРТА ВЫЯВЛЕННЫХ РЕЧЕВЫХ БАГОВ</h2>
    <pre style="background:#18181b;padding:12px;">${JSON.stringify(bugs, null, 2)}</pre>
    </body></html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `PLAYBOOK_999IQ_${new Date().toISOString().slice(0,10)}.html`;
    a.click();
  };

  // Сброс сопротивления при открытии новой задачи
  const origOpen = window.openM;
  if (typeof origOpen === 'function') {
    window.openM = function(m) {
      resistance = 85;
      motiveText = 'Оценка твоей уверенности и проверка границ';
      origOpen(m);
      setTimeout(renderOpponentHud, 60);
    };
  }

  // Динамическое изменение сопротивления оппонента по итогам каждого хода
  const omObs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('div[id^="m"]').forEach(box => {
      if (!box.dataset.omDone && box.innerText.includes('ОЦЕНКА:')) {
        box.dataset.omDone = '1';
        const mSc = box.innerText.match(/ОЦЕНКА:\s*(\d+(?:[.,]\d+)?)/i);
        const sc = mSc ? parseFloat(mSc[1].replace(',', '.')) : 5.0;
        if (sc >= 7.0) {
          resistance = Math.max(0, resistance - 35);
          motiveText = resistance === 0 ? 'Капитуляция: инициатива полностью у тебя' : 'Потеря уверенности, поиск компромисса';
        } else if (sc >= 5.5) {
          resistance = Math.max(10, resistance - 15);
          motiveText = 'Осторожное отступление, проверка условий';
        } else {
          resistance = Math.min(100, resistance + 12);
          motiveText = 'Перехват инициативы и усиление давления';
        }
        renderOpponentHud();
      }
    });
  });

  setInterval(() => {
    const hub = document.getElementById('cmd-hub-54');
    if (hub && !document.getElementById('btn-omega-999')) {
      const leftGrp = hub.querySelector('div');
      if (leftGrp) {
        const ob = document.createElement('button');
        ob.id = 'btn-omega-999'; ob.className = 'btn';
        ob.style.cssText = 'background:#2e1065;border-color:#8b5cf6;color:#ede9fe;';
        ob.innerText = '🌀 ОМЕГА-КВЕСТ';
        ob.onclick = () => window.startDynamicOmegaQuest();

        const pb = document.createElement('button');
        pb.id = 'btn-playbook-999'; pb.className = 'btn';
        pb.style.cssText = 'background:#064e3b;border-color:#10b981;color:#d1fae5;';
        pb.innerText = '📜 ПЛЕЙБУК';
        pb.title = 'Скачать готовую HTML-шпаргалку со всеми твоими лучшими ходами и словарём';
        pb.onclick = () => window.exportBattlePlaybook();

        leftGrp.appendChild(ob);
        leftGrp.appendChild(pb);
      }
    }
  }, 500);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) omObs.observe(ch, { childList: true, subtree: true });
  });
})();
  window.exportBattlePlaybook = function() {
    const book = JSON.parse(localStorage.getItem('abyss_golden_book_v1') || '[]');
    const vocab = JSON.parse(localStorage.getItem('abyss_vocab_999') || '[]');
    const bugs = JSON.parse(localStorage.getItem('abyss_bug_stats_v1') || '{}');
    const iqObj = window.calcIQ999 ? window.calcIQ999() : { iq: 120, avg: '2.5' };

    const htmlDoc = `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>Боевой Плейбук 999 IQ</title>
    <style>body{background:#09090b;color:#f4f4f5;font-family:Segoe UI,sans-serif;padding:30px;max-width:900px;margin:0 auto;line-height:1.5}h1,h2{color:#ef4444;border-bottom:1px solid #3f3f46;padding-bottom:6px}.card{background:#18181b;border-left:4px solid #22c55e;padding:12px;margin-bottom:10px}.voc{background:#18181b;border-left:4px solid #ec4899;padding:10px;margin-bottom:8px}</style></head><body>
    <h1>⚡ ПЕРСОНАЛЬНЫЙ БОЕВОЙ ПЛЕЙБУК // ИНДЕКС ${iqObj.iq} / 999 IQ</h1>
    <p>Дата сборки: ${new Date().toLocaleString('ru-RU')} | Средняя прокачка навыков: <b>${iqObj.avg}%</b></p>
    <h2>1. ЗОЛОТАЯ КНИГА ЛУЧШИХ РЕШЕНИЙ (${book.length})</h2>
    ${book.length ? book.map(b => `<div class="card"><b>[${b.mode}]</b><br><i>Ситуация:</i> ${b.sit}<br><b>Твой ход:</b> ${b.move}</div>`).join('') : '<p>Пока нет записей.</p>'}
    <h2>2. СЛОВАРЬ СИЛЬНЫХ ОБОРОТОВ (${vocab.length})</h2>
    ${vocab.length ? vocab.map(v => `<div class="voc">${v}</div>`).join('') : '<p>Пока нет записей.</p>'}
    <h2>3. КАРТА РЕЧЕВЫХ УЯЗВИМОСТЕЙ</h2>
    <pre style="background:#18181b;padding:12px;">${JSON.stringify(bugs, null, 2)}</pre>
    </body></html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `PLAYBOOK_999IQ_${new Date().toISOString().slice(0,10)}.html`;
    a.click();
  };

  const origOpen = window.openM;
  if (typeof origOpen === 'function') {
    window.openM = function(m) {
      resistance = 85;
      motiveText = 'Оценка твоей уверенности и проверка границ';
      origOpen(m);
      setTimeout(renderOpponentHud, 60);
    };
  }

  const omObs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('div[id^="m"]').forEach(box => {
      if (!box.dataset.omDone && box.innerText.includes('ОЦЕНКА:')) {
        box.dataset.omDone = '1';
        const mSc = box.innerText.match(/ОЦЕНКА:\s*(\d+(?:[.,]\d+)?)/i);
        const sc = mSc ? parseFloat(mSc[1].replace(',', '.')) : 5.0;
        if (sc >= 7.0) {
          resistance = Math.max(0, resistance - 35);
          motiveText = resistance === 0 ? 'Капитуляция: инициатива полностью у тебя' : 'Потеря уверенности, поиск компромисса';
        } else if (sc >= 5.5) {
          resistance = Math.max(10, resistance - 15);
          motiveText = 'Осторожное отступление, проверка условий';
        } else {
          resistance = Math.min(100, resistance + 12);
          motiveText = 'Перехват инициативы и усиление давления';
        }
        renderOpponentHud();
      }
    });
  });

  setInterval(() => {
    const hub = document.getElementById('cmd-hub-54');
    if (hub && !document.getElementById('btn-omega-999')) {
      const leftGrp = hub.querySelector('div');
      if (leftGrp) {
        const ob = document.createElement('button');
        ob.id = 'btn-omega-999'; ob.className = 'btn';
        ob.style.cssText = 'background:#2e1065;border-color:#8b5cf6;color:#ede9fe;';
        ob.innerText = '🌀 ОМЕГА-КВЕСТ';
        ob.onclick = () => window.startDynamicOmegaQuest();

        const pb = document.createElement('button');
        pb.id = 'btn-playbook-999'; pb.className = 'btn';
        pb.style.cssText = 'background:#064e3b;border-color:#10b981;color:#d1fae5;';
        pb.innerText = '📜 ПЛЕЙБУК';
        pb.onclick = () => window.exportBattlePlaybook();

        leftGrp.appendChild(ob);
        leftGrp.appendChild(pb);
      }
    }
  }, 500);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) omObs.observe(ch, { childList: true, subtree: true });
  });
})();
