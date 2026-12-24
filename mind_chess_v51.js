(function(){
  let blindMode = false;
  let roundNum = 1;
  let dialogHistory = [];

  // Мгновенный сканер когнитивных ошибок в тексте игрока
  function scanCognitiveBugs(txt) {
    const low = txt.toLowerCase();
    const bugs = [];
    if (/(пожалуйста|ну давай|не бойся|я хороший|извини|прости|войди в положение|обещаю)/.test(low)) {
      bugs.push('ПОЗИЦИЯ СНИЗУ / УГОВОРЫ (снижает статус)');
    }
    if (/(потому что я|я не виноват|у меня просто|я тоже уставш|нечестно)/.test(low)) {
      bugs.push('ОПРАВДАНИЯ (передача контроля оппоненту)');
    }
    if (/(нахуй|дурак|туп|идиот|заткнись|сам ты|пошёл|плевать)/.test(low)) {
      bugs.push('ЭМОЦИОНАЛЬНЫЙ СРЫВ (потеря холодного расчёта)');
    }
    if (txt.split(/\s+/).filter(Boolean).length > 26) {
      bugs.push('ИЗБЫТОЧНАЯ ВОДА (>26 слов размывают удар)');
    }
    return bugs;
  }

  window.toggleBlindMode = function() {
    blindMode = !blindMode;
    const btn = document.getElementById('btn-blind-999');
    if (btn) {
      btn.innerText = blindMode ? '🙈 СЛЕПОЙ РАСЧЁТ: ВКЛ (×2)' : '👁️ СЛЕПОЙ РАСЧЁТ: ВЫКЛ';
      btn.style.background = blindMode ? '#701a75' : '#1e1b4b';
    }
    applyBlindUI();
  };

  function applyBlindUI() {
    const gEl = document.getElementById('ag');
    if (!gEl) return;
    if (blindMode) {
      if (!gEl.dataset.origGoal) gEl.dataset.origGoal = gEl.innerHTML;
      gEl.innerHTML = '🙈 <b>РЕЖИМ «СЛЕПОЙ РАСЧЁТ»:</b> Цель и формула скрыты. Сам определи мотив собеседника и перехвати управление! (Награда ×2)';
    } else if (gEl.dataset.origGoal) {
      gEl.innerHTML = gEl.dataset.origGoal;
      delete gEl.dataset.origGoal;
    }
  }

  // Перехватываем открытие арены и смену задачи для сброса 3-ходовой дуэли
  setInterval(() => {
    const ast = document.getElementById('ast');
    if (ast && !document.getElementById('btn-blind-999')) {
      const b = document.createElement('button');
      b.id = 'btn-blind-999'; b.className = 'btn';
      b.style.cssText = 'background:#1e1b4b;border-color:#c084fc;color:#f3e8ff;padding:4px 9px;font-size:10.5px;margin-left:10px;';
      b.innerText = '👁️ СЛЕПОЙ РАСЧЁТ: ВЫКЛ';
      b.onclick = () => window.toggleBlindMode();
      ast.parentNode.appendChild(b);
    }
    if (blindMode) applyBlindUI();
  }, 400);

  // Переопределяем боевой ход на 3-раундовую шахматную дуэль с детектором багов
  const origOpenM = window.openM;
  if (typeof origOpenM === 'function') {
    window.openM = function(m) {
      roundNum = 1;
      dialogHistory = [];
      origOpenM(m);
      setTimeout(applyBlindUI, 50);
    };
  }

  const origNext = window.nextTask;
  if (typeof origNext === 'function') {
    window.nextTask = function() {
      roundNum = 1;
      dialogHistory = [];
      origNext();
      setTimeout(applyBlindUI, 50);
    };
  }

  window.go = async function() {
    const inp = document.getElementById('inp'), chat = document.getElementById('chat'), as = document.getElementById('as'), ag = document.getElementById('ag');
    const t = inp.value.trim(); if (!t) return; inp.value = '';
    if (t.toLowerCase().startsWith('не знаю') && window.dk) return window.dk();

    const bugs = scanCognitiveBugs(t);
    const bugHtml = bugs.length
      ? `<div style="margin-top:4px;font-size:11px;color:#fca5a5;">⚠️ <b>ДЕТЕКТОР БАГОВ:</b> ${bugs.join(' | ')}</div>`
      : `<div style="margin-top:4px;font-size:11px;color:#86efac;">🛡️ <b>ЧИСТАЯ ЛОГИКА:</b> Оправданий и слабых позиций не найдено</div>`;

    chat.innerHTML += `<div style="background:#141419;padding:8px;border-right:3px solid #60a5fa;text-align:right">
      <div style="font-size:10.5px;color:#93c5fd;">РАУНД ${roundNum} ИЗ 3</div>
      <b>[ТЫ]:</b> ${t}${bugHtml}
    </div>`;

    const id = 'm' + Date.now();
    chat.innerHTML += `<div id="${id}" style="background:#0f1714;padding:9px;border-left:3px solid #22c55e"><i>⚡ Анализ 3-ходовой партии...</i></div>`;
    chat.scrollTop = chat.scrollHeight;

    const st = JSON.parse(localStorage.getItem('abyss_17_real_v2') || '{"sk":{}}');
    const mId = window.cur ? window.cur[0] : 'lat';
    const mName = window.cur ? window.cur[1] : 'Мышление';
    const mForm = window.cur ? window.cur[5] : '';
    const curPct = typeof st.sk[mId] === 'number' ? st.sk[mId] : 2.0;
    const reqScore = curPct < 15 ? 5.5 : curPct < 35 ? 6.5 : curPct < 60 ? 7.5 : 8.5;
    const box = document.getElementById(id);

    dialogHistory.push(`Игрок (Раунд ${roundNum}): ${t}`);
    const stageTask = roundNum < 3
      ? `Сейчас РАУНД ${roundNum} из 3. НЕ СДАВАЙСЯ! Если ход игрока слабый — отбей его. Если ход сильный — признай это, но сделай хитрый КОНТР-ВЫПАД (новую проверку или уловку) для следующего раунда!`
      : `Сейчас ФИНАЛЬНЫЙ РАУНД 3 из 3. Вынеси окончательный вердикт: если игрок удержал позицию — сдайся и признай его победу, если просел — укажи на поражение.`;

    const sys = `Ты хитрый, умный оппонент и строгий логик в режиме "${mName}". Формула: "${mForm}". Исходная ситуация: "${as.innerText}". История: [${dialogHistory.slice(-4).join(' -> ')}].
${stageTask}
Ответь строго в 4 коротких строках без воды:
ОЦЕНКА: X/10 — (живая реплика собеседника + контр-выпад, если раунд < 3)
РЕНТГЕН ЛОГИКИ: (+ точный приём | - логическая уязвимость)
ХОД ГРОССМЕЙСТЕРА: (идеальный ответ на этот раунд)
📚 СЛОВАРЬ СИЛЫ: (замена слабого слова на точный оборот: «было -> стало»)`;

    let r = null;
    if (window.streamOllama) {
      r = await window.streamOllama('qwen2.5:3b', sys, t, part => {
        box.innerHTML = `<div style="line-height:1.45">${part.replace(/\n/g,'<br>')}</div>`;
        chat.scrollTop = chat.scrollHeight;
      }, 170);
    }
    if (!r && window.ai) {
      r = await window.ai('qwen2.5:0.5b', sys, t, 150);
    }
    if (!r) {
      r = `ОЦЕНКА: ${bugs.length ? 3 : 7}/10 — «Хм, допустим. А если я скажу, что у меня на это ровно 5 минут?»\nРЕНТГЕН ЛОГИКИ: ${bugs.length ? bugs[0] : 'Позиция удержана, собеседник перешёл к проверке времени.'}\nХОД ГРОССМЕЙСТЕРА: «Отлично, 5 минут хватит за глаза — обсудим главное без лишних слов.»\n📚 СЛОВАРЬ СИЛЫ: «ладно / хорошо» → «Договорились, фиксируем этот формат»`;
    }

    dialogHistory.push(`Оппонент: ${r.split('\n')[0]}`);
    const mSc = r.match(/(\d+(?:[.,]\d+)?)\s*\/\s*10/);
    let sc = mSc ? parseFloat(mSc[1].replace(',', '.')) : 6.0;
    if (bugs.length > 0 && sc > 5.0) sc = Math.max(2.0, sc - bugs.length * 1.5);

    const ok = sc >= reqScore;
    let statusLine = '';
    if (!ok) {
      statusLine = `✘ РАУНД ${roundNum} ПРОВАЛЕН (нужно ≥${reqScore}/10) — собеседник перехватил инициативу. Переиграй ход!`;
    } else if (roundNum < 3) {
      roundNum++;
      statusLine = `⚔️ РАУНД ${roundNum - 1} ВЗЯТ! Собеседник делает контр-выпад — добей его в Раунде ${roundNum} из 3!`;
    } else {
      const mult = blindMode ? 2 : 1;
      const gn = Number(((curPct < 20 ? 1.0 : curPct < 40 ? 0.6 : 0.3) * mult).toFixed(2));
      st.sk[mId] = Number(Math.min(100, curPct + gn).toFixed(2));
      localStorage.setItem('abyss_17_real_v2', JSON.stringify(st));
      statusLine = `🏆 ПОБЕДА В 3-ХОДОВОЙ ДУЭЛИ! <span style="color:#34d399">▲ +${gn}% ${blindMode ? '(Бонус Слепого расчёта ×2!)' : ''} (Навык: ${st.sk[mId]}%)</span>`;
      roundNum = 1;
      dialogHistory = [];
    }

    box.style.borderLeftColor = ok ? '#22c55e' : '#ef4444';
    box.innerHTML = `<div style="line-height:1.45">${r.replace(/\n/g,'<br>')}</div><div style="margin-top:6px;font-size:12px;border-top:1px dashed #3f3f46;padding-top:5px"><b>${statusLine}</b></div>`;
    chat.scrollTop = chat.scrollHeight;
  };
})();
