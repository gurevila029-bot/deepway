if(location.search.includes('resetEvo'))localStorage.setItem('abyss_evo_level_v1','1');
(function(){
  const BOOK_KEY = 'abyss_golden_book_v1';
  let moveStartTime = Date.now();

  window.calcIQ999 = function() {
    const st = JSON.parse(localStorage.getItem('abyss_17_real_v2') || '{"sk":{}}');
    const modes = window.M17 || [];
    let sum = 0;
    modes.forEach(m => { sum += (typeof st.sk[m[0]] === 'number' ? st.sk[m[0]] : 2.0); });
    const avg = modes.length ? (sum / modes.length) : 2.0;
    const book = JSON.parse(localStorage.getItem(BOOK_KEY) || '[]');
    const iq = Math.min(999, Math.round(100 + avg * 8.5 + Math.min(49, book.length * 2)));
    return { iq, avg: avg.toFixed(1), st, bookCount: book.length };
  };

  window.saveGoldenMove = function(modeName, sit, userMove, aiReview) {
    const book = JSON.parse(localStorage.getItem(BOOK_KEY) || '[]');
    book.unshift({ date: new Date().toLocaleString('ru-RU'), mode: modeName, sit, move: userMove, review: aiReview });
    if (book.length > 100) book.pop();
    localStorage.setItem(BOOK_KEY, JSON.stringify(book));
  };

  window.openRadar999 = function() {
    let m = document.getElementById('modal-radar-999');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-radar-999';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(5,5,8,0.97);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas;';
      document.body.appendChild(m);
    }
    const { iq, avg, st, bookCount } = window.calcIQ999();
    const modes = window.M17 || [];
    const cx = 210, cy = 210, rMax = 155, n = modes.length || 17;
    let pts = [], web = '', labels = '';
    modes.forEach((item, i) => {
      const ang = (Math.PI * 2 * i / n) - Math.PI / 2;
      const val = typeof st.sk[item[0]] === 'number' ? st.sk[item[0]] : 2.0;
      const r = (Math.max(8, val) / 100) * rMax;
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
      const lx = cx + (rMax + 24) * Math.cos(ang), ly = cy + (rMax + 24) * Math.sin(ang);
      web += `<line x1="${cx}" y1="${cy}" x2="${(cx + rMax * Math.cos(ang)).toFixed(1)}" y2="${(cy + rMax * Math.sin(ang)).toFixed(1)}" stroke="#27272a" stroke-width="1"/>`;
      labels += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#9ca3af" font-size="9.5" text-anchor="middle" dominant-baseline="middle">${i+1}</text>`;
    });
    const rings = [0.25, 0.5, 0.75, 1].map(k => `<circle cx="${cx}" cy="${cy}" r="${rMax*k}" fill="none" stroke="#1f2937" stroke-dasharray="3,3"/>`).join('');
    m.innerHTML = `<div style="max-width:860px;margin:0 auto;border:1px solid #ef4444;background:#0b0a10;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #7f1d1d;padding-bottom:10px;">
        <b style="color:#ef4444;font-size:17px;">🕸️ РАДАР 17 КОГНИТИВНЫХ ОСЕЙ // ИНДЕКС АРХИТЕКТОРА</b>
        <button class="btn" onclick="document.getElementById('modal-radar-999').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:center;margin-top:14px;">
        <svg width="420" height="420" style="background:#060609;border:1px solid #27272a;border-radius:8px;">${rings}${web}<polygon points="${pts.join(' ')}" fill="rgba(239,68,68,0.28)" stroke="#ef4444" stroke-width="2.5"/>${labels}</svg>
        <div style="flex:1;min-width:260px;display:flex;flex-direction:column;gap:10px;">
          <div style="background:#130d12;border-left:4px solid #ef4444;padding:12px;"><div style="font-size:11px;color:#9ca3af;">ТЕКУЩИЙ ИНДЕКС ИНТЕЛЛЕКТА</div><div style="font-size:32px;font-weight:900;color:#ef4444;">${iq} <span style="font-size:14px;color:#fbbf24;">/ 999 IQ</span></div></div>
          <div style="background:#0d1520;border-left:4px solid #3b82f6;padding:12px;"><div style="font-size:11px;color:#9ca3af;">СРЕДНЯЯ ПРОКАЧКА 17 НАВЫКОВ</div><div style="font-size:22px;font-weight:800;color:#60a5fa;">${avg}%</div></div>
          <div style="background:#0d1a14;border-left:4px solid #22c55e;padding:12px;"><div style="font-size:11px;color:#9ca3af;">СИЛЬНЫХ ХОДОВ В ЗОЛОТОЙ КНИГЕ</div><div style="font-size:22px;font-weight:800;color:#4ade80;">${bookCount}</div></div>
        </div>
      </div>
    </div>`;
    m.style.display = 'block';
  };
  window.openGoldenBook = function() {
    let m = document.getElementById('modal-gbook');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-gbook';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(5,5,8,0.97);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas;';
      document.body.appendChild(m);
    }
    const book = JSON.parse(localStorage.getItem(BOOK_KEY) || '[]');
    const list = book.length ? book.map((b, i) => `
      <div style="background:#0f0d14;border:1px solid #3f3f46;border-left:4px solid #eab308;padding:12px;margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#fbbf24;"><b>${b.mode}</b><span>${b.date}</span></div>
        <div style="font-size:12px;color:#9ca3af;margin:4px 0;">Ситуация: ${b.sit}</div>
        <div style="font-size:13.5px;color:#fff;background:#18181b;padding:8px;margin:6px 0;"><b>Твой ход:</b> ${b.move}</div>
        <div style="font-size:12px;color:#a7f3d0;">${b.review.replace(/\n/g,'<br>')}</div>
        <button class="btn" style="margin-top:6px;background:#1e1b4b;border-color:#818cf8;" onclick="navigator.clipboard.writeText(decodeURIComponent('${encodeURIComponent(b.move)}'));this.innerText='✔ СКОПИРОВАНО'">📋 КОПИРОВАТЬ ХОД</button>
      </div>`).join('') : '<div style="color:#9ca3af;padding:20px;">Пока пусто. Набери ≥7.5/10 в любом режиме, и твой ход автоматически попадёт в Золотую Книгу!</div>';

    m.innerHTML = `<div style="max-width:860px;margin:0 auto;border:1px solid #eab308;background:#0b0a10;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #854d0e;padding-bottom:10px;margin-bottom:12px;">
        <b style="color:#fbbf24;font-size:17px;">📖 ЗОЛОТАЯ КНИГА РЕШЕНИЙ (${book.length})</b>
        <button class="btn" onclick="document.getElementById('modal-gbook').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>${list}</div>`;
    m.style.display = 'block';
  };

  window.openRealPrompter = function() {
    let m = document.getElementById('modal-prompter');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-prompter';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(5,5,8,0.97);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas;';
      document.body.appendChild(m);
    }
    m.innerHTML = `<div style="max-width:860px;margin:0 auto;border:1px solid #22c55e;background:#0b0a10;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #166534;padding-bottom:10px;">
        <b style="color:#4ade80;font-size:17px;">📱 ЖИВОЙ СУФЛЁР ДЛЯ РЕАЛЬНОЙ ЖИЗНИ (QWEN2.5)</b>
        <button class="btn" onclick="document.getElementById('modal-prompter').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>
      <div style="margin-top:12px;font-size:12.5px;color:#9ca3af;">Вставь реальное сообщение из телефона (от девушки, заказчика, начальника или в споре):</div>
      <textarea id="pr-msg" rows="3" placeholder="Например: Она написала «Ой, не знаю, я на этой неделе вся в делах...» или Клиент: «Скинь цену на 30%»" style="width:100%;box-sizing:border-box;margin-top:6px;background:#111016;border:1px solid #22c55e;color:#fff;padding:10px;font-size:14px;"></textarea>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <input id="pr-goal" placeholder="Твоя цель (например: вытащить на кофе / удержать цену)" style="flex:1;background:#111016;border:1px solid #3f3f46;color:#fff;padding:9px;font-size:13px;">
        <button class="btn" style="background:#15803d;border-color:#22c55e;" id="pr-run">⚡ ДАТЬ 3 ОТВЕТА 999 IQ</button>
      </div>
      <div id="pr-out" style="margin-top:12px;display:flex;flex-direction:column;gap:8px;"></div>
    </div>`;
    m.style.display = 'block';

    document.getElementById('pr-run').onclick = async () => {
      const msg = document.getElementById('pr-msg').value.trim();
      const goal = document.getElementById('pr-goal').value.trim() || 'Перехватить инициативу без оправданий и добиться своего';
      const out = document.getElementById('pr-out');
      if (!msg) return;
      out.innerHTML = '<div style="color:#4ade80;">⚡ Qwen2.5-3B рассчитывает 3 точных ответа...</div>';
      const sys = `Ты гроссмейстер переговоров и психологии (999 IQ). Сообщение от собеседника: "${msg}". Цель: "${goal}". Дай ровно 3 готовых коротких сообщения для отправки (без воды и пояснений, каждое с новой строки):\n1) ЛЁГКИЙ С ЮМОРОМ: ...\n2) УВЕРЕННЫЕ ГРАНИЦЫ: ...\n3) ХОД 999 IQ (СДВИГ РАМКИ): ...`;
      const res = await window.ai('qwen2.5:3b', sys, msg, 220);
      if (!res) { out.innerHTML = '<div style="color:#ef4444;">Проверь, запущена ли служба Ollama.</div>'; return; }
      const lines = res.split('\n').map(x => x.trim()).filter(Boolean);
      out.innerHTML = lines.map(line => {
        const clean = line.replace(/^\d+\)\s*[^:]+:\s*/i, '').replace(/^[«"]|[»"]$/g, '');
        return `<div style="background:#0f1714;border:1px solid #166534;padding:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <span style="font-size:13.5px;">${line}</span>
          <button class="btn" style="white-space:nowrap;background:#1e1b4b;border-color:#818cf8;" onclick="navigator.clipboard.writeText(decodeURIComponent('${encodeURIComponent(clean)}'));this.innerText='✔'">📋 КОПИРОВАТЬ</button>
        </div>`;
      }).join('');
    };
  };
  // Встраиваем кнопки в шапку главного лобби и отслеживаем скорость + автосохранение в Золотую Книгу
  setInterval(() => {
    const hdr = document.querySelector('#lobby .hdr');
    if (hdr && !document.getElementById('btn-radar-999')) {
      const box = document.createElement('div');
      box.style.cssText = 'display:flex;gap:7px;flex-wrap:wrap;';
      box.innerHTML = `
        <button id="btn-radar-999" class="btn" style="background:#1e1b4b;border-color:#6366f1;" onclick="window.openRadar999()">🕸️ РАДАР & IQ</button>
        <button class="btn" style="background:#713f12;border-color:#eab308;" onclick="window.openGoldenBook()">📖 ЗОЛОТАЯ КНИГА</button>
        <button class="btn" style="background:#14532d;border-color:#22c55e;" onclick="window.openRealPrompter()">📱 ЖИВОЙ СУФЛЁР</button>
        <button class="btn" onclick="location.href='index.html'">← В МЕНЮ</button>
      `;
      const oldBack = hdr.querySelector('button');
      if (oldBack) oldBack.replaceWith(box);
    }
    const avgEl = document.getElementById('avg');
    if (avgEl && !avgEl.dataset.iqBound) {
      const { iq, avg } = window.calcIQ999();
      avgEl.innerHTML = `СРЕДНИЙ УРОВЕНЬ: <b>${avg}%</b> | ИНДЕКС: <b style="color:#fbbf24">${iq} / 999 IQ</b>`;
    }
  }, 400);

  // Отслеживаем появление новых оценок в чате для таймера скорости и Золотой Книги
  const obs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    const msgs = chat.querySelectorAll('div[id^="m"]');
    const last = msgs[msgs.length - 1];
    if (last && !last.dataset.saved999 && last.innerText.includes('ОЦЕНКА:')) {
      last.dataset.saved999 = '1';
      const sec = ((Date.now() - moveStartTime) / 1000).toFixed(1);
      moveStartTime = Date.now();
      const speedBadge = document.createElement('div');
      speedBadge.style.cssText = 'font-size:11px;color:#38bdf8;margin-top:3px;';
      speedBadge.innerText = `⏱️ Время реакции: ${sec} сек ${sec < 15 ? '(Молниеносно!)' : ''}`;
      last.appendChild(speedBadge);

      const mSc = last.innerText.match(/ОЦЕНКА:\s*(\d+(?:[.,]\d+)?)/i);
      const sc = mSc ? parseFloat(mSc[1].replace(',', '.')) : 0;
      if (sc >= 7.5) {
        const userDivs = chat.querySelectorAll('div[style*="text-align:right"]');
        const lastUser = userDivs[userDivs.length - 1];
        const moveTxt = lastUser ? lastUser.innerText.replace(/^\[ТЫ\]:\s*/, '') : '';
        const modeTitle = (document.getElementById('at') || {}).innerText || 'Режим 999 IQ';
        const sitTxt = (document.getElementById('as') || {}).innerText || '';
        window.saveGoldenMove(modeTitle, sitTxt, moveTxt, last.innerText);
      }
    }
  });
  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) obs.observe(ch, { childList: true, subtree: true });
    const inp = document.getElementById('inp');
    if (inp) inp.addEventListener('focus', () => { moveStartTime = Date.now(); });
  });
})();

(function(){
  const V_KEY = 'abyss_vocab_999';
  window.openVocab999 = function() {
    let m = document.getElementById('modal-vocab-999');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-vocab-999';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(5,5,8,0.97);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas;';
      document.body.appendChild(m);
    }
    const list = JSON.parse(localStorage.getItem(V_KEY) || '[]');
    const items = list.length ? list.map(w => `<div style="background:#0f0d14;border-left:4px solid #ec4899;padding:10px;margin-bottom:8px;font-size:13.5px;">${w}</div>`).join('') : '<div style="color:#9ca3af;">Пока пусто. Отправь любой ответ в тренажёре — ИИ автоматически пополнит твой словарь сильными оборотами!</div>';
    m.innerHTML = `<div style="max-width:860px;margin:0 auto;border:1px solid #ec4899;background:#0b0a10;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #831843;padding-bottom:10px;margin-bottom:12px;">
        <b style="color:#f472b6;font-size:17px;">📚 КОПИЛКА СЛОВАРНОГО ЗАПАСА 999 IQ (${list.length})</b>
        <button class="btn" onclick="document.getElementById('modal-vocab-999').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>${items}</div>`;
    m.style.display = 'block';
  };

  setInterval(() => {
    const radarBtn = document.getElementById('btn-radar-999');
    if (radarBtn && !document.getElementById('btn-vocab-999')) {
      const vb = document.createElement('button');
      vb.id = 'btn-vocab-999'; vb.className = 'btn';
      vb.style.cssText = 'background:#500724;border-color:#ec4899;';
      vb.innerText = '📚 МОЙ СЛОВАРЬ';
      vb.onclick = () => window.openVocab999();
      radarBtn.parentNode.insertBefore(vb, radarBtn.nextSibling);
    }
    document.querySelectorAll('#chat div').forEach(div => {
      if (!div.dataset.vSaved && div.innerText.includes('СЛОВАРНЫЙ ЗАПАС:')) {
        div.dataset.vSaved = '1';
        const line = div.innerText.split('\n').find(l => l.includes('СЛОВАРНЫЙ ЗАПАС:'));
        if (line) {
          const arr = JSON.parse(localStorage.getItem(V_KEY) || '[]');
          const clean = line.replace(/^.*СЛОВАРНЫЙ ЗАПАС:\s*/, '').trim();
          if (clean && !arr.includes(clean)) {
            arr.unshift(clean);
            if (arr.length > 150) arr.pop();
            localStorage.setItem(V_KEY, JSON.stringify(arr));
          }
        }
      }
    });
  }, 500);
})();

(function(){
  const EVO_KEY = 'abyss_evo_level_v1';
  const STREAK_KEY = 'abyss_win_streak_v1';
  let evoBusy = false;

  const CONSTRAINTS = [
    'Ограничение: ответь без единого слова «не» или «нет».',
    'Ограничение: встрой в ответ точный встречный вопрос.',
    'Ограничение: уложись строго в 10–14 слов без воды.',
    'Ограничение: начни фразу с согласия или принятия факта.',
    'Ограничение: предложи выбор ровно из двух конкретных вариантов.'
  ];

  window.getEvoLevel = () => parseInt(localStorage.getItem(EVO_KEY) || '1', 10);

  window.runAutoEvolution = async function(silent = false) {
    if (evoBusy) return;
    evoBusy = true;
    const btn = document.getElementById('btn-evo-999');
    if (btn) btn.innerText = '⏳ ЭВОЛЮЦИЯ...';
    const lvl = silent ? (window.getEvoLevel() + 1) : window.getEvoLevel();
    localStorage.setItem(EVO_KEY, String(lvl));

    try {
      const vocab = JSON.parse(localStorage.getItem('abyss_vocab_999') || '[]');
      const r = await window.ai('qwen2.5-coder:14b',
        'Ты Архитектор интеллекта 999 IQ. Сгенерируй 3 мощных речевых оборота для переговоров и свиданий в формате «слабо -> сильно (999 IQ)», каждый с новой строки без лишних слов.',
        'Уровень эволюции ' + lvl, 180
      );
      if (r) {
        r.split('\n').map(x => x.trim()).filter(Boolean).forEach(line => {
          const entry = '[ЭВО-' + lvl + '] ' + line;
          if (!vocab.includes(entry)) vocab.unshift(entry);
        });
        localStorage.setItem('abyss_vocab_999', JSON.stringify(vocab.slice(0, 200)));
      }
    } finally {
      evoBusy = false;
      if (btn) btn.innerText = `🧬 ЭВОЛЮЦИЯ: УР.${lvl}`;
      if (!silent) {
        const ch = document.getElementById('chat');
        if (ch) {
          ch.innerHTML += `<div style="background:#1e1029;border-left:4px solid #a855f7;padding:8px;color:#e9d5ff;font-size:12.5px;">🧬 <b>АВТО-ЭВОЛЮЦИЯ ЗАВЕРШЕНА (Ур.${lvl}):</b> Сложность ИИ повышена, добавлены новые речевые обороты в «📚 Мой Словарь».</div>`;
          ch.scrollTop = ch.scrollHeight;
        }
      }
    }
  };

  // Автоматический подсчёт серии побед и авто-эволюция каждые 3 победы подряд
  const evoObs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    const rows = chat.querySelectorAll('div[id^="m"]');
    const last = rows[rows.length - 1];
    if (last && !last.dataset.evoChecked && last.innerText.includes('ОЦЕНКА:')) {
      last.dataset.evoChecked = '1';
      const ok = last.innerText.includes('ЗАЧТЕНО');
      let streak = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10);
      streak = ok ? (streak + 1) : 0;
      localStorage.setItem(STREAK_KEY, String(streak));
      if (streak > 0 && streak % 3 === 0) {
        window.runAutoEvolution(true);
      }
    }
  });

  setInterval(() => {
    const vBtn = document.getElementById('btn-vocab-999');
    if (vBtn && !document.getElementById('btn-evo-999')) {
      const eb = document.createElement('button');
      eb.id = 'btn-evo-999'; eb.className = 'btn';
      eb.style.cssText = 'background:#3b0764;border-color:#a855f7;color:#f3e8ff;';
      eb.innerText = `🧬 ЭВОЛЮЦИЯ: УР.${window.getEvoLevel()}`;
      eb.onclick = () => window.runAutoEvolution(false);
      vBtn.parentNode.insertBefore(eb, vBtn.nextSibling);
    }

    const gEl = document.getElementById('ag');
    const evo = window.getEvoLevel();
    if (gEl && evo > 1 && gEl.innerText && !gEl.dataset.evoApplied) {
      gEl.dataset.evoApplied = '1';
      const rule = CONSTRAINTS[(evo + gEl.innerText.length) % CONSTRAINTS.length];
      gEl.innerHTML += `<div style="margin-top:5px;color:#f472b6;font-weight:800;">⚡ УСЛОВИЕ ЭВОЛЮЦИИ (УР.${evo}): ${rule}</div>`;
    }
  }, 500);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) evoObs.observe(ch, { childList: true, subtree: true });
  });
})();


