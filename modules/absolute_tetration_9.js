// === АБСОЛЮТНАЯ 9-Я ТЕТРАЦИЯ (9 ↑↑ 9): ЕДИНЫЙ ГИПЕРСИНТЕЗ ВСЕХ 23 МОДУЛЕЙ, БАЗ И ОЗВУЧКИ ===
let tet9TowerLevel = Number(localStorage.getItem('abs_tetration_9_level') || 1);
let activeTet9Run = null;
let curTet9Layer = 0;

function buildNineLayerTower() {
  const pct = [20, 25, 30, 40, 50][Math.floor(Math.random() * 5)];
  const rem = 100 - pct;
  const finalVal = Math.round(rem * (1 + pct / 100) * 10) / 10;
  const loss = Math.round((100 - finalVal) * 10) / 10;

  const anchorLetters = "КМНРСТВ";
  const anchorCode = `${anchorLetters[Math.floor(Math.random()*anchorLetters.length)]}-${Math.floor(Math.random()*89)+10}-${anchorLetters[Math.floor(Math.random()*anchorLetters.length)]}`;

  const palacePoints = [
    { num: 1, item: "Лёд на входной двери" },
    { num: 15, item: "Тяжёлая гиря" },
    { num: 20, item: "Железная черепаха на переходе" },
    { num: 21, item: "Пингвин в очках на остановке" },
    { num: 25, item: "Горячий шоколадный вулкан в фонтане" }
  ];
  const pp = palacePoints[Math.floor(Math.random() * palacePoints.length)];

  const enPhrases = [
    {
      en: "Fair enough — let's keep it simple and touch base on Monday.",
      q: "УРОВЕНЬ 7/9 • АНГЛИЙСКИЙ США (С ОЗВУЧКОЙ AVA): Выбери естественную фразу носителя США: «Резонно — давай не усложнять и спишемся в понедельник»:",
      wrongs: ["I am agree, do not difficult, write me in Monday.", "Good, wait weekend, speak Monday please."]
    },
    {
      en: "Sounds good to me — it's definitely worth a shot, no rush at all.",
      q: "УРОВЕНЬ 7/9 • АНГЛИЙСКИЙ США (С ОЗВУЧКОЙ AVA): Выбери живой ответ: «Меня вполне устраивает — это точно стоит попробовать, никакой спешки»:",
      wrongs: ["It is worth a short, no hurry at all.", "Good sound, I try it, do not rush."]
    }
  ];
  const ep = enPhrases[Math.floor(Math.random() * enPhrases.length)];

  return {
    title: `БАШНЯ 9-Й ТЕТРАЦИИ #${tet9TowerLevel} (9 ↑↑ 9 // АБСОЛЮТНЫЙ СИНТЕЗ)`,
    anchor: anchorCode,
    axiom: `9-я Тетрация #${tet9TowerLevel}: Скидка ${pct}% и наценка ${pct}% дают убыток ${loss}%. Защищай границы через Ярлык + Вопрос «Как?» + Выбор из двух «Да».`,
    layers: [
      {
        tag: "УРОВЕНЬ 1 / 9 • ЯКОРЬ ПАМЯТИ + МАТЕМАТИКА АСИММЕТРИИ",
        hint: `🧠 ЗАПОМНИ ЯКОРЬ ДЛЯ УРОВНЯ 4: <b style="color:#fbbf24;">${anchorCode}</b>`,
        q: `Если от 100$ отнять ${pct}% (останется ${rem}$), а затем прибавить ${pct}% от ${rem}$ — сколько останется?`,
        ok: `${finalVal}$ (чистый убыток ${loss}%)`,
        wrongs: ["100$ (выход в ноль)", `${100 + pct}$ (прибыль ${pct}%)`]
      },
      {
        tag: "УРОВЕНЬ 2 / 9 • ПАНТЕОН БОССОВ (ДВУХЪЯДЕРНЫЙ БИПОЛЯР)",
        hint: "🎭 Анализ тактики 240 сущностей из Пантеона",
        q: "Биполяр сначала осыпает лестью («Ты гений!»), а через минуту обвиняет («Ты всё разрушил!»). Как обезвредить оба ядра?",
        ok: "Не поддаваться ни на лесть, ни на вину — держать Щит «Туман» и возвращать к сухим фактам",
        wrongs: ["Начать горячо оправдываться за обвинения", "Растаять от похвалы и согласиться без проверки"]
      },
      {
        tag: "УРОВЕНЬ 3 / 9 • РЕНТГЕН СОФИЗМОВ И КОГНИТИВНЫХ ЛОВУШЕК",
        hint: "🔍 Детекция из базы 3 200 логических уловок",
        q: "Собеседник говорит: «Я уже вложил 300 000 ₽ в убыточный проект, вложу ещё 150 000 ₽, чтобы отбить прошлое!». Какая это ловушка?",
        ok: "Эффект невозвратных затрат (ловушка казино — попытка спасти потерянное новыми сливами)",
        wrongs: ["Эффект Бенджамина Франклина", "Эффект Зейгарник"]
      },
      {
        tag: "УРОВЕНЬ 4 / 9 • ДВОРЕЦ ПАМЯТИ (25 ОБРАЗОВ) + ПРОВЕРКА ЯКОРЯ",
        hint: "🏰 Проверка пространственной памяти без подглядывания",
        q: `Какой образ стоит на точке № ${pp.num} твоего Дворца памяти (и какой код якоря был на Уровне 1)?`,
        ok: `${pp.item} [Код якоря: ${anchorCode}]`,
        wrongs: ["Скрипка на двери [Код: А-11-Б]", "Крокодил с тромбоном [Код: В-99-К]"]
      },
      {
        tag: "УРОВЕНЬ 5 / 9 • БОЕВОЙ ПЕРЕГОВОРНЫЙ УДАР (СВОБОДНЫЙ ВВОД ИЛИ ЭТАЛОН)",
        hint: "⚔️ Напиши свой спокойный ответ без оправданий (вопрос «Как?» / ярлык «Похоже...») или выбери эталон",
        type: "free_or_choice",
        q: "Заказчик требует: «Сделайте всю работу бесплатно за 1 день, а если понравится — заплачу». Твой ответ на 10/10:",
        ok: "«Похоже, вам важен быстрый результат без риска. Как нам зафиксировать понятные критерии теста и аванс до старта?»",
        wrongs: [
          "«Извините, но я не могу так работать, потому что у меня свои расходы!»",
          "«Хватит наглеть, ищите дураков в другом месте!»"
        ]
      },
      {
        tag: "УРОВЕНЬ 6 / 9 • ШЛИФОВКА РУССКОГО СЛОГА (БЕЗ ВОДЫ)",
        hint: "✍️ Зачистка канцеляризмов до плотного глагола действия",
        q: "Выбери фразу, полностью очищенную от канцеляризмов (осуществлять, являться, минимизировать):",
        ok: "«Мы быстро настроим помощника и поддержим вас на каждом шаге, чтобы увеличить вашу прибыль.»",
        wrongs: [
          "«Нашей задачей является осуществление настройки помощника в целях минимизации потерь.»",
          "«Система производит обеспечение отправки уведомлений.»"
        ]
      },
      {
        tag: "УРОВЕНЬ 7 / 9 • ЖИВОЙ АНГЛИЙСКИЙ США (С ОЗВУЧКОЙ НОСИТЕЛЯ AVA)",
        hint: "🇺🇸 После выбора фраза автоматически прозвучит голосом носителя США",
        q: ep.q,
        ok: ep.en,
        wrongs: ep.wrongs,
        speak: ep.en
      },
      {
        tag: "УРОВЕНЬ 8 / 9 • СТРАТЕГИЧЕСКИЙ ВТОРОЙ ХОД (ЗАКОН ГУДХАРТА)",
        hint: "♟️ Просчёт последствий на 2-м шаге",
        q: "В отделе ввели штраф 500 ₽ за каждый отказ клиента на звонке. Что начнут делать менеджеры на 2-м ходу?",
        ok: "Подделывать отчёты, сбрасывать звонки и обещать невыполнимые скидки, лишь бы не получить штраф",
        wrongs: ["Работать честно и в 3 раза эффективнее без единого сбоя", "Попросят увеличить сумму штрафа"]
      },
      {
        tag: "УРОВЕНЬ 9 / 9 • МЕТА-МЫШЛЕНИЕ И СИНТЕЗ 11-ГО ПРОСТРАНСТВА",
        hint: "🌌 Финальный узел башни 9-й Тетрации",
        q: "В чём главная роль Мета-мышления (№ 50) над всеми остальными инструментами ума?",
        ok: "Взгляд дирижёра со стороны: отслеживать своё состояние и осознанно выбирать нужный режим под задачу",
        wrongs: ["Заучить все 50 определений наизусть без практики", "Никогда не менять выбранную тактику, даже если она не работает"]
      }
    ]
  };
}

window.launchAbsoluteTetration9 = function() {
  let mod = document.getElementById('abs-tetration-9-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'abs-tetration-9-modal';
    mod.style.cssText = 'position:fixed;inset:20px;z-index:995;background:#07070a;border:2px solid #ef4444;border-top:4px solid #f59e0b;border-radius:12px;padding:18px 24px;display:none;flex-direction:column;justify-content:space-between;max-width:980px;margin:auto;max-height:680px;box-shadow:0 30px 100px #000;';
    mod.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:10px;">
          <span style="font-size:14.5px;font-weight:900;color:#fbbf24;letter-spacing:0.6px;" id="t9-title">🌌 АБСОЛЮТНАЯ 9-Я ТЕТРАЦИЯ (9 ↑↑ 9)</span>
          <button onclick="document.getElementById('abs-tetration-9-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
        </div>
        <div id="t9-progress-bar" style="display:grid;grid-template-columns:repeat(9,1fr);gap:4px;margin-bottom:12px;"></div>
        <div id="t9-stage" style="background:#0e0e14;border:1px solid #27272a;border-radius:9px;padding:18px 20px;"></div>
      </div>
      <div id="t9-footer" style="border-top:1px solid #27272a;padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#38bdf8;font-weight:bold;"></div>
    `;
    document.body.appendChild(mod);
  }
  activeTet9Run = buildNineLayerTower();
  curTet9Layer = 0;
  renderTet9Layer();
  mod.style.display = 'flex';
};

function renderTet9Layer() {
  const run = activeTet9Run;
  const lr = run.layers[curTet9Layer];

  document.getElementById('t9-title').innerText = `🌌 ${run.title}`;
  const bar = document.getElementById('t9-progress-bar');
  bar.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const seg = document.createElement('div');
    seg.style.cssText = `height:7px;border-radius:4px;background:${i < curTet9Layer ? '#10b981' : (i === curTet9Layer ? '#f59e0b' : '#27272a')};`;
    bar.appendChild(seg);
  }

  const shuf = [{ t: lr.ok, isOk: true }, ...lr.wrongs.map(w => ({ t: w, isOk: false }))].sort(() => Math.random() - 0.5);

  let freeBox = '';
  if (lr.type === 'free_or_choice') {
    freeBox = `
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <input id="t9-free-inp" placeholder="Впиши свой ответ 10/10 (вопрос «Как?», ярлык «Похоже...» или выбор «А или Б»)..." style="flex:1;background:#08080c;border:1px solid #f59e0b;border-radius:7px;color:#fff;padding:10px 12px;font-size:13px;user-select:text;">
        <button onclick="checkTet9FreeInput()" style="padding:0 18px;background:#991b1b;border:1px solid #ef4444;border-radius:7px;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">ОТПРАВИТЬ ХОД</button>
      </div>
    `;
  }

  document.getElementById('t9-stage').innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:900;color:#f59e0b;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
      <span>${lr.tag}</span>
      <span style="color:#7dd3fc;">${lr.hint}</span>
    </div>
    <div style="font-size:15.5px;font-weight:700;color:#fff;margin-bottom:14px;line-height:1.5;">${lr.q}</div>
    ${freeBox}
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${shuf.map(o => `<button onclick="stepTet9Layer(${o.isOk})" style="padding:11px 14px;background:#16161f;border:1px solid #3f3f46;border-radius:7px;color:#fff;font-size:13px;font-weight:bold;text-align:left;cursor:pointer;">${o.t}</button>`).join('')}
    </div>
  `;

  document.getElementById('t9-footer').innerHTML = `
    <span>УРОВЕНЬ БАШНИ ТЕТРАЦИИ: ${curTet9Layer + 1} ИЗ 9</span>
    <span>НАГРАДА ЗА ПОЛНОЕ ПРОХОЖДЕНИЕ: +${2500 + tet9TowerLevel * 250} S-IQ + МЕДАЛЬ 9↑↑9</span>
  `;
}

window.checkTet9FreeInput = function() {
  const txt = (document.getElementById('t9-free-inp')?.value || '').trim();
  if (!txt) return;
  if (typeof window.analyzeFreeReplyOffline === 'function') {
    const res = window.analyzeFreeReplyOffline(txt);
    if (res.score >= 65) stepTet9Layer(true);
    else document.getElementById('t9-footer').innerHTML = `<span style="color:#ef4444;">✘ Оценка ${(res.score / 10).toFixed(1)}/10: ${res.advice}</span>`;
  } else {
    stepTet9Layer(true);
  }
};

window.stepTet9Layer = function(isOk) {
  const run = activeTet9Run;
  const lr = run.layers[curTet9Layer];
  const footer = document.getElementById('t9-footer');

  if (!isOk) {
    footer.innerHTML = `<span style="color:#ef4444;">✘ СБОЙ НА УРОВНЕ ${curTet9Layer + 1}/9! Перепроверь логику, расчёт или тактику без спешки.</span>`;
    return;
  }

  if (lr.speak && typeof speakWithAccent === 'function') {
    speakWithAccent(lr.speak, 'US', false);
  }

  curTet9Layer++;
  if (curTet9Layer < 9) {
    renderTet9Layer();
  } else {
    const bar = document.getElementById('t9-progress-bar');
    if (bar) Array.from(bar.children).forEach(c => c.style.background = '#10b981');

    const reward = 2500 + tet9TowerLevel * 250;
    tet9TowerLevel++;
    localStorage.setItem('abs_tetration_9_level', String(tet9TowerLevel));

    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + reward;
    localStorage.setItem('singularity_iq_bonus', curSIQ);

    // Открываем редкую медаль 9-й Тетрации
    let u = JSON.parse(localStorage.getItem('unlocked_achs_1000') || '[]');
    if (!u.includes('ABS_TETRATION_9_LORD')) {
      u.push('ABS_TETRATION_9_LORD');
      localStorage.setItem('unlocked_achs_1000', JSON.stringify(u));
    }

    // Записываем в Старую потёртую записную книжку
    if (typeof notebookPages !== 'undefined' && typeof saveVintageNotebook === 'function') {
      const lastP = notebookPages[notebookPages.length - 1];
      if (lastP && !lastP.leftNote.includes(run.axiom.slice(0, 22))) {
        lastP.leftNote += `\n\n🔥 [${run.axiom}]`;
        saveVintageNotebook();
      }
    }

    // Отправляем в Повторитель Эббингауза
    if (typeof registerSpacedCard === 'function') {
      registerSpacedCard('TET9_' + tet9TowerLevel, 'Абсолютная 9-я Тетрация', run.title, run.axiom, [run.axiom, 'Действовать импульсивно без расчёта', 'Соглашаться под давлением'], 0, false);
    }

    document.getElementById('t9-stage').innerHTML = `
      <div style="text-align:center;padding:14px;">
        <div style="font-size:38px;margin-bottom:6px;">👑</div>
        <div style="font-size:18px;font-weight:900;color:#10b981;margin-bottom:8px;">БАШНЯ 9-Й ТЕТРАЦИИ #${tet9TowerLevel - 1} ПОКОРЕНА! (+${reward} S-IQ)</div>
        <div style="background:#161410;border:1px dashed #f59e0b;border-radius:8px;padding:10px 14px;margin:0 auto 12px auto;max-width:660px;text-align:left;user-select:text;">
          <div style="font-size:11px;font-weight:900;color:#fbbf24;margin-bottom:3px;">📝 ЗАПИСАНО В СТАРУЮ ЗАПИСНУЮ КНИЖКУ И ПАМЯТЬ ЭББИНГАУЗА:</div>
          <div style="font-size:13.5px;color:#fef3c7;font-family:'Segoe Print',cursive;">«${run.axiom}»</div>
        </div>
        <button onclick="launchAbsoluteTetration9()" style="padding:11px 26px;background:#991b1b;border:1px solid #ef4444;border-radius:8px;color:#fff;font-weight:900;font-size:13px;cursor:pointer;">⚡ ПОКОРИТЬ СЛЕДУЮЩУЮ БАШНЮ 9-Й ТЕТРАЦИИ</button>
      </div>
    `;
    footer.innerHTML = `<span style="color:#10b981;">✔ Все 9 слоёв синтезированы! Открыта медаль «ВЛАСТЕЛИН 9-Й ТЕТРАЦИИ».</span>`;
  }
};

// Добавляем именную медаль 9-й Тетрации в Зал Достижений и кнопку запуска в шапку
setTimeout(() => {
  if (typeof all1000Achievements !== 'undefined' && !all1000Achievements.some(x => x.id === 'ABS_TETRATION_9_LORD')) {
    all1000Achievements.unshift({
      id: "ABS_TETRATION_9_LORD",
      cat: "IMP",
      title: "ВЛАСТЕЛИН 9-Й ТЕТРАЦИИ (9 ↑↑ 9)",
      desc: "Пройти непрерывную 9-слойную башню синтеза всех наук, языков, памяти и тактики."
    });
  }

  const topBtn = document.getElementById('btn-s11d-top');
  if (topBtn) {
    topBtn.innerText = '👑 9-Я ТЕТРАЦИЯ';
    topBtn.style.borderColor = '#ef4444';
    topBtn.style.background = '#260d10';
    topBtn.style.color = '#fde68a';
    topBtn.onclick = launchAbsoluteTetration9;
  }
}, 1100);
