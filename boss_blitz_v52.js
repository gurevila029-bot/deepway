(function(){
  let blitzOn = false;
  let timerId = null;
  let timeLeft = 25.0;
  const BUG_STATS_KEY = 'abyss_bug_stats_v1';

  function recordBug(label) {
    const st = JSON.parse(localStorage.getItem(BUG_STATS_KEY) || '{}');
    st[label] = (st[label] || 0) + 1;
    localStorage.setItem(BUG_STATS_KEY, JSON.stringify(st));
  }

  function getTopBug() {
    const st = JSON.parse(localStorage.getItem(BUG_STATS_KEY) || '{}');
    const sorted = Object.entries(st).sort((a,b) => b[1] - a[1]);
    return sorted.length ? sorted[0][0] : 'Позиция снизу и оправдания';
  }

  function stopBlitzTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    const bar = document.getElementById('blitz-bar-wrap');
    if (bar) bar.style.display = 'none';
  }

  function startBlitzTimer() {
    stopBlitzTimer();
    if (!blitzOn) return;
    const arena = document.getElementById('arena');
    if (!arena || arena.style.display === 'none') return;

    let wrap = document.getElementById('blitz-bar-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'blitz-bar-wrap';
      wrap.style.cssText = 'margin-top:8px;background:#18181b;border:1px solid #ef4444;padding:5px 8px;';
      wrap.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#fca5a5;"><span>⏱️ БЛИЦ-ДАВЛЕНИЕ (НАГРАДА ×2.5)</span><span id="blitz-sec">25.0с</span></div><div style="height:5px;background:#27272a;margin-top:4px;"><div id="blitz-fill" style="height:100%;width:100%;background:#ef4444;transition:width 0.1s linear;"></div></div>`;
      const sitBox = document.getElementById('as');
      if (sitBox && sitBox.parentNode) sitBox.parentNode.appendChild(wrap);
    }
    wrap.style.display = 'block';
    timeLeft = 25.0;

    timerId = setInterval(() => {
      timeLeft = Math.max(0, timeLeft - 0.1);
      const secEl = document.getElementById('blitz-sec');
      const fillEl = document.getElementById('blitz-fill');
      if (secEl) secEl.innerText = timeLeft.toFixed(1) + 'с';
      if (fillEl) fillEl.style.width = ((timeLeft / 25.0) * 100) + '%';

      if (timeLeft <= 0) {
        stopBlitzTimer();
        const chat = document.getElementById('chat');
        if (chat) {
          chat.innerHTML += `<div style="background:#1c0a0e;border-left:4px solid #ef4444;padding:8px;color:#fca5a5;font-size:12.5px;">⏱️ <b>ВРЕМЯ ВЫШЛО (25.0с):</b> В реальном разговоре пауза затянулась — собеседник перехватил инициативу. Жми «🎲 НОВАЯ ЗАДАЧА» или отвечай быстрее!</div>`;
          chat.scrollTop = chat.scrollHeight;
        }
      }
    }, 100);
  }

  window.toggleBlitzMode = function() {
    blitzOn = !blitzOn;
    const btn = document.getElementById('btn-blitz-999');
    if (btn) {
      btn.innerText = blitzOn ? '⏱️ БЛИЦ 25с: ВКЛ (×2.5)' : '⏱️ БЛИЦ 25с: ВЫКЛ';
      btn.style.background = blitzOn ? '#991b1b' : '#18181b';
    }
    if (blitzOn) startBlitzTimer(); else stopBlitzTimer();
  };

  // Запуск гибридной Босс-Битвы на основе 3 самых слабых навыков игрока
  window.startBossHybrid = async function() {
    const st = JSON.parse(localStorage.getItem('abyss_17_real_v2') || '{"sk":{}}');
    const modes = window.M17 || [];
    const sorted = [...modes].sort((a,b) => (st.sk[a[0]] || 2.0) - (st.sk[b[0]] || 2.0));
    const weak3 = sorted.slice(0, 3);
    const names = weak3.map(x => x[1]).join(' + ');

    const bossMode = [
      weak3[0][0],
      '💀 БОСС-ГИБРИД: ' + weak3.map(x => x[1].replace(/^\d+\.\s*/, '')).join(' × '),
      'Скрещивание 3 отстающих навыков в одном жёстком сценарии',
      'Генерация многослойной Босс-сцены под твои 3 слабых навыка...',
      'Переиграть оппонента, применив сразу 3 принципа: ' + weak3.map(x => x[5]).join(' | '),
      weak3.map(x => x[5]).join(' + ')
    ];

    if (window.openM) window.openM(bossMode);
    const as = document.getElementById('as');
    if (as) as.innerText = '⏳ Qwen2.5 собирает Босс-ловушку под ваши слабые зоны: ' + names + '...';

    if (window.ai) {
      const r = await window.ai('qwen2.5:3b',
        `Создай сложную, реалистичную конфликтную или переговорную ситуацию от 1-го лица, где для победы нужно применить сразу 3 навыка: ${names}. Ответь строго в 2 строках:\nСИТУАЦИЯ: (2-3 жёстких предложения от лица оппонента)\nЦЕЛЬ: (что именно должен сделать игрок)`,
        'Босс-битва', 140
      );
      if (r && as) {
        const ls = r.split('\n').filter(Boolean);
        as.innerText = (ls[0] || r).replace(/^СИТУАЦИЯ:\s*/i, '');
        const ag = document.getElementById('ag');
        if (ag) ag.innerHTML = '🎯 ' + (ls[1] || 'ЦЕЛЬ: Выдержать давление и перехватить управление.');
      }
    }
    if (blitzOn) startBlitzTimer();
  };

  // Прицельная тренировка самого частого логического бага игрока
  window.trainWeaknessBug = async function() {
    const topBug = getTopBug();
    const bugMode = [
      'cld',
      '🎯 АНТИ-БАГ: ' + topBug.split('(')[0].trim(),
      'Прицельная отработка твоей главной речевой уязвимости',
      'Генерация провокации под твой главный баг...',
      'Ответь без единого проявления уязвимости: ' + topBug,
      'ФОРМУЛА: [Холодный факт] + [Отсутствие оправданий/агрессии] + [Точный вопрос]'
    ];
    if (window.openM) window.openM(bugMode);
    if (window.ai) {
      const r = await window.ai('qwen2.5:3b',
        `Создай острую ситуацию-провокацию, которая специально заставляет человека совершить ошибку: "${topBug}". Формат:\nСИТУАЦИЯ: (2 предложения)\nЦЕЛЬ: (1 предложение)`,
        'Ловушка', 120
      );
      if (r) {
        const ls = r.split('\n').filter(Boolean);
        document.getElementById('as').innerText = (ls[0] || r).replace(/^СИТУАЦИЯ:\s*/i, '');
        document.getElementById('ag').innerHTML = '🎯 ' + (ls[1] || 'ЦЕЛЬ: Удержать позицию без этой ошибки.');
      }
    }
    if (blitzOn) startBlitzTimer();
  };

  // Отслеживаем появление багов в чате для статистики и перезапускаем таймер между раундами
  const obs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('div').forEach(d => {
      if (!d.dataset.bugLogged && d.innerText.includes('ДЕТЕКТОР БАГОВ:')) {
        d.dataset.bugLogged = '1';
        const m = d.innerText.match(/ДЕТЕКТОР БАГОВ:\s*([^\n]+)/);
        if (m) recordBug(m[1].trim());
      }
      if (!d.dataset.timerReset && d.innerText.includes('РАУНД') && d.innerText.includes('ВЗЯТ')) {
        d.dataset.timerReset = '1';
        if (blitzOn) startBlitzTimer();
      }
      if (!d.dataset.timerStop && d.innerText.includes('ПОБЕДА В 3-ХОДОВОЙ ДУЭЛИ')) {
        d.dataset.timerStop = '1';
        stopBlitzTimer();
      }
    });
  });

  setInterval(() => {
    // Кнопка Блиц-таймера в арене
    const blindBtn = document.getElementById('btn-blind-999');
    if (blindBtn && !document.getElementById('btn-blitz-999')) {
      const bb = document.createElement('button');
      bb.id = 'btn-blitz-999'; bb.className = 'btn';
      bb.style.cssText = 'background:#18181b;border-color:#ef4444;color:#fca5a5;padding:4px 9px;font-size:10.5px;margin-left:6px;';
      bb.innerText = '⏱️ БЛИЦ 25с: ВЫКЛ';
      bb.onclick = () => window.toggleBlitzMode();
      blindBtn.parentNode.appendChild(bb);
    }

    // Кнопки Босс-Битвы и Анти-Бага в лобби
    const evoBtn = document.getElementById('btn-evo-999');
    if (evoBtn && !document.getElementById('btn-boss-999')) {
      const bossB = document.createElement('button');
      bossB.id = 'btn-boss-999'; bossB.className = 'btn';
      bossB.style.cssText = 'background:#450a0a;border-color:#f87171;color:#fecaca;';
      bossB.innerText = '💀 БОСС-БИТВА (×3)';
      bossB.onclick = () => window.startBossHybrid();

      const bugB = document.createElement('button');
      bugB.id = 'btn-antifail-999'; bugB.className = 'btn';
      bugB.style.cssText = 'background:#431407;border-color:#fb923c;color:#fed7aa;';
      bugB.innerText = '🎯 АНТИ-БАГ';
      bugB.onclick = () => window.trainWeaknessBug();

      evoBtn.parentNode.insertBefore(bossB, evoBtn.nextSibling);
      bossB.parentNode.insertBefore(bugB, bossB.nextSibling);
    }
  }, 450);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) obs.observe(ch, { childList: true, subtree: true });
  });
})();
