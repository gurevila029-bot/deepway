window.AI_PROMPTS_17 = {
  lat: 'Тренер латерального мышления. Сцены: свидания, знакомства, нестандартный выход из тупиков без уговоров и оправданий.',
  sys: 'Тренер системного мышления. Сцены: сборка 3 разрозненных проблем в единую рабочую систему.',
  ded: 'Шерлок Холмс. Сцены: детективные загадки на работе и в жизни с противоречиями в словах собеседника.',
  inv: 'Мастер инверсии. Сцены: заход от обратного (как гарантированно провалить план/сделку и закрыть риски).',
  cld: 'Кризисный переговорщик. Сцены: жёсткая провокация и грубость, где нужно ледяное спокойствие и перевод на факты.',
  gam: 'Мастер теории игр. Сцены: торг, свидания («посмотрим») и просчёт реакции соперника на 2 хода вперёд.',
  met: 'Мастер Мета-позиции. Сцены: выход над эмоциональной ловушкой вины или ложного выбора со стороны наблюдателя.',
  fbi: 'Переговорщик ФБР. Сцены: снятие агрессии ярлыком на эмоцию («Похоже, вы переживаете...») и вопрос «Как?».',
  sof: 'Мастер логики. Сцены: разоблачение скрытых софизмов, давления большинством и искусственной спешки.',
  frt: 'Мастер Первых принципов. Сцены: разбор завышенных цен и «невозможных» задач до базовых фактов и времени.',
  bay: 'Аналитик байесовского мышления. Сцены: пересчёт стратегии при появлении новых фактов, ломающих старую версию.',
  occ: 'Мастер Бритвы Оккама. Сцены: отсечение паники и конспирологии в пользу самой простой причины.',
  neg: 'Стоик (Негативная визуализация). Сцены: подготовка запасного плана при внезапном срыве важного события.',
  mem: 'Тренер Дворца памяти. Сцены: удержание связок из 3-4 кодов, имён и объектов.',
  sni: 'Тренер снайперской краткости. Сцены: ударный ответ строго до 10 слов без воды.',
  par: 'Мастер суперпозиции. Сцены: удержание двух версий при противоречивых сигналах до проверки.',
  arc: 'Архитектор реальности. Сцены: стресс-проверки и перехват управления диалогом.'
};

window.SWARM_5_AI = {
  async callModel(model, sys, usr, maxTok = 180) {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 9000);
    try {
      const r = await fetch('http://localhost:11434/api/chat', {
        method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, stream: false, options: { temperature: 0.72, num_predict: maxTok }, messages: [{ role: 'system', content: sys }, { role: 'user', content: usr }] })
      });
      if (!r.ok) return null;
      const j = await r.json();
      return (j.message && j.message.content) ? j.message.content.trim() : null;
    } catch (e) { return null; }
  },
  // Турбо-запрос (0.5B + 3B наперегонки для подсказок)
  async fastHint(sys, usr) {
    try {
      return await Promise.any([
        this.callModel('qwen2.5:0.5b', sys, usr, 120).then(t => { if(!t) throw 0; return { engine: 'Qwen2.5-0.5B (Турбо)', text: t }; }),
        this.callModel('qwen2.5:3b', sys, usr, 140).then(t => { if(!t) throw 0; return { engine: 'Qwen2.5-3B', text: t }; })
      ]);
    } catch (e) { return null; }
  },
  // Генератор глубоких сцен (3B)
  async genScene(sys, usr) {
    const t = await this.callModel('qwen2.5:3b', sys, usr, 200);
    return t ? { engine: 'Qwen2.5-3B (Сценарист)', text: t } : null;
  },
  // Глубокий Арбитр ответов (3B + 14B)
  async judgeMove(sys, usr) {
    try {
      return await Promise.any([
        this.callModel('qwen2.5:3b', sys, usr, 200).then(t => { if(!t) throw 0; return { engine: 'Qwen2.5-3B (Арбитр)', text: t }; }),
        this.callModel('qwen2.5-coder:14b', sys, usr, 200).then(t => { if(!t) throw 0; return { engine: 'Qwen2.5-14B (Гроссмейстер)', text: t }; })
      ]);
    } catch (e) { return null; }
  }
};
(function(){
  let curMode = null;

  async function loadFreshAiScene(m) {
    const sEl = document.getElementById('s9-s'), gEl = document.getElementById('s9-gl'), stEl = document.getElementById('s9-ai-st');
    if(!sEl) return;
    if(stEl) stEl.innerText = '⏳ QWEN-3B СОЗДАЁТ СЦЕНУ...';
    const p = window.AI_PROMPTS_17[m.id] || window.AI_PROMPTS_17.lat;
    const sys = `${p} Придумай реалистичную жизненную ситуацию на русском языке (свидание, переговоры, деньги, конфликт или дедукция). Ответь строго в 2 строках:\nСИТУАЦИЯ: (2-3 живых предложения от лица собеседника)\nЦЕЛЬ: (что конкретно должен сделать игрок, чтобы победить)`;
    const res = await window.SWARM_5_AI.genScene(sys, 'Сгенерируй новую уникальную задачу, не повторяй старые.');
    if(res && curMode && curMode.id === m.id) {
      const lines = res.text.split('\n').map(x => x.trim()).filter(Boolean);
      const sitLine = lines.find(l => l.toUpperCase().startsWith('СИТУАЦИЯ:')) || lines[0] || res.text;
      const goalLine = lines.find(l => l.toUpperCase().startsWith('ЦЕЛЬ:')) || lines[1] || 'Перехватить инициативу без оправданий и добиться своего.';
      sEl.innerText = sitLine.replace(/^СИТУАЦИЯ:\s*/i, '');
      if(gEl) gEl.innerText = '🎯 ' + goalLine.replace(/^ЦЕЛЬ:\s*/i, '');
      if(stEl) stEl.innerText = '🟢 ' + res.engine;
    } else if(stEl) {
      stEl.innerText = '⚡ АВТОНОМНОЕ ЯДРО';
    }
  }

  const origOpen = window.openS999;
  window.openS999 = function(m) {
    curMode = m;
    if(origOpen) origOpen(m);
    loadFreshAiScene(m);
  };

  window.s999Nudge = async function() {
    const h = document.getElementById('s9-ht'), s = document.getElementById('s9-s'), g = document.getElementById('s9-gl');
    if(!h || !s) return;
    h.style.display = 'block';
    h.innerHTML = '⏳ <i>Qwen2.5-0.5B Турбо готовит подсказку...</i>';
    const p = (curMode && window.AI_PROMPTS_17[curMode.id]) || '';
    const res = await window.SWARM_5_AI.fastHint(p + ' Дай короткую практическую подсказку на русском (2 предложения): на что надавить и какой вопрос задать.', `Ситуация: ${s.innerText}. ${g?g.innerText:''}`);
    h.innerHTML = res ? `<b>[${res.engine}]:</b> ${res.text}` : '<b>[Подсказка]:</b> Не оправдывайся и не проси. Назови факт вслух и задай вопрос «Как?» или дай выбор из двух вариантов.';
  };

  window.s999DontKnow = async function() {
    const ch = document.getElementById('s9-ch'), s = document.getElementById('s9-s'), g = document.getElementById('s9-gl');
    if(!ch || !s) return;
    ch.innerHTML += `<div style="background:#141419;padding:7px;border-right:3px solid #6366f1;text-align:right"><b>[ТЫ]:</b> Не знаю, как тут ответить...</div>`;
    const waitId = 'dk-' + Date.now();
    ch.innerHTML += `<div id="${waitId}" style="background:#111322;padding:9px;border-left:3px solid #6366f1">⏳ <i>ИИ-Наставник разбирает психологию сцены...</i></div>`;
    ch.scrollTop = ch.scrollHeight;
    const res = await window.SWARM_5_AI.judgeMove('Ты мудрый наставник по психологии и переговорам. Объясни простым живым языком без канцеляризмов, как победить в этой ситуации, и приведи 1 готовый пример фразы.', `Ситуация: ${s.innerText}. ${g?g.innerText:''}`);
    const box = document.getElementById(waitId);
    if(box) box.innerHTML = res ? `<b>[${res.engine} — РАЗБОР]:</b> ${res.text.replace(/\n/g,'<br>')}` : '<b>[НАСТАВНИК]:</b> Убери оправдания, спокойно обозначь своё условие и переведи разговор в выбор из двух вариантов.';
    ch.scrollTop = ch.scrollHeight;
  };

  window.s999Send = async function() {
    const inp = document.getElementById('s9-in'), ch = document.getElementById('s9-ch'), s = document.getElementById('s9-s'), g = document.getElementById('s9-gl');
    if(!inp || !ch || !s) return;
    const tx = (inp.value || '').trim();
    if(!tx) return;
    inp.value = '';
    if(tx.toLowerCase().startsWith('не знаю') || tx.toLowerCase() === 'хз') return window.s999DontKnow();

    ch.innerHTML += `<div style="background:#141419;padding:8px;border-right:3px solid #60a5fa;text-align:right"><b>[ТЫ]:</b> ${tx}</div>`;
    const msgId = 'ai-r-' + Date.now();
    ch.innerHTML += `<div id="${msgId}" style="background:#12131a;padding:8px;border-left:3px solid #a855f7">⏳ <i>Арбитр Qwen2.5 оценивает твой ход...</i></div>`;
    ch.scrollTop = ch.scrollHeight;

    const sys = `Ты одновременно собеседник из ситуации и строгий тренер мышления (${curMode?curMode.n:''}). Ситуация: "${s.innerText}". Цель игрока: "${g?g.innerText:''}". Оцени ход игрока по шкале от 1 до 10. Ответь строго в 3 строках:\nОТВЕТ: (живая реплика собеседника на слова игрока)\nОЦЕНКА: (число от 1 до 10)\nРАЗБОР: (1-2 предложения простым языком: что сработало или где ошибка)`;
    const res = await window.SWARM_5_AI.judgeMove(sys, tx);
    const box = document.getElementById(msgId);
    if(!box) return;

    if(res) {
      const mScore = res.text.match(/ОЦЕНКА:\s*(\d+(?:[.,]\d+)?)/i);
      const sc = mScore ? parseFloat(mScore[1].replace(',', '.')) : 7.5;
      const ok = sc >= 7.0;
      let bonusTxt = '';
      if(ok && curMode) {
        const K = 'abyss_17_real_v2', td = new Date().toISOString().slice(0, 10);
        let st = JSON.parse(localStorage.getItem(K) || '{"sk":{},"dl":{},"days":1}');
        if(!st.dl[td]) st.dl[td] = {};
        const cv = st.sk[curMode.id] || 2.0, gt = st.dl[td][curMode.id] || 0;
        if(gt < 2.0) {
          const sp = cv < 20 ? 0.6 : cv < 40 ? 0.4 : 0.25;
          st.sk[curMode.id] = Number(Math.min(100, cv + sp).toFixed(2));
          st.dl[td][curMode.id] = Number((gt + sp).toFixed(2));
          localStorage.setItem(K, JSON.stringify(st));
          bonusTxt = `<span style="color:#34d399">+${sp}% к навыку (${st.sk[curMode.id]}%)</span>`;
        } else {
          bonusTxt = '<span style="color:#9ca3af">Дневной лимит +2% набран</span>';
        }
      }
      box.style.background = ok ? '#0f1714' : '#180d12';
      box.style.borderLeftColor = ok ? '#22c55e' : '#ef4444';
      box.innerHTML = `<div style="font-size:11px;color:#c084fc;margin-bottom:4px">[${res.engine}]</div>${res.text.replace(/\n/g, '<br>')}<div style="margin-top:5px;font-size:12px;border-top:1px dashed #3f3f46;padding-top:4px"><b>${ok ? '✔ ЗАЧТЕНО' : '✘ НЕ ЗАЧТЕНО (нужно ≥7.0)'}</b> ${bonusTxt}</div>`;
    } else {
      box.innerHTML = '<b>[СИСТЕМА]:</b> Проверь, запущена ли служба Ollama в фоне (`ollama serve`).';
    }
    ch.scrollTop = ch.scrollHeight;
  };
})();

(function(){
  setInterval(() => {
    const dr = document.getElementById('v17-dr');
    if (dr) dr.style.display = 'none';
    document.querySelectorAll('#v17-g .v17-c button').forEach((b, i) => {
      const m = window.MODES_17_DATA && window.MODES_17_DATA[i];
      if (m && b.dataset.qwenBound !== '1') {
        b.dataset.qwenBound = '1';
        b.innerText = '⚡ ТРЕНИРОВАТЬ С QWEN-AI';
        b.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          if (window.openS999) window.openS999(m);
        };
      }
    });
  }, 250);
})();
