(function(){
  const pageKey = 'gate_lvl_' + location.pathname.split('/').pop().replace('.html', '');
  let gate = JSON.parse(localStorage.getItem(pageKey) || '{"unlocked":1,"current":1,"streak":0}');
  const saveGate = () => localStorage.setItem(pageKey, JSON.stringify(gate));

  const XP_KEY = 'abyss_neuro_apps_total_xp';
  const RT_KEY = 'abyss_neuro_avg_reaction_ms';
  let lastActionTime = Date.now(), lastStamp = 0;

  function syncEloAndXp(pts, rtMs) {
    const totalXp = parseInt(localStorage.getItem(XP_KEY) || '0', 10) + pts;
    localStorage.setItem(XP_KEY, String(totalXp));
    let avgMs = parseInt(localStorage.getItem(RT_KEY) || '1800', 10);
    if (rtMs > 200 && rtMs < 15000) {
      avgMs = Math.round(avgMs * 0.8 + rtMs * 0.2);
      localStorage.setItem(RT_KEY, String(avgMs));
    }
    const db = JSON.parse(localStorage.getItem('abyss_math_core_v63') || '{"elo":{},"sm2":{}}');
    ['mem', 'ded', 'frt', 'bay'].forEach(k => { db.elo[k] = (db.elo[k] || 1000) + Math.max(1, Math.round(pts / 15)); });
    localStorage.setItem('abyss_math_core_v63', JSON.stringify(db));
  }

  function renderGateBar() {
    let bar = document.getElementById('na-top-bar-81');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'na-top-bar-81';
      bar.style.cssText = 'position:sticky;top:0;z-index:99998;background:#08090e;border-bottom:1px solid #312e81;padding:7px 14px;display:flex;justify-content:space-between;align-items:center;font-family:Segoe UI,Consolas,sans-serif;font-size:12px;color:#e0e7ff;flex-wrap:wrap;gap:8px';
      document.body.insertBefore(bar, document.body.firstChild);
    }

    let dots = '';
    for (let i = 1; i <= 10; i++) {
      const isUnlocked = i <= gate.unlocked;
      const isCur = i === gate.current;
      const bg = isCur ? '#4f46e5' : isUnlocked ? '#064e3b' : '#18181b';
      const col = isUnlocked ? '#fff' : '#52525b';
      dots += `<span onclick="if(${isUnlocked}){window._setGateLvl(${i})}" style="display:inline-block;padding:2px 7px;margin:0 2px;background:${bg};color:${col};border:1px solid ${isCur?'#818cf8':'#27272a'};border-radius:3px;cursor:${isUnlocked?'pointer':'not-allowed'};font-weight:800;font-size:11px">${isUnlocked ? i : '🔒'}</span>`;
    }

    const total = localStorage.getItem(XP_KEY) || '0';
    bar.innerHTML = `
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <button onclick="location.href='../index.html?skipIntro=1'" style="background:#1e1b4b;color:#fff;border:1px solid #4f46e5;padding:4px 10px;cursor:pointer;font-weight:700;border-radius:3px">← МЕНЮ (22)</button>
        <button onclick="location.href='../modes17_arena.html'" style="background:#450a0a;color:#fecaca;border:1px solid #dc2626;padding:4px 10px;cursor:pointer;font-weight:700;border-radius:3px">⚡ 17 МЫШЛЕНИЙ</button>
        <div style="margin-left:6px">ДОПУСК: ${dots}</div>
      </div>
      <div style="display:flex;gap:10px;align-items:center">
        <span style="color:#fbbf24;font-weight:800">ЗАЧЁТ УР.${gate.current}: ${gate.streak}/5</span>
        <span style="color:#34d399">⚡ ${total} XP</span>
      </div>
    `;
  }

  window._setGateLvl = function(lvl) {
    if (lvl <= gate.unlocked) {
      gate.current = lvl;
      gate.streak = 0;
      saveGate();
      renderGateBar();
    }
  };

  // Отслеживаем реальные победы и ошибки на экране по тексту обратной связи (#fb / #feedback / #res)
  function watchFeedback() {
    const obs = new MutationObserver(() => {
      const fb = document.getElementById('fb') || document.getElementById('feedback') || document.getElementById('res');
      if (!fb) return;
      const txt = fb.innerText || '';
      const now = Date.now();
      if (now - lastStamp < 900) return;

      if (txt.includes('✔')) {
        lastStamp = now;
        const rt = now - lastActionTime;
        lastActionTime = now;
        gate.streak++;
        syncEloAndXp(15 * gate.current, rt);
        if (gate.streak >= 5) {
          gate.streak = 0;
          if (gate.current === gate.unlocked && gate.unlocked < 10) {
            gate.unlocked++;
            gate.current = gate.unlocked;
          } else if (gate.current < 10) {
            gate.current++;
          }
        }
        saveGate();
        renderGateBar();
      } else if (txt.includes('✘') || txt.includes('СРЫВ') || txt.includes('ВРЕМЯ ВЫШЛО')) {
        lastStamp = now;
        lastActionTime = now;
        gate.streak = 0; // Жёсткий сброс зачёта текущего уровня при любой ошибке!
        saveGate();
        renderGateBar();
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { renderGateBar(); watchFeedback(); });
  } else {
    renderGateBar(); watchFeedback();
  }
})();

// === ОБНОВЛЕНИЕ #112: Бесконечный ИИ-генератор задач для Шерлока, Аудита и Скорочтения ===
(function(){
  const page = location.pathname.split('/').pop();
  const ollamaChat = 'http://localhost' + ':11434/api/chat';

  async function fetchAiJson(sys, usr) {
    try {
      const r = await fetch(ollamaChat, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'qwen2.5:3b', stream: false, keep_alive: '30m', format: 'json',
          options: { num_predict: 320, num_ctx: 1024, temperature: 0.8 },
          messages: [{ role: 'system', content: sys }, { role: 'user', content: usr }]
        })
      });
      if (!r.ok) return null;
      const d = await r.json();
      return JSON.parse(d.message?.content || 'null');
    } catch (e) { return null; }
  }

  // Подкачка новых детективных дел в sherlock_board.html
  if (page === 'sherlock_board.html' && typeof cases !== 'undefined') {
    setInterval(async () => {
      if (cases.length > 15) return;
      const item = await fetchAiJson(
        'Придумай уникальную детективную загадку на вскрытие лжи в алиби (4 подозреваемых, 1 врёт из-за физического или логического противоречия). Верни строго JSON: {"brief":"описание дела 2 фразы","suspects":[{"name":"А. Имя","alibi":"цитата с противоречием"},{"name":"Б. Имя","alibi":"правда"},{"name":"В. Имя","alibi":"правда"},{"name":"Г. Имя","alibi":"правда"}],"culprit":0,"reasons":["правильная улика","ложная улика 1","ложная улика 2"],"okReason":0}',
        'Новое дело'
      );
      if (item && item.brief && Array.isArray(item.suspects) && item.suspects.length === 4) {
        cases.push(item);
      }
    }, 6000);
  }

  // Подкачка новых когнитивных ловушек в audit_trainer.html
  if (page === 'audit_trainer.html' && typeof cases !== 'undefined') {
    setInterval(async () => {
      if (cases.length > 20) return;
      const item = await fetchAiJson(
        'Придумай жизненную ситуацию с когнитивным искажением (эффект якоря, ошибка атрибуции, предвзятость подтверждения, ловушка невозвратных затрат, эффект Даннинга-Крюгера). Верни строго JSON: {"s":"ситуация 2 фразы","ok":0,"opts":["правильный термин","ложный 1","ложный 2","ложный 3"]}',
        'Новая когнитивная ловушка'
      );
      if (item && item.s && Array.isArray(item.opts) && item.opts.length === 4) {
        cases.push(item);
      }
    }, 5000);
  }

  // Подкачка новых текстов в speed_reading_rsvp.html
  if (page === 'speed_reading_rsvp.html' && typeof passages !== 'undefined') {
    setInterval(async () => {
      if (passages.length > 15) return;
      const item = await fetchAiJson(
        'Напиши короткий познавательный абзац (25-35 слов) про психологию, логику или физику и 1 проверочный вопрос по смыслу. Верни строго JSON: {"text":"абзац","q":"вопрос","opts":["правильный ответ","неверный 1","неверный 2"],"ok":0}',
        'Новый текст для скорочтения'
      );
      if (item && item.text && item.q && Array.isArray(item.opts)) {
        passages.push(item);
      }
    }, 5000);
  }
})();

// === ОБНОВЛЕНИЕ #137: Прокачка Анти-Скама, Полиграфа и Микро-лиц ===
(function(){
  const pg = location.pathname.split('/').pop();
  const chatUrl = 'http://localhost' + ':11434/api/chat';

  async function aiGen(prompt) {
    try {
      const r = await fetch(chatUrl, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'qwen2.5:3b', stream: false, keep_alive: '30m', format: 'json',
          options: { num_predict: 260, num_ctx: 1024, temperature: 0.85 },
          messages: [{ role: 'user', content: prompt }]
        })
      });
      if (!r.ok) return null;
      return JSON.parse((await r.json()).message?.content || 'null');
    } catch (e) { return null; }
  }

  // 1. Бесконечные кейсы социальной инженерии для cyber_scam_lab.html
  if (pg === 'cyber_scam_lab.html' && typeof cases !== 'undefined') {
    setInterval(async () => {
      if (cases.length > 18) return;
      const item = await aiGen('Придумай реалистичное сообщение мошенника (фишинг, фейк-банк, подмена босса, крипто-ловушка) или безопасное рабочее письмо. Верни строго JSON: {"msg":"текст сообщения 2 фразы","isScam":true,"redFlag":"в чём подвох или почему безопасно 1 фраза"}');
      if (item && item.msg && typeof item.isScam === 'boolean') cases.push(item);
    }, 6000);
  }

  // 2. Ускорение вспышки до 300 мс в microexpressions_lab.html на уровнях допуска >= 2
  if (pg === 'microexpressions_lab.html') {
    window._microFlashMs = 300;
    const origSetTimeout = window.setTimeout;
    window.setTimeout = function(fn, ms, ...args) {
      if (ms >= 1000 && ms <= 2000 && String(fn).includes('opacity')) ms = 320;
      return origSetTimeout.call(window, fn, ms, ...args);
    };
  }
})();

// === ОБНОВЛЕНИЕ #139: ИИ-генератор для «Три пути» и Красно-чёрный переключатель в «Экзамене Сингулярности» ===
(function(){
  const pg = location.pathname.split('/').pop();
  if (pg === 'three_ways_trainer.html' && typeof situations !== 'undefined') {
    setInterval(async () => {
      if (situations.length > 15) return;
      try {
        const r = await fetch('http://localhost' + ':11434/api/chat', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: 'qwen2.5:3b', stream: false, keep_alive: '30m', options: { num_predict: 120, num_ctx: 512 }, messages: [{ role: 'user', content: 'Придумай 1 острую рабочую или переговорную кризисную ситуацию (2 предложения) без решения.' }] })
        });
        const t = (await r.json()).message?.content?.trim();
        if (t && t.length > 25) situations.push(t);
      } catch (e) {}
    }, 7000);
  }
})();
