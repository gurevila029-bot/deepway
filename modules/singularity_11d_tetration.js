// === СИНГУЛЯРНОСТЬ 11-ГО ПРОСТРАНСТВА: УРОВЕНЬ ТЕТРАЦИИ (БЕСКОНЕЧНЫЙ ГЕНЕРАТОР + СВОБОДНЫЙ ВВОД + ВЫЖИМКА В ТЕТРАДЬ) ===
let tetrationDepth = Number(localStorage.getItem('tetration_11d_depth') || 1);
let activeTetrationProtocol = null;
let curTetrationStep = 0;

function generateInfiniteTetrationProtocol() {
  // 1. Случайная математико-физическая модель
  const mathTypes = [
    () => {
      const pct = [20, 25, 30, 40, 50][Math.floor(Math.random() * 5)];
      const rem = 100 - pct;
      const finalVal = Math.round(rem * (1 + pct / 100) * 10) / 10;
      const loss = Math.round((100 - finalVal) * 10) / 10;
      return {
        story: `Партнёр предлагает: «Снизь цену на ${pct}% сейчас, а на следующем заказе добавим +${pct}% сверху — выйдешь в плюс!».`,
        q1: `СЛОЙ 1 • МАТЕМАТИКА: Если от 100$ отнять ${pct}% (останется ${rem}$), а потом прибавить ${pct}% от ${rem}$ — сколько останется?`,
        ok1: `${finalVal}$ (чистый убыток ${loss}%)`,
        w1: ["100$ (выход в ноль)", `${100 + pct}$ (прибыль ${pct}%)`],
        shortNote: `Скидка ${pct}% и наценка ${pct}% всегда дают убыток ${loss}%. Считай от новой базы.`
      };
    },
    () => {
      const mult = [2, 3, 4][Math.floor(Math.random() * 3)];
      const sq = mult * mult;
      return {
        story: `В переписке оппонент взвинчивает темп и требует решить вопрос в ${mult} раза быстрее без проверки.`,
        q1: `СЛОЙ 1 • ФИЗИКА ИМПУЛЬСА (E = mv²/2): Во сколько раз вырастет разрушительная энергия столкновения при росте скорости в ${mult} раза?`,
        ok1: `В ${sq} раз (квадрат скорости: ${mult}² = ${sq})`,
        w1: [`В ${mult} раз`, `В ${mult * 2} раз`],
        shortNote: `Рост скорости спора в ${mult} раза бьёт сильнее в ${sq} раз. Замедляй темп.`
      };
    },
    () => {
      const hrs = [2, 3, 4][Math.floor(Math.random() * 3)];
      const monthHrs = hrs * 30;
      return {
        story: `Владелец бизнеса говорит: «Зачем мне автоматизация? Я сам трачу по ${hrs} часа в день на рутину — мне не сложно».`,
        q1: `СЛОЙ 1 • ЦЕНА БЕЗДЕЙСТВИЯ: Сколько часов жизни в месяц (30 дней) сгорает на этой рутине?`,
        ok1: `${monthHrs} часов в месяц`,
        w1: [`${hrs * 10} часов в месяц`, `${hrs * 7} часов в месяц`],
        shortNote: `${hrs} ч/день = ${monthHrs} ч/мес впустую. Считай цену бездействия на дистанции.`
      };
    }
  ];

  // 2. Случайный софизм или когнитивная ловушка
  const trapsPool = [
    {
      q2: "СЛОЙ 2 • ДЕТЕКЦИЯ ЛОВУШКИ: Оппонент ставит ультиматум: «Либо соглашаешься на мои условия без правок прямо сейчас, либо расходимся!». Что это за приём?",
      ok2: "Ложная дилемма + искусственный дефицит времени (навязывание выбора из двух плохих вариантов)",
      w2: ["Эффект Бенджамина Франклина", "Ошибка выжившего"]
    },
    {
      q2: "СЛОЙ 2 • ДЕТЕКЦИЯ ЛОВУШКИ: Собеседник говорит: «Все нормальные компании уже работают по этой схеме, один ты тормозишь и сомневаешься!». Какая это уловка?",
      ok2: "Апелляция к большинству (давление через вымышленный консенсус без фактов)",
      w2: ["Бритва Хэнлона", "Эффект Зейгарник"]
    },
    {
      q2: "СЛОЙ 2 • ДЕТЕКЦИЯ ЛОВУШКИ: Клиент совершил ошибку, но переводит тему: «Посмотрите, каким сухим тоном вы мне отвечаете!». Какой приём он включил?",
      ok2: "Тон-полисинг / Ad Hominem (увод от сути факта к обсуждению формы речи)",
      w2: ["Эффект промаха", "Закон Гудхарта"]
    }
  ];

  // 3. Живые фразы США для 4-го слоя
  const enPool = [
    {
      q4: "СЛОЙ 4 • ДЕЛОВОЙ АНГЛИЙСКИЙ (США): Как спокойно ответить: «Резонно, никакой спешки — давай спишемся в понедельник»?",
      ok4: "Fair enough, no rush at all. Let's touch base on Monday!",
      w4: ["I am agree, do not hurry, write me in Monday.", "Good, wait weekend, speak Monday please."]
    },
    {
      q4: "СЛОЙ 4 • ДЕЛОВОЙ АНГЛИЙСКИЙ (США): Как сказать: «Звучит отлично — это точно стоит попробовать, только давай не усложнять»?",
      ok4: "Sounds good to me — it's definitely worth a shot, just keep it simple.",
      w4: ["It is worth a short, keep it simlpe.", "Good sound, try it, no difficult."]
    },
    {
      q4: "СЛОЙ 4 • ДЕЛОВОЙ АНГЛИЙСКИЙ (США): Как ответить: «Без проблем, я разберусь с этим и буду держать тебя в курсе»?",
      ok4: "No worries at all — I'll look into it and keep you posted!",
      w4: ["No problem, I look this and tell you.", "Do not worry, I make it later."]
    }
  ];

  const m = mathTypes[Math.floor(Math.random() * mathTypes.length)]();
  const tr = trapsPool[Math.floor(Math.random() * trapsPool.length)];
  const en = enPool[Math.floor(Math.random() * enPool.length)];

  return {
    code: `TETRATION-11D // ГЛУБИНА УРОВНЯ: ${tetrationDepth}`,
    story: m.story,
    shortNote: m.shortNote,
    steps: [
      { type: "choice", q: m.q1, ok: m.ok1, wrongs: m.w1 },
      { type: "choice", q: tr.q2, ok: tr.ok2, wrongs: tr.w2 },
      {
        type: "free_or_choice",
        q: "СЛОЙ 3 • ТВОЙ БОЕВОЙ ОТВЕТ (10/10): Напиши свой спокойный ответ без оправданий (используй ярлык «Похоже...», вопрос «Как?» или выбор «А или Б») — или выбери эталон ниже:",
        ok: "«Похоже, нам обоим важен надёжный результат. Как нам зафиксировать понятные условия теста, чтобы никто не рисковал вслепую?»",
        wrongs: [
          "«Извините, но я не могу так работать, потому что у меня свои правила!»",
          "«Хватит на меня давить, сами виноваты!»"
        ]
      },
      { type: "choice", q: en.q4, ok: en.ok4, wrongs: en.w4, speak: en.ok4 }
    ]
  };
}

window.launch11thDimensionSynthesis = function() {
  let mod = document.getElementById('singularity-11d-5x-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'singularity-11d-5x-modal';
    mod.style.cssText = 'position:fixed;inset:24px;z-index:990;background:#08080c;border:2px solid #f59e0b;border-radius:12px;padding:18px 24px;display:none;flex-direction:column;justify-content:space-between;max-width:950px;margin:auto;max-height:660px;box-shadow:0 30px 90px #000;';
    mod.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:10px;">
          <span style="font-size:14px;font-weight:900;color:#fbbf24;letter-spacing:0.6px;">🌌 СИНГУЛЯРНОСТЬ 11D // УРОВЕНЬ ТЕТРАЦИИ (БЕСКОНЕЧНЫЙ СИНТЕЗ)</span>
          <button onclick="document.getElementById('singularity-11d-5x-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
        </div>
        <div id="s11d-header" style="background:#14120e;border:1px solid #78350f;border-radius:8px;padding:11px 14px;margin-bottom:10px;"></div>
        <div id="s11d-stage" style="background:#0f0f15;border:1px solid #27272a;border-radius:8px;padding:16px 18px;"></div>
      </div>
      <div id="s11d-footer" style="border-top:1px solid #27272a;padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#38bdf8;font-weight:bold;"></div>
    `;
    document.body.appendChild(mod);
  }
  activeTetrationProtocol = generateInfiniteTetrationProtocol();
  curTetrationStep = 0;
  renderTetrationStep();
  mod.style.display = 'flex';
};

function renderTetrationStep() {
  const sc = activeTetrationProtocol;
  const stObj = sc.steps[curTetrationStep];

  document.getElementById('s11d-header').innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:900;color:#f59e0b;margin-bottom:4px;">
      <span>${sc.code}</span>
      <span>ГЛУБИНА ТЕТРАЦИИ: ${tetrationDepth} ↑↑ 2</span>
    </div>
    <div style="font-size:14px;color:#f4f4f5;line-height:1.5;">${sc.story}</div>
  `;

  const shuf = [{ t: stObj.ok, isOk: true }, ...stObj.wrongs.map(w => ({ t: w, isOk: false }))].sort(() => Math.random() - 0.5);

  let freeInputHtml = '';
  if (stObj.type === 'free_or_choice') {
    freeInputHtml = `
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <input id="tetration-free-inp" placeholder="Впиши свой вариант ответа (вопрос «Как?», ярлык «Похоже...» или выбор «А или Б»)..." style="flex:1;background:#08080c;border:1px solid #f59e0b;border-radius:7px;color:#fff;padding:10px 12px;font-size:13px;user-select:text;">
        <button onclick="submitTetrationFreeReply()" style="padding:0 18px;background:#991b1b;border:1px solid #ef4444;border-radius:7px;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">ОТПРАВИТЬ СВОЙ ХОД</button>
      </div>
    `;
  }

  document.getElementById('s11d-stage').innerHTML = `
    <div style="font-size:15px;font-weight:700;color:#fff;margin-bottom:12px;line-height:1.45;">${stObj.q}</div>
    ${freeInputHtml}
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${shuf.map(o => `<button onclick="advanceTetrationStep(${o.isOk})" style="padding:11px 14px;background:#16161f;border:1px solid #3f3f46;border-radius:7px;color:#fff;font-size:13px;font-weight:bold;text-align:left;cursor:pointer;">${o.t}</button>`).join('')}
    </div>
  `;

  document.getElementById('s11d-footer').innerHTML = `
    <span>ЭТАП СИНТЕЗА: ${curTetrationStep + 1} ИЗ 4</span>
    <span>НАГРАДА: +${800 + tetrationDepth * 100} S-IQ + ЗАПИСЬ В ТЕТРАДЬ</span>
  `;
}

window.submitTetrationFreeReply = function() {
  const inp = document.getElementById('tetration-free-inp');
  const txt = (inp ? inp.value : '').trim();
  if (!txt) return;

  if (typeof window.analyzeFreeReplyOffline === 'function') {
    const res = window.analyzeFreeReplyOffline(txt);
    if (res.score >= 65) {
      advanceTetrationStep(true, `Твой свободный ответ принят (Оценка: ${(res.score / 10).toFixed(1)}/10 • ${res.tags})!`);
    } else {
      document.getElementById('s11d-footer').innerHTML = `<span style="color:#ef4444;">✘ Оценка ${(res.score / 10).toFixed(1)}/10: ${res.advice}</span>`;
    }
  } else {
    advanceTetrationStep(true, 'Свой ответ засчитан!');
  }
};

window.advanceTetrationStep = function(isOk, customMsg = '') {
  const sc = activeTetrationProtocol;
  const stObj = sc.steps[curTetrationStep];
  const footer = document.getElementById('s11d-footer');

  if (!isOk) {
    footer.innerHTML = `<span style="color:#ef4444;">✘ СБОЙ НА ЭТАПЕ ${curTetrationStep + 1}! Перепроверь расчёт или тактику без спешки.</span>`;
    return;
  }

  if (stObj.speak && typeof speakWithAccent === 'function') {
    speakWithAccent(stObj.speak, 'US', false);
  }

  curTetrationStep++;
  if (curTetrationStep < sc.steps.length) {
    renderTetrationStep();
    if (customMsg) footer.innerHTML = `<span style="color:#10b981;">✔ ${customMsg}</span>`;
  } else {
    const reward = 800 + tetrationDepth * 100;
    tetrationDepth++;
    localStorage.setItem('tetration_11d_depth', String(tetrationDepth));

    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + reward;
    localStorage.setItem('singularity_iq_bonus', curSIQ);

    if (typeof notebookPages !== 'undefined' && typeof saveVintageNotebook === 'function') {
      const lastP = notebookPages[notebookPages.length - 1];
      if (lastP) {
        lastP.leftNote += `\n\n🌌 [Тетрация #${tetrationDepth - 1}]: ${sc.shortNote}`;
        saveVintageNotebook();
      }
    }

    if (typeof registerSpacedCard === 'function') {
      registerSpacedCard('TET_' + tetrationDepth, 'Сингулярность 11D', sc.story, sc.shortNote, [sc.shortNote, 'Действовать на эмоциях без расчёта', 'Соглашаться на спешку'], 0, false);
    }

    document.getElementById('s11d-stage').innerHTML = `
      <div style="text-align:center;padding:14px;">
        <div style="font-size:34px;margin-bottom:6px;">🌌</div>
        <div style="font-size:17.5px;font-weight:900;color:#10b981;margin-bottom:8px;">ПРОТОКОЛ ТЕТРАЦИИ #${tetrationDepth - 1} ЗАВЕРШЁН! (+${reward} S-IQ)</div>
        <div style="background:#161410;border:1px dashed #f59e0b;border-radius:8px;padding:10px 14px;margin:0 auto 12px auto;max-width:620px;text-align:left;user-select:text;">
          <div style="font-size:11px;font-weight:900;color:#fbbf24;margin-bottom:3px;">📝 СЖАТАЯ ВЫЖИМКА ДЛЯ ТВОЕЙ БУМАЖНОЙ ТЕТРАДИ (1 СТРОЧКА):</div>
          <div style="font-size:14px;color:#fef3c7;font-family:'Segoe Print',cursive;">«${sc.shortNote}»</div>
        </div>
        <div style="font-size:12px;color:#7dd3fc;margin-bottom:12px;">🖐️ Микро-пауза для левши: переложи мышь или кружку в правую руку на 30 секунд!</div>
        <button onclick="launch11thDimensionSynthesis()" style="padding:10px 24px;background:#991b1b;border:1px solid #ef4444;border-radius:8px;color:#fff;font-weight:900;cursor:pointer;">⚡ СГЕНЕРИРОВАТЬ СЛЕДУЮЩИЙ ПРОТОКОЛ ТЕТРАЦИИ</button>
      </div>
    `;
    footer.innerHTML = `<span style="color:#10b981;">✔ Выжимка сохранена в Старую Записную Книжку и Повторитель Эббингауза!</span>`;
  }
};

setTimeout(() => {
  const b = document.getElementById('btn-s11d-top');
  if (b) b.innerText = '🌌 11D ТЕТРАЦИЯ';
}, 1050);
