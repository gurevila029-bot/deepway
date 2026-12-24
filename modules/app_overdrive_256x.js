// === СИНГУЛЯРНОСТЬ ОМЕГА 256X: ЖИВЫЕ ОТВЕТЫ ВРАГА, РУЛЕТКА ВЫЗОВОВ И ВНЕЗАПНЫЕ СОБЫТИЯ ===
let winStreak256X = 0;
let activeArenaEvent256X = null;

const arenaEventsPool256X = [
  { id: "DOUBLE_LOOT", tag: "⚡ СОБЫТИЕ: ИСПЫТАНИЕ НА ВЫДЕРЖКУ (ЧЕСТНЫЙ БАЛЛ)", color: "#fbbf24", mult: 0 },
  { id: "WITNESSES",   tag: "👁️ СОБЫТИЕ: СПОР ПРИ СВИДЕТЕЛЯХ (НЕ СОРВИСЬ НА ГРУБОСТЬ)", color: "#38bdf8", mult: 0 },
  { id: "TIME_WARP",   tag: "⏳ СОБЫТИЕ: БЛИЦ-УСКОРЕНИЕ (ОТВЕТЬ БЫСТРО ЗА БОНУС)", color: "#ef4444", mult: 0 },
  { id: "MIRROR_TRAP", tag: "🪞 СОБЫТИЕ: ЗЕРКАЛЬНЫЙ БЛЕФ (ПРОТИВНИК БЛЕФУЕТ)", color: "#10b981", mult: 0 }
];

const enemyReactionsWin256X = [
  "«Хм... Не ожидал такого спокойного вопроса. Ладно, давай посмотрим на цифры без эмоций.»",
  "«Ты не повёлся на спешку... Признаю, этот ход сбил мой сценарий.»",
  "«Интересный разворот. С тобой не работают дешёвые уловки — переходим к делу.»",
  "«Пауза и точный вопрос... Моё давление просто ушло в пустоту.»"
];

const enemyReactionsLose256X = [
  "«Ага! Вот ты и начал оправдываться — теперь я буду давить ещё сильнее!»",
  "«Ты разозлился и потерял контроль — игра идёт по моим правилам!»",
  "«Попался на спешку и красивые цифры! В следующий раз проверяй расчёт.»"
];

// 1. ВНЕЗАПНЫЕ СОБЫТИЯ НА АРЕНЕ И ЖИВАЯ РЕАКЦИЯ ПРОТИВНИКА
if (typeof prepareScenarioRender === 'function') {
  const prevPrep256X = prepareScenarioRender;
  prepareScenarioRender = function() {
    prevPrep256X();
    activeArenaEvent256X = null;
    const oldBanner = document.getElementById('arena-event-banner-256x');
    if (oldBanner) oldBanner.remove();

    if (Math.random() < 0.45 && curSc) {
      activeArenaEvent256X = arenaEventsPool256X[Math.floor(Math.random() * arenaEventsPool256X.length)];
      const term = document.getElementById('story-terminal');
      if (term) {
        const b = document.createElement('div');
        b.id = 'arena-event-banner-256x';
        b.style.cssText = `background:rgba(20,20,28,0.95);border:1px solid ${activeArenaEvent256X.color};color:${activeArenaEvent256X.color};padding:5px 12px;border-radius:6px;font-size:11.5px;font-weight:900;margin-bottom:8px;letter-spacing:0.5px;`;
        b.innerText = `${activeArenaEvent256X.tag} | ЧЕСТНЫЙ РЕЖИМ (БЕЗ МНОЖИТЕЛЕЙ)`;
        term.insertBefore(b, term.firstChild);
      }
    }
  };
}

if (typeof triggerHit === 'function') {
  const prevHit256X = triggerHit;
  triggerHit = function(isGood, msg) {
    const speechEl = document.getElementById('boss-direct-speech');
    if (isGood) {
      winStreak256X++;
      let extraPts = 0;

      const reactLine = enemyReactionsWin256X[Math.floor(Math.random() * enemyReactionsWin256X.length)];
      if (speechEl) {
        speechEl.innerHTML = `<span style="color:#6ee7b7;">${reactLine}</span>`;
      }
      msg += ` [🔥 СЕРИЯ ×${winStreak256X}: +${extraPts} S-IQ]`;
    } else {
      winStreak256X = 0;
      const reactFail = enemyReactionsLose256X[Math.floor(Math.random() * enemyReactionsLose256X.length)];
      if (speechEl) {
        speechEl.innerHTML = `<span style="color:#fca5a5;">${reactFail}</span>`;
      }
    }
    prevHit256X(isGood, msg);
  };
}

// 2. РУЛЕТКА СЛУЧАЙНЫХ ИСПЫТАНИЙ 256X (МГНОВЕННЫЙ ДРАЙВ БЕЗ СКУКИ)
function spinRandomChallenge256X() {
  const challenges = [
    { name: "🎭 БИПОЛЯР [2 ЯДРА]", fn: () => { if(typeof summonCustomArchetypeBoss==='function') summonCustomArchetypeBoss('BIPOLAR_2CORE'); } },
    { name: "🌌 11-Е ИЗМЕРЕНИЕ (СИНТЕЗ)", fn: () => { if(typeof launch11thDimensionSynthesis==='function') launch11thDimensionSynthesis(); } },
    { name: "🚀 ТРОЙНОЙ СИНТЕЗ 3X", fn: () => { if(typeof launchTripleSynthesis3X==='function') launchTripleSynthesis3X(); } },
    { name: "⚡ ПОЛИМАТ 11D (СТРУП И ЛОГИКА)", fn: () => { if(typeof openInnerApp==='function') openInnerApp('neuro_apps/polymath_trainer_11d.html','22. ТРЕНАЖЁР ПОЛИМАТА 11-ГО ИЗМЕРЕНИЯ'); } },
    { name: "🎓 ЛИЧНАЯ АКАДЕМИЯ 999", fn: () => { if(typeof openInnerApp==='function') openInnerApp('neuro_apps/personal_academy_23.html','23. ЛИЧНАЯ АКАДЕМИЯ 999'); } },
    { name: "🛡️ АНТИ-СКАМ РЕНТГЕН", fn: () => { if(typeof openInnerApp==='function') openInnerApp('neuro_apps/cyber_scam_lab.html','19. АНТИ-СКАМ ПОЛИГОН 5X'); } },
    { name: "🌀 10D ЗАЗЕРКАЛЬЕ (ЧТЕНИЕ 180°)", fn: () => { if(typeof openInnerApp==='function') openInnerApp('neuro_apps/reality_glitch_999.html','21. 10D ЗАЗЕРКАЛЬЕ'); } },
    { name: "🎯 СНАЙПЕР РЕЧИ (≤10 СЛОВ)", fn: () => {
        if(typeof switchOsPage==='function') switchOsPage('arena');
        if(typeof sniperMode16X !== 'undefined' && !sniperMode16X) document.getElementById('btn-sniper-16x')?.click();
        if(typeof loadNextScene==='function') loadNextScene();
      }
    }
  ];

  // Визуальная прокрутка барабана на 0.7 секунды перед запуском испытания
  let overlay = document.getElementById('roulette-overlay-256x');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'roulette-overlay-256x';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:995;background:rgba(5,5,8,0.86);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;';
    overlay.innerHTML = `
      <div style="background:#111117;border:2px solid #f59e0b;border-radius:12px;padding:24px 36px;text-align:center;box-shadow:0 0 50px rgba(245,158,11,0.4);">
        <div style="font-size:12px;color:#a1a1aa;font-weight:800;margin-bottom:8px;">🎲 КВАНТОВЫЙ БАРАБАН ВЫБИРАЕТ ИСПЫТАНИЕ...</div>
        <div id="roulette-slot-txt" style="font-size:22px;font-weight:900;color:#fbbf24;min-width:340px;">...</div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  overlay.style.display = 'flex';
  const slotEl = document.getElementById('roulette-slot-txt');
  let ticks = 0;
  const pick = challenges[Math.floor(Math.random() * challenges.length)];

  const iv = setInterval(() => {
    ticks++;
    slotEl.innerText = challenges[ticks % challenges.length].name;
    if (ticks >= 12) {
      clearInterval(iv);
      slotEl.innerText = '★ ' + pick.name + ' ★';
      slotEl.style.color = '#10b981';
      setTimeout(() => {
        overlay.style.display = 'none';
        slotEl.style.color = '#fbbf24';
        pick.fn();
      }, 550);
    }
  }, 55);
}

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('btn-roulette-256x')) {
    const b = document.createElement('button');
    b.id = 'btn-roulette-256x';
    b.className = 'os-tab';
    b.style.cssText = 'border-color:#ef4444;background:#260d10;color:#fecaca;font-weight:900;';
    b.innerText = '🎲 СЛУЧАЙНЫЙ ВЫЗОВ';
    b.onclick = spinRandomChallenge256X;
    grp.insertBefore(b, grp.firstChild);
  }
}, 650);

