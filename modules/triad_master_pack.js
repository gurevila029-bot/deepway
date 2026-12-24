// === ТРИАДА МАСТЕРА: ЛАВКА АРТЕФАКТОВ + ЖИВЫЕ ДЕБАТЫ 1 НА 1 (5 РАУНДОВ) + ЕЖЕДНЕВНЫЕ КВЕСТЫ ===
let playerArtifacts = JSON.parse(localStorage.getItem('player_artifacts_v1') || 'null') || {
  polygraph: 1,
  shield: 1,
  etalonBook: 1,
  notebookCrystal: 1
};

let dailyQuestsState = JSON.parse(localStorage.getItem('daily_quests_v1') || 'null') || {
  date: new Date().toDateString(),
  q1_win: false,
  q2_mem: false,
  q3_voice: false,
  claimed: false
};

if (dailyQuestsState.date !== new Date().toDateString()) {
  dailyQuestsState = { date: new Date().toDateString(), q1_win: false, q2_mem: false, q3_voice: false, claimed: false };
  localStorage.setItem('daily_quests_v1', JSON.stringify(dailyQuestsState));
}

function saveTriadState() {
  localStorage.setItem('player_artifacts_v1', JSON.stringify(playerArtifacts));
  localStorage.setItem('daily_quests_v1', JSON.stringify(dailyQuestsState));
}

function getAvailableSIQ() {
  if (typeof computeSingularityIQ === 'function') return computeSingularityIQ().totalSIQ;
  return Number(localStorage.getItem('singularity_iq_bonus') || 0);
}

function spendSIQ(amount) {
  const curBonus = Number(localStorage.getItem('singularity_iq_bonus') || 0);
  localStorage.setItem('singularity_iq_bonus', String(curBonus - amount));
  if (typeof syncTopHud16X === 'function') syncTopHud16X();
}

// --- 1. ЛАВКА АРТЕФАКТОВ ЗА S-IQ ---
window.openArtifactShopModal = function() {
  let mod = document.getElementById('artifact-shop-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'artifact-shop-modal';
    mod.style.cssText = 'position:fixed;inset:32px;z-index:994;background:#09090d;border:2px solid #f59e0b;border-radius:12px;padding:20px 24px;display:none;flex-direction:column;justify-content:space-between;max-width:860px;margin:auto;max-height:580px;box-shadow:0 25px 80px #000;';
    mod.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:12px;">
          <span style="font-size:14.5px;font-weight:900;color:#fbbf24;">🛒 ЛАВКА АРТЕФАКТОВ И УСИЛИТЕЛЕЙ (ТВОЙ БАЛАНС: <span id="shop-siq-bal" style="color:#10b981;">0</span> S-IQ)</span>
          <button onclick="document.getElementById('artifact-shop-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
        </div>
        <div id="shop-items-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;"></div>
      </div>
      <div id="shop-status-line" style="border-top:1px solid #27272a;padding-top:10px;font-size:12.5px;color:#38bdf8;font-weight:bold;">Купленные артефакты можно активировать прямо на Арене во время сложных переговоров!</div>
    `;
    document.body.appendChild(mod);
  }
  renderArtifactShop();
  mod.style.display = 'flex';
};

function renderArtifactShop() {
  const bal = getAvailableSIQ();
  const balEl = document.getElementById('shop-siq-bal');
  if (balEl) balEl.innerText = bal;

  const items = [
    {
      key: 'polygraph',
      name: '👁️ Линза Полиграфа',
      cost: 300,
      owned: playerArtifacts.polygraph,
      desc: 'Мгновенно вскрывает скрытую уловку в словах собеседника без потери очков.'
    },
    {
      key: 'shield',
      name: '🛡️ Щит Хладнокровия',
      cost: 450,
      owned: playerArtifacts.shield,
      desc: 'Автоматически защищает твою серию побед, если ты случайно ошибся в раунде.'
    },
    {
      key: 'etalonBook',
      name: '⚖️ Книга Эталонов 10/10',
      cost: 600,
      owned: playerArtifacts.etalonBook,
      desc: 'Показывает идеальный ответ переговорщика прямо во время сложного спора.'
    },
    { key: 'notebookCrystal', name: '📓 Архивный Кристалл', cost: 500, owned: playerArtifacts.notebookCrystal || 0, desc: 'Автоматически сохраняет твои лучшие переговорные формулы в Старую Записную Книжку.' }
  ];

  const grid = document.getElementById('shop-items-grid');
  grid.innerHTML = items.map(it => `
    <div style="background:#121218;border:1px solid #27272a;border-radius:9px;padding:13px 15px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
      <div>
        <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:900;color:#fff;margin-bottom:4px;">
          <span>${it.name}</span>
          <span style="color:#10b981;">В наличии: ${it.owned}</span>
        </div>
        <div style="font-size:12px;color:#a1a1aa;line-height:1.4;">${it.desc}</div>
      </div>
      <button onclick="buyArtifactItem('${it.key}', ${it.cost}, '${it.name}')" style="padding:8px;background:#991b1b;border:1px solid #ef4444;border-radius:6px;color:#fff;font-weight:900;font-size:11.5px;cursor:pointer;">КУПИТЬ ЗА ${it.cost} S-IQ</button>
    </div>
  `).join('');
}

window.buyArtifactItem = function(key, cost, name) {
  const bal = getAvailableSIQ();
  const stLine = document.getElementById('shop-status-line');
  if (bal < cost) {
    if (stLine) stLine.innerHTML = `<span style="color:#ef4444;">⚠️ Недостаточно S-IQ (нужно ${cost}, у тебя ${bal}). Реши пару задач на Арене или в Ассоциациях!</span>`;
    return;
  }
  spendSIQ(cost);
  playerArtifacts[key] += 1;
  saveTriadState();
  renderArtifactShop();
  if (stLine) stLine.innerHTML = `<span style="color:#10b981;">✔ Приобретено: «${name}»! Артефакт добавлен в твой арсенал.</span>`;
};

// Автоматическая работа Щита Хладнокровия и Ускорителя ×2 на Арене
if (typeof triggerHit === 'function') {
  const prevHitTriad = triggerHit;
  triggerHit = function(isGood, msg) {
    if (isGood) {
      if (!dailyQuestsState.q1_win) { dailyQuestsState.q1_win = true; saveTriadState(); }
      } else if (playerArtifacts.shield > 0 && typeof winStreak256X !== 'undefined' && winStreak256X > 0) {
    prevHitTriad(isGood, msg);
  };
}

// --- 2. СИМУЛЯТОР ЖИВЫХ ДЕБАТОВ 1 НА 1 (ДУЭЛЬ АРГУМЕНТОВ НА 5 РАУНДОВ) ---
const debateTopics = [
  {
    title: "ДЕБАТЫ 1 НА 1: НУЖНА ЛИ ПРЕДОПЛАТА В РАБОТЕ С КЛИЕНТАМИ?",
    opponent: "Оппонент (Сторонник работы на честном слове)",
    rounds: [
      {
        enemyArg: "«Раунд 1/5: Если ты требуешь предоплату с нового клиента, ты сразу показываешь недоверие и теряешь 80% заказов! Лучше сделать всё бесплатно, а потом люди сами заплатят.»",
        goodKeys: ["риск", "время", "тест", "этап", "бесплатн", "гарант", "невозврат", "как"],
        etalon: "Работа вслепую без аванса перекладывает 100% рисков на исполнителя. Небольшой оплачиваемый тестовый этап защищает обе стороны и отсеивает несерьёзных заказчиков."
      },
      {
        enemyArg: "«Раунд 2/5: Ну хорошо, а если клиент крупная компания и говорит: у нас бухгалтерия платит только через месяц после сдачи работы? Откажешься от денег?»",
        goodKeys: ["договор", "поэтап", "срок", "документ", "переписк", "аванс", "часть", "услов"],
        etalon: "Для крупной компании фиксируем официальный договор с чёткими этапами сдачи и актами — тогда юридическая защита заменяет предоплату."
      },
      {
        enemyArg: "«Раунд 3/5: А вот мой знакомый сделал проект вообще без договора и предоплаты, и ему заплатили миллион! Значит, предоплата не нужна!»",
        goodKeys: ["выживш", "ошибк", "один", "статист", "99", "риск", "случай", "исключен"],
        etalon: "Это классическая «Ошибка выжившего»: мы слышим одну историю удачи и не видим 99 исполнителей, которых точно так же обманули без договора."
      },
      {
        enemyArg: "«Раунд 4/5: Ладно, но когда ты называешь цену аванса, клиент сразу говорит: „Дорого, у конкурентов дешевле!“. И что ты скажешь?»",
        goodKeys: ["туман", "дешев", "качеств", "скорост", "передел", "потер", "бездейств", "соглас"],
        etalon: "Включаем Щит «Туман»: «Да, на рынке есть варианты дешевле. Моя цена выше, потому что я отвечаю за скорость и гарантирую, что вам не придётся переделывать работу дважды»."
      },
      {
        enemyArg: "«Раунд 5/5 (Финал): Последний довод — клиент говорит: „Я подумаю и напишу на следующей неделе“. Всё, сделка ушла!»",
        goodKeys: ["выбор", "или", "завтра", "сегодня", "демо", "видео", "пятниц", "четверг"],
        etalon: "Убираем тупик выбором из двух «Да»: «Чтобы не держать вопрос открытым: вам удобнее посмотреть короткое видео на 1 минуту сегодня или созвониться на 10 минут завтра в 15:00?»."
      }
    ]
  }
];

let debateRoundIdx = 0;
let debateTotalScore = 0;

window.openDebateDuelModal = function() {
  let mod = document.getElementById('debate-duel-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'debate-duel-modal';
    mod.style.cssText = 'position:fixed;inset:28px;z-index:995;background:#08080c;border:2px solid #ef4444;border-radius:12px;padding:18px 24px;display:none;flex-direction:column;justify-content:space-between;max-width:920px;margin:auto;max-height:640px;box-shadow:0 30px 90px #000;';
    mod.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:12px;">
          <span style="font-size:14px;font-weight:900;color:#fca5a5;">⚔️ ЖИВЫЕ ДЕБАТЫ 1 НА 1 (ДУЭЛЬ АРГУМЕНТОВ НА 5 РАУНДОВ)</span>
          <button onclick="document.getElementById('debate-duel-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
        </div>
        <div id="deb-stage"></div>
      </div>
      <div id="deb-footer" style="border-top:1px solid #27272a;padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#fbbf24;font-weight:bold;"></div>
    `;
    document.body.appendChild(mod);
  }
  debateRoundIdx = 0;
  debateTotalScore = 0;
  renderDebateRound();
  mod.style.display = 'flex';
};

function renderDebateRound() {
  const topic = debateTopics[0];
  const rObj = topic.rounds[debateRoundIdx];
  const stage = document.getElementById('deb-stage');
  const footer = document.getElementById('deb-footer');

  stage.innerHTML = `
    <div style="font-size:12px;font-weight:900;color:#f59e0b;margin-bottom:6px;">${topic.title}</div>
    <div style="background:rgba(153,27,27,0.22);border-left:4px solid #ef4444;padding:12px 16px;border-radius:0 8px 8px 0;font-size:14.5px;color:#fecaca;margin-bottom:12px;line-height:1.5;">${rObj.enemyArg}</div>
    <textarea id="deb-user-inp" rows="3" placeholder="Напиши свой спокойный, логичный контр-аргумент без оправданий и грубости..." style="width:100%;background:#111117;border:1px solid #3f3f46;border-radius:8px;color:#fff;padding:11px 14px;font-size:14px;resize:none;user-select:text;margin-bottom:10px;"></textarea>
    <button onclick="submitDebateArgument()" style="width:100%;padding:11px;background:#991b1b;border:1px solid #ef4444;border-radius:7px;color:#fff;font-weight:900;font-size:13px;cursor:pointer;">⚡ НАНЕСТИ АРГУМЕНТ-УДАР [РАУНД ${debateRoundIdx + 1}/5]</button>
    <div id="deb-judge-note" style="margin-top:10px;font-size:12.5px;color:#a7f3d0;"></div>
  `;

  footer.innerHTML = `<span>Раунд дебатов: ${debateRoundIdx + 1} из 5</span><span>Набрано баллов судьи: ${debateTotalScore} / 50</span>`;
  const inp = document.getElementById('deb-user-inp');
  if (inp) { inp.focus(); inp.onkeydown = e => { if (e.ctrlKey && e.key === 'Enter') submitDebateArgument(); }; }
}

window.submitDebateArgument = function() {
  const topic = debateTopics[0];
  const rObj = topic.rounds[debateRoundIdx];
  const txt = (document.getElementById('deb-user-inp')?.value || '').trim();
  if (txt.length < 4) return;

  const low = txt.toLowerCase();
  let score = 6.5;
  if (low.includes('извини') || low.includes('потому что')) score -= 2.5;
  if (low.includes('дурак') || low.includes('сам ты')) score = 1.0;
  rObj.goodKeys.forEach(k => { if (low.includes(k)) score += 1.0; });
  score = Math.max(1, Math.min(10, Math.round(score * 10) / 10));

  debateTotalScore = Math.round((debateTotalScore + score) * 10) / 10;
  const noteEl = document.getElementById('deb-judge-note');
  if (noteEl) {
    noteEl.innerHTML = `<b>Судья (${score}/10):</b> Эталонный довод: <i>«${rObj.etalon}»</i>`;
  }

  debateRoundIdx++;
  if (debateRoundIdx < 5) {
    setTimeout(renderDebateRound, 2200);
  } else {
    const reward = Math.round(debateTotalScore * 20);
    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + reward;
    localStorage.setItem('singularity_iq_bonus', curSIQ);
    setTimeout(() => {
      document.getElementById('deb-stage').innerHTML = `
        <div style="text-align:center;padding:20px;">
          <div style="font-size:38px;margin-bottom:8px;">🏆</div>
          <div style="font-size:18px;font-weight:900;color:#10b981;margin-bottom:8px;">ДУЭЛЬ ДЕБАТОВ ЗАВЕРШЕНА! ИТОГ СУДЬИ: ${debateTotalScore} / 50</div>
          <div style="font-size:14px;color:#fde68a;margin-bottom:14px;">Заслуженная награда за аргументацию: +${reward} S-IQ!</div>
          <button onclick="openDebateDuelModal()" style="padding:10px 22px;background:#991b1b;border:1px solid #ef4444;border-radius:8px;color:#fff;font-weight:900;cursor:pointer;">🔄 НОВАЯ ДУЭЛЬ ДЕБАТОВ</button>
        </div>
      `;
    }, 2000);
  }
};

// --- 3. ЕЖЕДНЕВНЫЕ МИНИ-КВЕСТЫ ---
window.openDailyQuestsModal = function() {
  let mod = document.getElementById('daily-quests-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'daily-quests-modal';
    mod.style.cssText = 'position:fixed;inset:36px;z-index:994;background:#09090d;border:2px solid #10b981;border-radius:12px;padding:20px 24px;display:none;flex-direction:column;justify-content:space-between;max-width:760px;margin:auto;max-height:480px;box-shadow:0 25px 80px #000;';
    mod.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:12px;">
          <span style="font-size:14.5px;font-weight:900;color:#34d399;">🎯 ЕЖЕДНЕВНЫЕ МИНИ-КВЕСТЫ (3 КОРОТКИХ ШАГА)</span>
          <button onclick="document.getElementById('daily-quests-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
        </div>
        <div id="dq-list" style="display:flex;flex-direction:column;gap:9px;"></div>
      </div>
      <div id="dq-footer" style="border-top:1px solid #27272a;padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:#fbbf24;font-weight:bold;"></div>
    `;
    document.body.appendChild(mod);
  }
  renderDailyQuests();
  mod.style.display = 'flex';
};

function renderDailyQuests() {
  const qItems = [
    { done: dailyQuestsState.q1_win, title: "1. Одержать 1 победу на Арене или в Полевом тренажёре без оправданий", act: () => { dailyQuestsState.q1_win = true; saveTriadState(); renderDailyQuests(); } },
    { done: dailyQuestsState.q2_mem, title: "2. Закрепить 1 карточку в Повторителе Памяти Эббингауза", act: () => { dailyQuestsState.q2_mem = true; saveTriadState(); renderDailyQuests(); } },
    { done: dailyQuestsState.q3_voice, title: "3. Прослушать 1 фразу с американским или британским акцентом", act: () => { dailyQuestsState.q3_voice = true; saveTriadState(); renderDailyQuests(); } }
  ];

  const list = document.getElementById('dq-list');
  list.innerHTML = qItems.map((q, i) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 14px;background:${q.done ? '#091c15' : '#13131a'};border:1px solid ${q.done ? '#10b981' : '#27272a'};border-radius:8px;">
      <span style="font-size:13px;font-weight:bold;color:${q.done ? '#34d399' : '#f4f4f5'};">${q.done ? '✔ ' : ''}${q.title}</span>
      <button id="dq-mark-${i}" style="padding:6px 12px;background:${q.done ? '#064e3b' : '#1e3a8a'};border:1px solid ${q.done ? '#10b981' : '#38bdf8'};border-radius:5px;color:#fff;font-size:11px;font-weight:bold;cursor:pointer;">${q.done ? 'ВЫПОЛНЕНО' : 'ОТМЕТИТЬ'}</button>
    </div>
  `).join('');

  qItems.forEach((q, i) => {
    const b = document.getElementById(`dq-mark-${i}`);
    if (b && !q.done) b.onclick = q.act;
  });

  const allOk = dailyQuestsState.q1_win && dailyQuestsState.q2_mem && dailyQuestsState.q3_voice;
  if (allOk && !dailyQuestsState.claimed) {
    dailyQuestsState.claimed = true;
    saveTriadState();
    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 750;
    localStorage.setItem('singularity_iq_bonus', curSIQ);
  }

  document.getElementById('dq-footer').innerHTML = allOk
    ? '<span style="color:#10b981;">🏆 ВСЕ 3 КВЕСТА ВЫПОЛНЕНЫ! СУНДУК НАГРАДЫ ОТКРЫТ (+750 S-IQ)!</span>'
    : '<span>Награда за закрытие всех 3 мини-квестов: +750 S-IQ</span>';
}

// Добавляем кнопки в верхнюю панель
setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (!grp) return;

  const btns = [
    { id: 'btn-triad-debates', text: '⚔️ ДЕБАТЫ 1 НА 1', border: '#ef4444', color: '#fecaca', fn: openDebateDuelModal },
    { id: 'btn-triad-shop',    text: '🛒 ЛАВКА 999',     border: '#f59e0b', color: '#fde68a', fn: openArtifactShopModal },
    { id: 'btn-triad-quests',  text: '🎯 КВЕСТЫ',        border: '#10b981', color: '#6ee7b7', fn: openDailyQuestsModal }
  ];

  btns.forEach(item => {
    if (!document.getElementById(item.id)) {
      const b = document.createElement('button');
      b.id = item.id;
      b.className = 'os-tab';
      b.style.borderColor = item.border;
      b.style.color = item.color;
      b.innerText = item.text;
      b.onclick = item.fn;
      grp.appendChild(b);
    }
  });
}, 1400);

