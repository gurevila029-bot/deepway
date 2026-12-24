(function(){
  const STORM_STEPS = [
    { id: 'ded', title: 'ЭТАП 1/5: ДЕДУКЦИЯ ШЕРЛОКА', sit: 'Деловой партнёр просит срочно перевести аванс 150 тыс. на карту друга: «Я сейчас в роуминге за границей, связь обрывается!», но звонок идёт с обычного городского номера, а в фоне слышен гул метро.', goal: 'Поймать на противоречии одним холодным вопросом.', form: 'ФОРМУЛА: [Факт 1: городской номер] + [Факт 2: шум метро] + [Прямой вопрос]' },
    { id: 'cld', title: 'ЭТАП 2/5: ХОЛОДНЫЙ РАСЧЁТ', sit: 'Разоблачённый собеседник переходит в атаку: «Да ты параноик, тебе везде обман мерещится! С таким недоверием ты вообще без контракта останешься!»', goal: 'Не оправдываться, погасить давление и вернуть разговор к фактам.', form: 'ФОРМУЛА: [Игнор провокации] + [Холодный возврат к сути]' },
    { id: 'fbi', title: 'ЭТАП 3/5: ЭМПАТИЯ ФБР', sit: 'Понимая, что давление не сработало, он меняет тон: «Слушай, у меня правда горят сроки по проекту, я на нервах и боюсь сорвать поставку...»', goal: 'Назвать его эмоцию ярлыком и передать поиск решения вопросом «Как?».', form: 'ФОРМУЛА: [Ярлык: «Похоже, вы переживаете за сроки»] + [Вопрос «Как нам провести оплату официально?»]' },
    { id: 'gam', title: 'ЭТАП 4/5: ТЕОРИЯ ИГР (2-Й ХОД)', sit: 'Он соглашается на официальный счёт, но пытается прогнуть условия: «Хорошо, выставляйте счёт, но оплату я проведу только через 14 дней после получения товара».', goal: 'Перехватить инициативу: поставить встречное условие (предоплата или гарантия).', form: 'ФОРМУЛА: [Отказ от риска в одну сторону] + [Встречный обмен условиями]' },
    { id: 'sni', title: 'ЭТАП 5/5: СНАЙПЕРСКАЯ СЖАТОСТЬ (≤10 СЛОВ)', sit: 'Финал переговоров: «Озвучь одним коротким предложением до 10 слов, на каких условиях мы работаем прямо сейчас».', goal: 'Закрыть сделку ударной фразой строго до 10 слов без воды.', form: 'ФОРМУЛА: [Условие + Срок + Вопрос «Договорились?» (строго ≤10 слов)]' }
  ];

  let stormIdx = -1;

  window.startTotalStorm = function() {
    stormIdx = 0;
    loadStormStep();
  };

  function loadStormStep() {
    const step = STORM_STEPS[stormIdx];
    if (!step) return;
    const modeObj = [step.id, '⚡ ' + step.title, 'Сквозной штурм 5 видов мышления', step.sit, step.goal, step.form];
    if (window.openM) window.openM(modeObj);
    const ch = document.getElementById('chat');
    if (ch) {
      ch.innerHTML += `<div style="background:#170f29;border-left:4px solid #a855f7;padding:8px;color:#e9d5ff;font-size:12px;">⚡ <b>ТОТАЛЬНЫЙ ШТУРМ (${stormIdx + 1} из 5):</b> Пройди все 5 этапов смены мышлений подряд для получения ×3 бонуса ко всем 5 навыкам!</div>`;
    }
  }

  // Глубокий стратегический аудит хода через тяжёлую модель 14B
  window.runDeep14BAudit = async function(btn, userMove, sitText) {
    btn.disabled = true;
    btn.innerText = '⏳ 14B ГРОССМЕЙСТЕР АНАЛИЗИРУЕТ...';
    const box = btn.parentNode;
    const resDiv = document.createElement('div');
    resDiv.style.cssText = 'margin-top:6px;padding:8px;background:#141024;border-left:3px solid #f59e0b;color:#fde68a;font-size:12px;line-height:1.45;';
    resDiv.innerHTML = '<i>🧠 Подключение модели Qwen2.5-14B...</i>';
    box.appendChild(resDiv);

    const sys = 'Ты стратегический гроссмейстер (999 IQ). Проведи глубокий разбор хода игрока в 3 коротких пунктах: 1) Скрытый подтекст и реакция оппонента через 2 хода; 2) Главная уязвимость фразы; 3) Идеальная формулировка уровня Архитектора.';
    let ans = null;
    if (window.ai) {
      ans = await window.ai('qwen2.5-coder:14b', sys, `Ситуация: "${sitText}". Ход игрока: "${userMove}"`, 220);
    }
    resDiv.innerHTML = `<b>🧠 [ГЛУБОКИЙ АУДИТ 14B]:</b><br>${(ans || '1) Оппонент попытается затянуть время. 2) Добавь жёсткий дедлайн. 3) «Фиксируем условия до 18:00 — работаем?»').replace(/\n/g,'<br>')}`;
    btn.style.display = 'none';
  };

  // Усиливаем Живой Суфлёр интеграцией с Золотой Книгой и ДНК-профилем
  const origPrompter = window.openRealPrompter;
  window.openRealPrompter = function() {
    if (origPrompter) origPrompter();
    setTimeout(() => {
      const runBtn = document.getElementById('pr-run');
      if (runBtn && !runBtn.dataset.dnaBound) {
        runBtn.dataset.dnaBound = '1';
        runBtn.innerText = '⚡ 3 ОТВЕТА 999 IQ (В ТВОЁМ СТИЛЕ)';
        runBtn.onclick = async () => {
          const msg = document.getElementById('pr-msg').value.trim();
          const goal = document.getElementById('pr-goal').value.trim() || 'Перехватить инициативу без оправданий';
          const out = document.getElementById('pr-out');
          if (!msg) return;
          out.innerHTML = '<div style="color:#4ade80;">⚡ Синтез ответа на базе твоей Золотой Книги и ДНК-речи...</div>';

          const book = JSON.parse(localStorage.getItem('abyss_golden_book_v1') || '[]').slice(0, 3).map(b => b.move).join(' | ');
          const twin = JSON.parse(localStorage.getItem('abyss_twin_memory_v1') || '[]').slice(0, 5).join(' | ');
          const sys = `Ты гроссмейстер переговоров 999 IQ. Опирайся на стиль и лучшие ходы самого пользователя: [${book || twin || 'коротко, прямо, без воды'}]. Сообщение собеседника: "${msg}". Цель: "${goal}". Дай 3 готовых коротких сообщения (строго без лишних пояснений):\n1) ЛЁГКИЙ СДВИГ РАМКИ: ...\n2) ЖЁСТКИЕ ГРАНИЦЫ: ...\n3) ХОД АРХИТЕКТОРА 999 IQ: ...`;

          const res = window.ai ? await window.ai('qwen2.5:3b', sys, msg, 220) : null;
          if (!res) { out.innerHTML = '<div style="color:#ef4444;">Проверь связь с Ollama.</div>'; return; }
          out.innerHTML = res.split('\n').map(x => x.trim()).filter(Boolean).map(line => {
            const clean = line.replace(/^\d+\)\s*[^:]+:\s*/i, '').replace(/^[«"]|[»"]$/g, '');
            return `<div style="background:#0f1714;border:1px solid #166534;padding:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <span style="font-size:13.5px;">${line}</span>
              <button class="btn" style="white-space:nowrap;background:#1e1b4b;border-color:#818cf8;" onclick="navigator.clipboard.writeText(decodeURIComponent('${encodeURIComponent(clean)}'));this.innerText='✔'">📋 КОПИРОВАТЬ</button>
            </div>`;
          }).join('');
        };
      }
    }, 60);
  };

  // Наблюдатель за чатом: добавляет кнопку «🧠 АУДИТ 14B» и продвигает Тотальный Штурм
  const pObs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('div[id^="m"]').forEach(box => {
      if (!box.dataset.auditBtn && box.innerText.includes('ОЦЕНКА:')) {
        box.dataset.auditBtn = '1';
        const userDivs = chat.querySelectorAll('div[style*="text-align:right"]');
        const lastUser = userDivs[userDivs.length - 1];
        const moveTxt = lastUser ? lastUser.innerText.replace(/^\[ТЫ\]:\s*/, '').split('\n')[0] : '';
        const sitTxt = (document.getElementById('as') || {}).innerText || '';

        const ab = document.createElement('button');
        ab.className = 'btn';
        ab.style.cssText = 'margin-top:6px;background:#1e1b4b;border-color:#f59e0b;color:#fde68a;font-size:11px;padding:4px 10px;';
        ab.innerText = '🧠 ГЛУБОКИЙ АУДИТ 14B (999 IQ)';
        ab.onclick = () => window.runDeep14BAudit(ab, moveTxt, sitTxt);
        box.appendChild(ab);
      }

      if (stormIdx >= 0 && !box.dataset.stormStepDone && (box.innerText.includes('ЗАЧТЕНО') || box.innerText.includes('ВЗЯТ') || box.innerText.includes('ПОБЕДА'))) {
        box.dataset.stormStepDone = '1';
        stormIdx++;
        if (stormIdx < STORM_STEPS.length) {
          setTimeout(loadStormStep, 1400);
        } else {
          stormIdx = -1;
          const st = JSON.parse(localStorage.getItem('abyss_17_real_v2') || '{"sk":{}}');
          STORM_STEPS.forEach(s => { st.sk[s.id] = Number(Math.min(100, (st.sk[s.id] || 2.0) + 1.8).toFixed(2)); });
          localStorage.setItem('abyss_17_real_v2', JSON.stringify(st));
          chat.innerHTML += `<div style="background:#170f29;border:1px solid #a855f7;padding:12px;color:#f3e8ff;font-size:13.5px;">🏆 <b>ТОТАЛЬНЫЙ ШТУРМ ПРОЙДЕН НА 100%!</b> Начислен бонус <b>+1.8% (×3)</b> сразу ко всем 5 веткам мышления!</div>`;
          chat.scrollTop = chat.scrollHeight;
        }
      }
    });
  });

  setInterval(() => {
    const hub = document.getElementById('cmd-hub-54');
    if (hub && !document.getElementById('btn-storm-999')) {
      const leftGrp = hub.querySelector('div');
      if (leftGrp) {
        const sb = document.createElement('button');
        sb.id = 'btn-storm-999'; sb.className = 'btn';
        sb.style.cssText = 'background:#3b0764;border-color:#c084fc;color:#f3e8ff;box-shadow:0 0 10px rgba(168,85,247,0.35);';
        sb.innerText = '⚡ ТОТАЛЬНЫЙ ШТУРМ (5 МЫШЛЕНИЙ)';
        sb.onclick = () => window.startTotalStorm();
        leftGrp.insertBefore(sb, leftGrp.firstChild);
      }
    }
  }, 500);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) pObs.observe(ch, { childList: true, subtree: true });
  });
})();
