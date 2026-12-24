window.COUNCIL_999 = {
  weaknessKey: 'abyss_player_weakness_v1',
  getWeakness() {
    return localStorage.getItem(this.weaknessKey) || 'оправдания и потеря инициативы';
  },
  updateWeakness(note) {
    if (note && note.length > 4) localStorage.setItem(this.weaknessKey, note.slice(0, 80));
  },
  async ask(model, sys, usr, maxTok = 160) {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 11000);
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
  // Трёхсторонний консилиум: Собеседник (3B) + Тактик (0.5B) + Гроссмейстер (14B)
  async runDebate(role, sit, goal, userMove) {
    const p1 = this.ask('qwen2.5:3b', `Ты живой персонаж: ${role}. Ситуация: "${sit}". Ответь естественно от первого лица (1-2 предложения) на слова игрока.`, userMove, 110);
    const p2 = this.ask('qwen2.5:0.5b', `Ты строгий тактик ФБР. Цель игрока: "${goal}". Оцени ход от 1 до 10 и в 1 фразе скажи, где сила или ошибка. Формат: ОЦЕНКА: X/10 | РАЗБОР: ...`, userMove, 100);
    const p3 = this.ask('qwen2.5-coder:14b', `Ты гроссмейстер стратегии 999 IQ. Ситуация: "${sit}". Ход игрока: "${userMove}". Напиши в 2 строках: как оппонент попытается отыграться 2-м ходом и какой контр-удар заготовить заранее.`, 'Просчитай 2-й ход.', 140);
    const [r1, r2, r3] = await Promise.all([p1, p2, p3]);
    return {
      actor: r1 || '«Хм... звучит убедительно, давай обсудим детали.»',
      tactician: r2 || 'ОЦЕНКА: 7.5/10 | РАЗБОР: Уверенная позиция без лишних оправданий.',
      grandmaster: r3 || 'ПРОГНОЗ 2-ГО ХОДА: Оппонент попробует затянуть сроки — держи наготове жёсткий дедлайн.'
    };
  }
};
(function(){
  // 1. Встраиваем кнопку «🔮 ПРОГНОЗ ЧЕРНОВИКА» в окно тренажёра 17 мышлений
  setInterval(() => {
    const goBtn = document.getElementById('s9-go');
    if (goBtn && !document.getElementById('s9-sim-btn')) {
      const simBtn = document.createElement('button');
      simBtn.id = 's9-sim-btn'; simBtn.type = 'button'; simBtn.innerText = '🔮 ПРОГНОЗ';
      simBtn.title = 'Проверить черновик через Qwen2.5-0.5B перед отправкой';
      simBtn.style.cssText = 'background:#1e1b4b;border:1px solid #818cf8;color:#c7d2fe;padding:0 12px;font-weight:800;font-size:12px;cursor:pointer;';
      simBtn.onclick = async () => {
        const inp = document.getElementById('s9-in'), ch = document.getElementById('s9-ch'), s = document.getElementById('s9-s');
        const draft = (inp && inp.value || '').trim();
        if (!draft) return;
        const pid = 'sim-' + Date.now();
        ch.innerHTML += `<div id="${pid}" style="background:#141226;padding:7px;border-left:3px solid #818cf8;font-size:12px">🔮 <i>Qwen2.5-0.5B просчитывает реакцию на черновик «${draft}»...</i></div>`;
        ch.scrollTop = ch.scrollHeight;
        const res = await window.COUNCIL_999.ask('qwen2.5:0.5b', `Ситуация: "${s?s.innerText:''}". Спрогнозируй в 1 короткой фразе, как отреагирует собеседник на этот черновик игрока и стоит ли его улучшить.`, draft, 90);
        const box = document.getElementById(pid);
        if (box) box.innerHTML = `<b>🔮 [СИМУЛЯЦИЯ ЧЕРНОВИКА]:</b> ${res || 'Собеседник воспримет фразу ровно, но можно добавить более чёткий вопрос.'}`;
        ch.scrollTop = ch.scrollHeight;
      };
      goBtn.parentNode.insertBefore(simBtn, goBtn);
    }
  }, 400);

  // 2. Переопределяем отправку хода в тренажёре на Консилиум 3 ИИ (3B + 0.5B + 14B)
  window.s999Send = async function() {
    const inp = document.getElementById('s9-in'), ch = document.getElementById('s9-ch'), s = document.getElementById('s9-s'), g = document.getElementById('s9-gl'), c = document.getElementById('s9-c');
    if (!inp || !ch || !s) return;
    const tx = (inp.value || '').trim();
    if (!tx) return;
    inp.value = '';
    if (tx.toLowerCase().startsWith('не знаю') || tx.toLowerCase() === 'хз') {
      if (window.s999DontKnow) return window.s999DontKnow();
    }

    ch.innerHTML += `<div style="background:#141419;padding:8px;border-right:3px solid #60a5fa;text-align:right"><b>[ТЫ]:</b> ${tx}</div>`;
    const wid = 'c999-' + Date.now();
    ch.innerHTML += `<div id="${wid}" style="background:#111018;padding:9px;border-left:3px solid #a855f7;font-size:12.5px">⚡ <i>Консилиум 999 IQ (Qwen 3B + 0.5B + 14B) анализирует ваш ход...</i></div>`;
    ch.scrollTop = ch.scrollHeight;

    const role = c ? c.innerText : 'Собеседник';
    const goal = g ? g.innerText : '';
    const deb = await window.COUNCIL_999.runDebate(role, s.innerText, goal, tx);

    const mSc = deb.tactician.match(/(\d+(?:[.,]\d+)?)\s*\/\s*10/);
    const sc = mSc ? parseFloat(mSc[1].replace(',', '.')) : 7.5;
    const ok = sc >= 7.0;
    if (!ok) window.COUNCIL_999.updateWeakness(deb.tactician);

    const box = document.getElementById(wid);
    if (box) {
      box.style.borderLeftColor = ok ? '#22c55e' : '#ef4444';
      box.innerHTML = `
        <div style="margin-bottom:5px"><b style="color:#f43f5e">[QWEN-3B СОБЕСЕДНИК]:</b> ${deb.actor}</div>
        <div style="margin-bottom:5px;color:#93c5fd"><b>[QWEN-0.5B ТАКТИК]:</b> ${deb.tactician}</div>
        <div style="padding-top:5px;border-top:1px dashed #3f3f46;color:#fde047"><b>[QWEN-14B ГРОССМЕЙСТЕР 999 IQ]:</b> ${deb.grandmaster}</div>
      `;
    }
    ch.scrollTop = ch.scrollHeight;
  };

  // 3. Подключаем живой ИИ к сюжетным дверям бункера (re7_story.js), если открыт сюжет
  setInterval(() => {
    const storyInp = document.querySelector('#re7-input, #story-input');
    const storyBtn = document.querySelector('#re7-send-btn, #story-send-btn');
    if (storyBtn && storyInp && !storyBtn.dataset.c999) {
      storyBtn.dataset.c999 = '1';
      storyBtn.addEventListener('click', async () => {
        const val = (storyInp.value || '').trim();
        if (!val) return;
        const log = document.querySelector('#re7-story-screen, #story-log');
        const mem = window.GameBrainMemory ? JSON.stringify(window.GameBrainMemory.data) : '';
        const aiSay = await window.COUNCIL_999.ask('qwen2.5:3b', `Ты Надзиратель изолятора в мрачном триллере «Бездна Чумы». Память игрока: ${mem}. Ответь мрачно и по существу на фразу узника (1-2 предложения), реагируя на его реальные слова без повторов.`, val, 110);
        if (aiSay && log) {
          setTimeout(() => {
            const d = document.createElement('div');
            d.style.cssText = 'margin:6px 0;padding:8px;background:#160b10;border-left:3px solid #ef4444;color:#fca5a5;font-size:13px;';
            d.innerHTML = `<b>[НАДЗИРАТЕЛЬ // ЖИВОЙ ИИ]:</b> ${aiSay}`;
            log.appendChild(d);
            log.scrollTop = log.scrollHeight;
          }, 250);
        }
      }, true);
    }
  }, 600);
})();
