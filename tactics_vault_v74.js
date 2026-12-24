(function(){
  const ACH_KEY = 'abyss_achievements_v74';
  const TRICKS = [
    ['Ложная дилемма', 'Оппонент навязывает выбор только из 2 невыгодных вариантов («Либо так, либо никак»).', 'Вскрой искусственное ограничение и предложи 3-й рабочий вариант.', 'sof'],
    ['Искусственный дедлайн', 'Давление срочностью («Решай прямо сейчас, через 5 минут предложение сгорит»).', 'Сбрось темп: «Если решение нужно прямо сейчас — мой ответ нет. Если готовы обсудить спокойно — вернёмся завтра».', 'cld'],
    ['Апелляция к вине', 'Попытка заставить тебя оправдываться («Если тебе не плевать, ты поможешь бесплатно»).', 'Отдели эмоции от фактов: «Я ценю нашу работу, но бесплатные переработки не вписываются в мой график».', 'met'],
    ['Сдвиг ворот', 'После выполнения договорённости собеседник требует ещё больше за ту же цену.', 'Зафиксируй исходную точку: «Этап А закрыт по плану. Новые задачи оформляем отдельным расчётом».', 'frt'],
    ['Обесценивание опыта', 'Атака на статус («Да что ты понимаешь, у тебя опыта мало»).', 'Не защищайся — переведи фокус на цифры и результат: «Давайте проверим мой расчёт на конкретных цифрах».', 'cld'],
    ['Подвешенное ожидание', 'Уход от ответа («Посмотрим, ближе к делу спишемся»).', 'Забери инициативу: «Не люблю подвешенные планы, поэтому занимаю этот день. Фиксируем четверг в 19:00?»', 'gam']
  ];

  function unlockAch(id, title) {
    const db = JSON.parse(localStorage.getItem(ACH_KEY) || '{}');
    if (db[id]) return;
    db[id] = { title, date: new Date().toLocaleDateString('ru-RU') };
    localStorage.setItem(ACH_KEY, JSON.stringify(db));
    const ch = document.getElementById('chat');
    if (ch) {
      ch.innerHTML += `<div style="background:#1c1908;border:1px solid #eab308;padding:8px;color:#fef08a;font-size:12px;">🏆 <b>ОТКРЫТО ДОСТИЖЕНИЕ:</b> «${title}»</div>`;
    }
  }

  // 1. Анализатор целой переписки (поиск точки потери контроля)
  window.openChatAnalyzer74 = function() {
    let m = document.getElementById('modal-chat-74');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-chat-74';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(4,5,8,0.97);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas';
      document.body.appendChild(m);
    }
    m.innerHTML = `<div style="max-width:860px;margin:0 auto;border:1px solid #06b6d4;background:#090d12;padding:20px;border-radius:6px">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #164e63;padding-bottom:10px">
        <b style="color:#22d3ee;font-size:17px">🔬 РЕНТГЕН ЦЕЛОЙ ПЕРЕПИСКИ (ПОИСК ТОЧКИ ПОТЕРИ ИНИЦИАТИВЫ)</b>
        <button class="btn" onclick="document.getElementById('modal-chat-74').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>
      <div style="font-size:12px;color:#94a3b8;margin-top:10px">Вставь фрагмент реального диалога (пометь реплики как «Я: ...» и «Он/Она: ...»):</div>
      <textarea id="ca-text" rows="6" placeholder="Я: Привет, давай встретимся завтра в 19:00&#10;Она: Ой, не знаю, завтра дел много, посмотрим&#10;Я: Ну пожалуйста, я очень хочу увидеться, ради тебя всё отменил..." style="width:100%;box-sizing:border-box;margin-top:6px;background:#05080c;border:1px solid #0891b2;color:#fff;padding:10px;font-size:13px"></textarea>
      <button class="btn" style="background:#0e7490;border-color:#22d3ee;margin-top:8px;padding:9px 16px" id="ca-run">⚡ РАЗОБРАТЬ ДИАЛОГ ПО КОСТОЧКАМ</button>
      <div id="ca-out" style="margin-top:12px;font-size:13px;line-height:1.5"></div>
    </div>`;
    m.style.display = 'block';

    document.getElementById('ca-run').onclick = async () => {
      const txt = document.getElementById('ca-text').value.trim();
      const out = document.getElementById('ca-out');
      if (!txt) return;
      out.innerHTML = '<div style="color:#22d3ee">⚡ Qwen2.5 ищет точку перелома и манипуляции в диалоге...</div>';
      const sys = 'Ты эксперт по переговорам и профайлингу. Разбери переписку пользователя строго по 3 пунктам: 1) ТОЧКА ПОТЕРИ КОНТРОЛЯ (где именно пользователь отдал инициативу или начал оправдываться); 2) УЛОВКА СОБЕСЕДНИКА (какой приём использовал оппонент); 3) ПЕРЕПИСАННЫЙ ХОД 999 IQ (как нужно было ответить в ключевой момент).';
      const res = window.ai ? await window.ai('qwen2.5:3b', sys, txt, 240) : null;
      out.innerHTML = `<div style="background:#0c151d;border-left:4px solid #06b6d4;padding:12px">${(res || '1) Потеря контроля: переход в уговоры и позицию снизу.\n2) Уловка: подвешенное ожидание («посмотрим»).\n3) Ход 999 IQ: «Не люблю подвешенные планы, поэтому завтра занимаю своими делами. Давай в четверг в 19:00?»').replace(/\n/g,'<br>')}</div>`;
    };
  };

  // 2. Справочник уловок + Зал Трофеев
  window.openVault74 = function() {
    let m = document.getElementById('modal-vault-74');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-vault-74';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(4,5,8,0.97);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas';
      document.body.appendChild(m);
    }
    const achs = JSON.parse(localStorage.getItem(ACH_KEY) || '{}');
    const achList = [
      ['sniper', '🎯 Снайпер (победа фразой ≤ 8 слов)'],
      ['ice', '🧊 Ледяная скала (победа без единого бага)'],
      ['blind3', '🙈 Слепой гроссмейстер (победа в Слепом расчёте)'],
      ['surv5', '🔥 Неуязвимый (серия ≥ 5 в Выживании)']
    ].map(([id, name]) => `<div style="padding:8px 12px;background:${achs[id]?'#181508':'#0f1015'};border:1px solid ${achs[id]?'#eab308':'#27272a'};color:${achs[id]?'#fde047':'#6b7280'};font-size:12px">${achs[id]?'🏆':'🔒'} ${name}</div>`).join('');

    const tricksHtml = TRICKS.map(([title, desc, counter, modeId]) => `
      <div style="background:#0f1118;border:1px solid #1e293b;border-left:4px solid #f43f5e;padding:11px;margin-bottom:8px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <b style="color:#fda4af;font-size:13.5px">🛡️ ${title}</b>
          <button class="btn" style="padding:4px 10px;font-size:11px" onclick="document.getElementById('modal-vault-74').style.display='none';if(window.openM)window.openM(window.M17.find(x=>x[0]==='${modeId}'))">⚔️ ОТРАБОТАТЬ В БОЮ</button>
        </div>
        <div style="font-size:12px;color:#94a3b8;margin:4px 0">${desc}</div>
        <div style="font-size:12px;color:#a7f3d0"><b>Контр-приём:</b> ${counter}</div>
      </div>`).join('');

    m.innerHTML = `<div style="max-width:900px;margin:0 auto;border:1px solid #f43f5e;background:#0a0b10;padding:20px;border-radius:6px">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px">
        <b style="color:#fb7185;font-size:17px">🏆 ЗАЛ ТРОФЕЕВ И БАЗА ПЕРЕГОВОРНЫХ УЛОВОК</b>
        <button class="btn" onclick="document.getElementById('modal-vault-74').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin:12px 0">${achList}</div>
      <div style="margin-top:14px;font-size:12px;color:#cbd5e1;font-weight:700;margin-bottom:8px">СПРАВОЧНИК ПСИХОЛОГИЧЕСКИХ ЛОВУШЕК И КОНТР-УДАРОВ:</div>
      ${tricksHtml}
    </div>`;
    m.style.display = 'block';
  };

  // Авто-проверка достижений в чате
  const achObs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('div[id^="m"]').forEach(box => {
      if (!box.dataset.ach74 && (box.innerText.includes('ЗАЧТЕНО') || box.innerText.includes('ПОБЕДА'))) {
        box.dataset.ach74 = '1';
        const userDivs = chat.querySelectorAll('div[style*="text-align:right"]');
        const lastU = userDivs[userDivs.length - 1];
        if (lastU) {
          const clean = lastU.innerText.replace(/^РАУНД \d+ ИЗ 3\s*/,'').replace(/^\[ТЫ\]:\s*/,'').split('\n')[0];
          if (clean.split(/\s+/).filter(Boolean).length <= 8) unlockAch('sniper', 'Снайпер (победа ≤ 8 слов)');
          if (lastU.innerText.includes('ЧИСТАЯ ЛОГИКА')) unlockAch('ice', 'Ледяная скала (победа без багов)');
        }
        if (box.innerText.includes('Слепого расчёта')) unlockAch('blind3', 'Слепой гроссмейстер');
      }
    });
    if (parseInt(localStorage.getItem('abyss_survival_best_v1') || '0', 10) >= 5) {
      unlockAch('surv5', 'Неуязвимый (5 побед в Выживании)');
    }
  });

  setInterval(() => {
    const menus = document.querySelectorAll('#neat-hub-62 .dd62-m');
    if (menus[1] && !menus[1].dataset.v74) {
      menus[1].dataset.v74 = '1';
      menus[1].innerHTML += `<div class="dd62-i" onclick="window.openChatAnalyzer74()"><span>🔬 Рентген целой переписки</span><span style="color:#22d3ee;font-size:10px">PRO</span></div>`;
      menus[1].innerHTML += `<div class="dd62-i" onclick="window.openVault74()"><span>🏆 Трофеи и База Уловок</span><span style="color:#fb7185;font-size:10px">TOP</span></div>`;
    }
  }, 900);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) achObs.observe(ch, { childList: true, subtree: true });
  });
})();
