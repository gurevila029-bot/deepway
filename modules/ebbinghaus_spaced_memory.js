// === УМНЫЙ ПОВТОРИТЕЛЬ ПАМЯТИ ПО ЭББИНГАУЗУ 5X (ACTIVE RECALL + СИНХРОНИЗАЦИЯ С АКАДЕМИЕЙ И КНИЖКОЙ) ===
const EBBINGHAUS_INTERVALS_MS = [
  5 * 60 * 1000,         // Этап 1: через 5 минут
  60 * 60 * 1000,        // Этап 2: через 1 час
  24 * 3600 * 1000,      // Этап 3: через 24 часа
  3 * 24 * 3600 * 1000,  // Этап 4: через 3 дня
  7 * 24 * 3600 * 1000   // Этап 5: через 7 дней (Долговременная память)
];

let spacedCards = JSON.parse(localStorage.getItem('ebbinghaus_cards_v1') || 'null') || [
  {
    id: "EB_BASE_1",
    topic: "Математика ловушек (-50% и +50%)",
    question: "Если ты потерял 50% ресурса, а затем получил +50% от остатка — сколько процентов от начального значения у тебя останется?",
    keyword: "75",
    answer: "75% (убыток 25%, так как второй процент берётся от уменьшенной базы).",
    opts: ["75% (убыток 25%)", "100% (выход в ноль)", "125% (прибыль 25%)"],
    okIdx: 0, stage: 0, nextReview: Date.now()
  },
  {
    id: "EB_BASE_2",
    topic: "Физика импульса и торможения (E = mv²/2)",
    question: "Во сколько раз увеличится тормозной путь и кинетическая энергия при росте скорости в 3 раза?",
    keyword: "9",
    answer: "В 9 раз (пропорционально квадрату скорости: 3² = 9).",
    opts: ["В 9 раз (3²)", "В 3 раза", "В 6 раз"],
    okIdx: 0, stage: 0, nextReview: Date.now()
  },
  {
    id: "EB_BASE_3",
    topic: "Тактика переговоров (Калиброванный вопрос)",
    question: "Какое одно слово в начале вопроса лучше всего возвращает ответственность манипулятору без агрессии и оправданий?",
    keyword: "КАК",
    answer: "Слово «Как?» (например: «Как именно я могу это сделать в текущих условиях?»).",
    opts: ["«Как?»", "«Почему?»", "«Зачем?»"],
    okIdx: 0, stage: 0, nextReview: Date.now()
  },
  {
    id: "EB_BASE_4",
    topic: "Детекция микровыражений (Пол Экман)",
    question: "Какая базовая эмоция единственная проявляется на лице строго асимметрично (односторонняя ухмылка)?",
    keyword: "ПРЕЗРЕНИЕ",
    answer: "Презрение (скрытое чувство превосходства).",
    opts: ["Презрение", "Искренняя радость", "Сильный страх"],
    okIdx: 0, stage: 0, nextReview: Date.now()
  },
  {
    id: "EB_BASE_5",
    topic: "Логика и намерения (Бритва Хэнлона)",
    question: "Чему в первую очередь стоит приписывать чужие промахи вместо заговора и злого умысла?",
    keyword: "НЕВНИМАТЕЛЬНОСТ",
    answer: "Обычной невнимательности, спешке или некомпетентности.",
    opts: ["Невнимательности или ошибке", "Тайному заговору против тебя", "Абсолютному злому умыслу"],
    okIdx: 0, stage: 0, nextReview: Date.now()
  }
];

function saveSpacedCards() {
  localStorage.setItem('ebbinghaus_cards_v1', JSON.stringify(spacedCards));
  updateEbbinghausBadge();
}

function registerSpacedCard(id, topic, question, answer, opts, okIdx, urgent = false, keyword = "") {
  const existing = spacedCards.find(c => c.id === id);
  if (existing) {
    if (urgent) {
      existing.stage = 0;
      existing.nextReview = Date.now() + 60 * 1000;
    }
  } else {
    spacedCards.push({
      id, topic, question, answer, opts, okIdx, keyword,
      stage: 0,
      nextReview: urgent ? (Date.now() + 60 * 1000) : (Date.now() + EBBINGHAUS_INTERVALS_MS[0])
    });
  }
  saveSpacedCards();
}

// Подтягивание 10 свежих карточек из Академии моделей и Софизмов
function importCardsFromAcademy() {
  let added = 0;
  if (window.MENTAL_MODELS_1MB) {
    for (let i = 0; i < 6; i++) {
      const m = window.MENTAL_MODELS_1MB[Math.floor(Math.random() * 10)];
      const cid = "MM_EB_" + m.title.slice(0, 20);
      if (!spacedCards.some(x => x.id === cid)) {
        spacedCards.push({
          id: cid,
          topic: m.cat,
          question: `В чём главная суть ментальной модели «${m.title.split('—')[0].trim()}»?`,
          answer: m.essence,
          opts: [m.essence, m.anti, "Всегда соглашаться на первые условия без проверки"],
          okIdx: 0, stage: 0, nextReview: Date.now()
        });
        added++;
      }
    }
  }
  if (window.SOPHISMS_AND_TEXTS_DB) {
    for (let j = 0; j < 4; j++) {
      const s = window.SOPHISMS_AND_TEXTS_DB[Math.floor(Math.random() * 5)];
      const sid = "SF_EB_" + s.name.slice(0, 20);
      if (!spacedCards.some(x => x.id === sid)) {
        spacedCards.push({
          id: sid,
          topic: "Детектор софизмов",
          question: `Как нейтрализовать логическую уловку «${s.name.split('[')[0].trim()}»?`,
          answer: s.counter,
          opts: [s.counter, "Начать кричать и переходить на личности", "Признать свою вину и замолчать"],
          okIdx: 0, stage: 0, nextReview: Date.now()
        });
        added++;
      }
    }
  }
  saveSpacedCards();
  renderEbbinghausSession(true);
}

if (typeof triggerHit === 'function') {
  const prevHitEb = triggerHit;
  triggerHit = function(isGood, msg) {
    if (curSc && curSc.name && curSc.briefing) {
      const cardId = "SC_EB_" + curSc.name.slice(0, 22);
      registerSpacedCard(
        cardId,
        curSc.name,
        `Какой главный вывод и контр-приём работает в ситуации «${curSc.name}»?`,
        curSc.briefing,
        [curSc.briefing, "Начать громко спорить и оправдываться", "Согласиться на все условия в спешке"],
        0,
        !isGood
      );
    }
    prevHitEb(isGood, msg);
  };
}

function getDueSpacedCards() {
  const now = Date.now();
  return spacedCards.filter(c => c.nextReview <= now);
}

function updateEbbinghausBadge() {
  const btn = document.getElementById('ebbinghaus-nav-btn');
  if (!btn) return;
  const dueCount = getDueSpacedCards().length;
  btn.innerText = dueCount > 0 ? `🧠 ПАМЯТЬ ЭББИНГАУЗА (${dueCount})` : `🧠 ПАМЯТЬ (${spacedCards.length})`;
  btn.style.borderColor = dueCount > 0 ? '#10b981' : '#3f3f46';
  btn.style.color = dueCount > 0 ? '#6ee7b7' : '#d4d4d8';
}

function buildEbbinghausModal() {
  const old = document.getElementById('ebbinghaus-modal');
  if (old) old.remove();

  const mod = document.createElement('div');
  mod.id = 'ebbinghaus-modal';
  mod.style.cssText = 'position:fixed;inset:32px;z-index:960;background:#09090d;border:2px solid #10b981;border-radius:12px;padding:18px 24px;display:none;flex-direction:column;box-shadow:0 25px 80px rgba(0,0,0,0.95);';
  mod.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
      <span style="font-size:14.5px;font-weight:900;color:#34d399;">🧠 КВАНТОВЫЙ ПОВТОРИТЕЛЬ ПАМЯТИ 5X (ЭББИНГАУЗ + ACTIVE RECALL)</span>
      <div style="display:flex;gap:8px;">
        <button onclick="importCardsFromAcademy()" style="background:#1e3a8a;color:#bfdbfe;border:1px solid #38bdf8;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;font-size:11px;">📥 ДОБАВИТЬ ИЗ АКАДЕМИИ</button>
        <button onclick="forceReviewAllCards()" style="background:#064e3b;color:#a7f3d0;border:1px solid #10b981;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;font-size:11px;">⚡ БЛИЦ ПО ВСЕМ КАРТОЧКАМ</button>
        <button onclick="document.getElementById('ebbinghaus-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:6px 14px;border-radius:6px;font-weight:bold;cursor:pointer;font-size:11.5px;">✕ ЗАКРЫТЬ</button>
      </div>
    </div>
    <div id="eb-review-stage" style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:10px;overflow-y:auto;"></div>
    <div id="eb-feedback-line" style="min-height:24px;font-size:13px;font-weight:bold;text-align:center;margin-bottom:8px;"></div>
    <div id="eb-stats-footer" style="border-top:1px solid #27272a;padding-top:10px;font-size:12px;color:#a1a1aa;display:flex;justify-content:space-between;"></div>
  `;
  document.body.appendChild(mod);
}

function renderEbbinghausSession(forceAll = false) {
  if (!document.getElementById('ebbinghaus-modal')) buildEbbinghausModal();
  const stage = document.getElementById('eb-review-stage');
  const footer = document.getElementById('eb-stats-footer');
  const fb = document.getElementById('eb-feedback-line');
  if (fb) fb.innerHTML = '';

  const mastered = spacedCards.filter(c => c.stage >= 4).length;
  footer.innerHTML = `<span>Карточек в нейро-базе: <b>${spacedCards.length}</b></span><span>Вшито навсегда (Этап 5/5): <b style="color:#10b981;">${mastered}</b></span>`;

  const pool = forceAll ? spacedCards : getDueSpacedCards();
  if (pool.length === 0) {
    const nextTime = Math.min(...spacedCards.map(c => c.nextReview));
    const minsLeft = Math.max(1, Math.round((nextTime - Date.now()) / 60000));
    stage.innerHTML = `
      <div style="font-size:42px;margin-bottom:10px;">🛡️</div>
      <div style="font-size:18px;font-weight:900;color:#34d399;margin-bottom:6px;">ВСЕ ТЕКУЩИЕ ЗНАНИЯ ЗАКРЕПЛЕНЫ ПО ЭББИНГАУЗУ!</div>
      <div style="font-size:13.5px;color:#d4d4d8;max-width:540px;line-height:1.55;">Следующее плановое повторение на кривой забывания через <b>~${minsLeft} мин.</b><br>Нажми <b>«📥 Добавить из Академии»</b> для новых тем или <b>«⚡ Блиц по всем карточкам»</b> для тренировки сейчас.</div>
    `;
    return;
  }

  const card = pool[0];
  const strengthPct = Math.min(100, (card.stage + 1) * 20);
  const useActiveRecall = (card.stage >= 2 && card.keyword && card.keyword.length > 0);

  if (useActiveRecall) {
    stage.innerHTML = `
      <div style="width:100%;max-width:680px;background:#121218;border:1px solid #f59e0b;border-radius:10px;padding:20px;text-align:left;">
        <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#fbbf24;margin-bottom:8px;">
          <span>✍️ РЕЖИМ АКТИВНОГО ВСПОМИНАНИЯ • ${card.topic.toUpperCase()}</span>
          <span>ПРОЧНОСТЬ: ${strengthPct}% (ЭТАП ${card.stage + 1}/5)</span>
        </div>
        <div style="font-size:16.5px;font-weight:700;color:#f4f4f5;line-height:1.5;margin-bottom:14px;">${card.question}</div>
        <div style="display:flex;gap:8px;">
          <input id="eb-recall-inp" placeholder="Впиши ключевое слово или число по памяти..." style="flex:1;background:#09090d;border:1px solid #3f3f46;border-radius:8px;color:#fff;padding:11px 14px;font-size:14.5px;user-select:text;">
          <button onclick="checkRecallInput('${card.id}', ${forceAll})" style="padding:0 22px;background:#059669;border:none;border-radius:8px;color:#000;font-weight:900;cursor:pointer;">ПРОВЕРИТЬ</button>
        </div>
      </div>
    `;
    const inp = document.getElementById('eb-recall-inp');
    if (inp) { inp.focus(); inp.onkeydown = e => { if (e.key === 'Enter') checkRecallInput(card.id, forceAll); }; }
  } else {
    const shufOpts = card.opts.map((t, i) => ({ t, isOk: i === card.okIdx })).sort(() => Math.random() - 0.5);
    stage.innerHTML = `
      <div style="width:100%;max-width:680px;background:#121218;border:1px solid #3f3f46;border-radius:10px;padding:20px;text-align:left;">
        <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:8px;">
          <span>ТЕМА: ${card.topic.toUpperCase()}</span>
          <span>ПРОЧНОСТЬ: ${strengthPct}% (ЭТАП ${card.stage + 1}/5)</span>
        </div>
        <div style="font-size:16.5px;font-weight:700;color:#f4f4f5;line-height:1.5;margin-bottom:14px;">${card.question}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${shufOpts.map((o, idx) => `<button class="eb-opt-btn" onclick="answerEbbinghausCard('${card.id}', ${o.isOk}, ${forceAll})" style="padding:12px 14px;background:#181820;border:1px solid #3f3f46;border-radius:8px;color:#fff;font-size:13px;font-weight:bold;text-align:left;cursor:pointer;">[${idx+1}] ${o.t}</button>`).join('')}
        </div>
      </div>
    `;
  }
}

function checkRecallInput(cardId, forceAll) {
  const card = spacedCards.find(c => c.id === cardId);
  if (!card) return;
  const val = (document.getElementById('eb-recall-inp')?.value || '').trim().toUpperCase().replace(/Ё/g, 'Е');
  const isOk = val.includes(card.keyword.toUpperCase().replace(/Ё/g, 'Е'));
  answerEbbinghausCard(cardId, isOk, forceAll);
}

function answerEbbinghausCard(cardId, isOk, forceAll) {
  const card = spacedCards.find(c => c.id === cardId);
  if (!card) return;
  const fb = document.getElementById('eb-feedback-line');

  if (isOk) {
    card.stage = Math.min(4, card.stage + 1);
    card.nextReview = Date.now() + EBBINGHAUS_INTERVALS_MS[card.stage];
    const bonus = 120 + card.stage * 30;
    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + bonus;
    localStorage.setItem('singularity_iq_bonus', curSIQ);
    if (fb) fb.innerHTML = `<span style="color:#10b981;">✔ ЗАКРЕПЛЕНО! ${card.answer} (+${bonus} S-IQ)</span>`;

    // Если карточка достигла 5-го этапа — вписываем её в Старую Потёртую Записную Книжку навсегда
    if (card.stage === 4 && typeof notebookPages !== 'undefined' && typeof saveVintageNotebook === 'function') {
      const lastP = notebookPages[notebookPages.length - 1];
      if (lastP && !lastP.leftNote.includes(card.topic)) {
        lastP.leftNote += `\n\n★ [ВШИТО В ПАМЯТЬ]: ${card.topic} — ${card.answer}`;
        saveVintageNotebook();
      }
    }
  } else {
    card.stage = 0;
    card.nextReview = Date.now() + 60 * 1000;
    if (fb) fb.innerHTML = `<span style="color:#ef4444;">✘ ПОВТОРИТЬ ЧЕРЕЗ 1 МИНУТУ! Верный ответ: ${card.answer}</span>`;
  }

  saveSpacedCards();
  // Перемещаем обработанную карточку в конец очереди для блиц-режима
  spacedCards = spacedCards.filter(c => c.id !== cardId);
  spacedCards.push(card);
  saveSpacedCards();

  setTimeout(() => renderEbbinghausSession(forceAll), 1300);
}

function openEbbinghausModal() {
  buildEbbinghausModal();
  renderEbbinghausSession(false);
  document.getElementById('ebbinghaus-modal').style.display = 'flex';
}

function forceReviewAllCards() {
  buildEbbinghausModal();
  renderEbbinghausSession(true);
}

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('ebbinghaus-nav-btn')) {
    const b = document.createElement('button');
    b.id = 'ebbinghaus-nav-btn';
    b.className = 'os-tab';
    b.onclick = openEbbinghausModal;
    grp.appendChild(b);
  }
  updateEbbinghausBadge();
  setInterval(updateEbbinghausBadge, 15000);
}, 450);
