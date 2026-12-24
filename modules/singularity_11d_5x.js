// === СИНГУЛЯРНОСТЬ 11-ГО ПРОСТРАНСТВА 5X (999 IQ // 4-СЛОЙНЫЙ МЕЖДИСЦИПЛИНАРНЫЙ СИНТЕЗ) ===
const singularity11DScenarios5X = [
  {
    title: "ПРОТОКОЛ ОМЕГА-1: АСИММЕТРИЯ ЦЕНЫ И ПЕРЕГОВОРЫ С БИПОЛЯРОМ",
    context: "Партнёр в фазе эйфории требует: «Скинь цену на 40% сейчас, а завтра мы дадим тебе объём на +40% больше — выйдешь в плюс! И пришли ответ по-английски для нашего инвестора из США».",
    layers: [
      {
        tag: "СЛОЙ 1 / 4 • МАТЕМАТИКА АСИММЕТРИИ",
        q: "Если от 100$ отнять 40% (останется 60$), а затем прибавить 40% от 60$ — сколько долларов получится в итоге?",
        opts: ["84$ (чистый убыток 16%)", "100$ (выход в ноль)", "104$ (прибыль 4%)"],
        ok: 0
      },
      {
        tag: "СЛОЙ 2 / 4 • ЛАТЕРАЛЬНЫЙ ВЗЛОМ (ПЕРЕВОРОТ)",
        q: "Как перевернуть его требование скидки в инструмент защиты без спора и отказа?",
        opts: [
          "Оставить базовую цену на первый этап, а бонус 40% привязать строго к факту поступления большого объёма",
          "Согласиться на скидку 40% авансом в надежде на честное слово",
          "Нагрубить и обвинить его в незнании процентов"
        ],
        ok: 0
      },
      {
        tag: "СЛОЙ 3 / 4 • КАЛИБРОВАННЫЙ ВОПРОС «КАК?»",
        q: "Какой вопрос переложит поиск решения на собеседника без оправданий?",
        opts: [
          "«Как нам зафиксировать гарантии большого объёма, чтобы скидка окупилась для обеих сторон?»",
          "«Почему вы постоянно пытаетесь меня обмануть на процентах?»",
          "«Извините, но я не могу сделать скидку, потому что у меня расходы»"
        ],
        ok: 0
      },
      {
        tag: "СЛОЙ 4 / 4 • ДЕЛОВОЙ КОД США (С ОЗВУЧКОЙ AVA)",
        q: "Выбери естественную американскую формулу для фиксации честного теста:",
        enSpeak: "Fair enough — let's keep it simple and start with a standard paid test first. Make sense?",
        opts: [
          "Fair enough — let's keep it simple and start with a standard paid test first. Make sense?",
          "I am not agree, please give me money first because I need.",
          "Maybe later we will do big discount, good bye."
        ],
        ok: 0
      }
    ],
    insight: "Сингулярность 11D: Скидка X% и наценка X% всегда дают минус (X²/100). Защищай базу калиброванным вопросом «Как?» и фиксируй тест."
  },
  {
    title: "ПРОТОКОЛ ОМЕГА-2: ФИЗИКА ИМПУЛЬСА И ДЕТЕКЦИЯ СОФИЗМА",
    context: "Владелец компании торопит в чате: «Решай за 2 минуты! Либо запускаешь всё бесплатно на неделю без проверки, либо мы уходим к конкурентам! Вчера у нас уже сорвался запуск!».",
    layers: [
      {
        tag: "СЛОЙ 1 / 4 • ФИЗИКА ТОРМОЖЕНИЯ (E = mv²/2)",
        q: "Если эмоциональная скорость спора вырастает в 3 раза, во сколько раз увеличивается разрушительная энергия конфликта?",
        opts: ["В 9 раз (пропорционально квадрату скорости)", "В 3 раза", "Не изменяется"],
        ok: 0
      },
      {
        tag: "СЛОЙ 2 / 4 • РЕНТГЕН СОФИЗМА",
        q: "Какую логическую уловку применяет собеседник фразой «Либо бесплатно сейчас, либо уходим»?",
        opts: [
          "Ложная дилемма + Искусственный дефицит времени (отключение критического ума паникой)",
          "Эффект Бенджамина Франклина",
          "Ошибка выжившего"
        ],
        ok: 0
      },
      {
        tag: "СЛОЙ 3 / 4 • ЯРЛЫК + ВЫБОР ИЗ ДВУХ «ДА»",
        q: "Какой ответ гасит спешку и возвращает контроль над диалогом?",
        opts: [
          "«Похоже, прошлый срыв заставляет вас спешить. Чтобы не рисковать, запускаем демо на 15 минут сегодня или тестовый этап завтра?»",
          "«Не кричите на меня, я не обязан работать бесплатно!»",
          "«Ладно, давайте я всё сделаю бесплатно прямо сейчас!»"
        ],
        ok: 0
      },
      {
        tag: "СЛОЙ 4 / 4 • ДЕЛОВОЙ КОД США (С ОЗВУЧКОЙ AVA)",
        q: "Как спокойно сказать партнёру из США: «Никакой спешки — давай разберёмся и спишемся в понедельник»?",
        enSpeak: "No worries at all — I'll look into it and let's touch base on Monday.",
        opts: [
          "No worries at all — I'll look into it and let's touch base on Monday.",
          "Do not hurry me, I will think until Monday.",
          "Everything is bad, write me in Monday."
        ],
        ok: 0
      }
    ],
    insight: "Сингулярность 11D: При искусственной спешке замедляй темп в 3 раза (импульс падает в 9 раз) и ломай ложную дилемму выбором из двух «Да»."
  }
];

let cur11D5xIdx = 0;
let cur11D5xLayer = 0;

window.launch11thDimensionSynthesis = function() {
  let mod = document.getElementById('singularity-11d-5x-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'singularity-11d-5x-modal';
    mod.style.cssText = 'position:fixed;inset:28px;z-index:990;background:#08080c;border:2px solid #f59e0b;border-radius:12px;padding:20px 26px;display:none;flex-direction:column;justify-content:space-between;max-width:940px;margin:auto;max-height:640px;box-shadow:0 30px 90px #000;';
    mod.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:12px;">
          <span style="font-size:14.5px;font-weight:900;color:#fbbf24;letter-spacing:0.6px;">🌌 СИНГУЛЯРНОСТЬ 11-ГО ПРОСТРАНСТВА 5X (999 IQ // 4-СЛОЙНЫЙ СИНТЕЗ)</span>
          <button onclick="document.getElementById('singularity-11d-5x-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
        </div>
        <div id="s11d-header" style="background:#14120e;border:1px solid #78350f;border-radius:8px;padding:12px 14px;margin-bottom:12px;"></div>
        <div id="s11d-stage" style="background:#0f0f15;border:1px solid #27272a;border-radius:8px;padding:16px 18px;"></div>
      </div>
      <div id="s11d-footer" style="border-top:1px solid #27272a;padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:#38bdf8;font-weight:bold;"></div>
    `;
    document.body.appendChild(mod);
  }
  cur11D5xLayer = 0;
  render11D5xLayer();
  mod.style.display = 'flex';
};

function render11D5xLayer() {
  const sc = singularity11DScenarios5X[cur11D5xIdx % singularity11DScenarios5X.length];
  const layer = sc.layers[cur11D5xLayer];

  document.getElementById('s11d-header').innerHTML = `
    <div style="font-size:12px;font-weight:900;color:#f59e0b;margin-bottom:4px;">${sc.title}</div>
    <div style="font-size:13.5px;color:#f4f4f5;line-height:1.5;">${sc.context}</div>
  `;

  const shuf = layer.opts.map((t, i) => ({ t, isOk: i === layer.ok })).sort(() => Math.random() - 0.5);
  document.getElementById('s11d-stage').innerHTML = `
    <div style="font-size:11.5px;font-weight:900;color:#38bdf8;margin-bottom:6px;">${layer.tag}</div>
    <div style="font-size:15.5px;font-weight:700;color:#fff;margin-bottom:12px;line-height:1.45;">${layer.q}</div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${shuf.map(o => `<button onclick="answer11D5xLayer(${o.isOk})" style="padding:11px 14px;background:#16161f;border:1px solid #3f3f46;border-radius:7px;color:#fff;font-size:13px;font-weight:bold;text-align:left;cursor:pointer;">${o.t}</button>`).join('')}
    </div>
  `;

  document.getElementById('s11d-footer').innerHTML = `
    <span>ПРОГРЕСС СИНТЕЗА: СЛОЙ ${cur11D5xLayer + 1} ИЗ 4</span>
    <span>НАГРАДА ЗА ПОЛНЫЙ ПРОРЫВ: +800 S-IQ + КРИСТАЛЛ 11D</span>
  `;
}

window.answer11D5xLayer = function(isOk) {
  const sc = singularity11DScenarios5X[cur11D5xIdx % singularity11DScenarios5X.length];
  const layer = sc.layers[cur11D5xLayer];
  const footer = document.getElementById('s11d-footer');

  if (!isOk) {
    footer.innerHTML = `<span style="color:#ef4444;">✘ СБОЙ СИНТЕЗА НА СЛОЕ ${cur11D5xLayer + 1}! Перепроверь расчёт или тактику без спешки.</span>`;
    return;
  }

  if (layer.enSpeak && typeof speakWithAccent === 'function') {
    speakWithAccent(layer.enSpeak, 'US', false);
  }

  cur11D5xLayer++;
  if (cur11D5xLayer < sc.layers.length) {
    render11D5xLayer();
  } else {
    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 800;
    localStorage.setItem('singularity_iq_bonus', curSIQ);

    if (typeof notebookPages !== 'undefined' && typeof saveVintageNotebook === 'function') {
      const lastP = notebookPages[notebookPages.length - 1];
      if (lastP && !lastP.leftNote.includes(sc.insight.slice(0, 25))) {
        lastP.leftNote += `\n\n🌌 [${sc.insight}]`;
        saveVintageNotebook();
      }
    }

    if (typeof registerSpacedCard === 'function') {
      registerSpacedCard('S11D_' + cur11D5xIdx, sc.title, sc.context, sc.insight, [sc.insight, 'Действовать на эмоциях без расчёта', 'Соглашаться на ультиматум'], 0, false);
    }

    cur11D5xIdx++;
    document.getElementById('s11d-stage').innerHTML = `
      <div style="text-align:center;padding:16px;">
        <div style="font-size:36px;margin-bottom:8px;">🌌</div>
        <div style="font-size:18px;font-weight:900;color:#10b981;margin-bottom:6px;">4-СЛОЙНЫЙ СИНТЕЗ 11-ГО ПРОСТРАНСТВА ЗАВЕРШЁН! (+800 S-IQ)</div>
        <div style="font-size:13.5px;color:#fde68a;margin-bottom:14px;">${sc.insight}</div>
        <button onclick="launch11thDimensionSynthesis()" style="padding:10px 22px;background:#991b1b;border:1px solid #ef4444;border-radius:8px;color:#fff;font-weight:900;cursor:pointer;">⚡ СЛЕДУЮЩИЙ ПРОТОКОЛ 11D</button>
      </div>
    `;
    footer.innerHTML = `<span style="color:#10b981;">✔ Вывод записан в Потёртую Записную Книжку и Повторитель Эббингауза!</span>`;
  }
};

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('btn-s11d-top')) {
    const b = document.createElement('button');
    b.id = 'btn-s11d-top';
    b.className = 'os-tab';
    b.style.cssText = 'border-color:#f59e0b;background:#1f1608;color:#fbbf24;font-weight:900;';
    b.innerText = '🌌 11D СИНТЕЗ 5X';
    b.onclick = launch11thDimensionSynthesis;
    grp.insertBefore(b, grp.firstChild);
  }
}, 950);
