// === СИНГУЛЯРНОСТЬ АБСОЛЮТА 4X: ГЛОБАЛЬНАЯ СВЯЗЬ ВСЕХ МОДУЛЕЙ, МАСТЕР-ПЛАН ДНЯ И 3-ШАГОВЫЙ ФИЛЬТР ===
let dailyPlanState = JSON.parse(localStorage.getItem('daily_plan_4x_state') || 'null') || {
  date: new Date().toDateString(),
  step1_mem: false,
  step2_neg: false,
  step3_log: false,
  step4_life: false,
  completedDays: 0
};

if (dailyPlanState.date !== new Date().toDateString()) {
  dailyPlanState.date = new Date().toDateString();
  dailyPlanState.step1_mem = false;
  dailyPlanState.step2_neg = false;
  dailyPlanState.step3_log = false;
  dailyPlanState.step4_life = false;
  localStorage.setItem('daily_plan_4x_state', JSON.stringify(dailyPlanState));
}

function saveDailyPlan4X() {
  localStorage.setItem('daily_plan_4x_state', JSON.stringify(dailyPlanState));
  updateMasterRankBadge();
}

// 1. ЕДИНЫЙ ИНДЕКС МАСТЕРА (УЧИТЫВАЕТ ВСЕ 23 МОДУЛЯ, ПАМЯТЬ, МЕДАЛИ И БЛОКНОТ)
function computeMasterRank4X() {
  const siq = Number(localStorage.getItem('singularity_iq_bonus') || 0);
  const achs = JSON.parse(localStorage.getItem('unlocked_achs_1000') || '[]').length;
  const ebMastered = JSON.parse(localStorage.getItem('ebbinghaus_cards_v1') || '[]').filter(c => c.stage >= 2).length;
  const nbPages = JSON.parse(localStorage.getItem('profiler_vintage_notebook_v1') || '[]').length;
  const rawScore = Math.floor(siq / 120) + achs * 2 + ebMastered * 3 + nbPages * 2 + (dailyPlanState.completedDays * 5);
  return Math.min(999, Math.max(1, rawScore));
}

function updateMasterRankBadge() {
  const navRight = document.querySelector('#os-nav-tabs > div:last-child');
  if (!navRight) return;
  let badge = document.getElementById('master-rank-4x-lbl');
  if (!badge) {
    badge = document.createElement('span');
    badge.id = 'master-rank-4x-lbl';
    badge.style.cssText = 'margin-left:10px;padding:3px 8px;background:#1c1917;border:1px solid #d97706;border-radius:5px;color:#fbbf24;font-size:11px;font-weight:900;';
    navRight.appendChild(badge);
  }
  const rank = computeMasterRank4X();
  badge.innerText = `★ РАНГ МАСТЕРА: ${rank}/999`;
}

// 2. КНОПКА «💡 3 ШАГА» НА АРЕНЕ (3-ШАГОВЫЙ ФИЛЬТР НОВИЧКА БЕЗ ГОТОВОЙ ПОДСКАЗКИ)
function injectThreeStepFilterBtn() {
  const row = document.getElementById('input-row');
  if (!row || document.getElementById('btn-3step-filter')) return;

  const btn = document.createElement('button');
  btn.id = 'btn-3step-filter';
  btn.type = 'button';
  btn.innerText = '💡 3 ШАГА';
  btn.title = 'Включить 3-шаговый фильтр новичка для поиска обходного пути';
  btn.style.cssText = 'padding:0 14px;background:#18181f;border:1px solid #f59e0b;border-radius:8px;color:#fbbf24;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;';
  btn.onclick = () => {
    const fb = document.getElementById('analysis-feedback');
    if (fb) {
      fb.innerHTML = `
        <div style="background:#17130d;border-left:3px solid #f59e0b;padding:8px 12px;border-radius:5px;color:#fde68a;font-size:12.5px;line-height:1.45;">
          <b>3-ШАГОВЫЙ ФИЛЬТР ПОИСКА ХОДА (БЕЗ ПОДСКАЗКИ ОТВЕТА):</b><br>
          1) <b>Запрети первый ход «в лоб»:</b> спор, крик или оправдания только усилят противника.<br>
          2) <b>Осмотри ресурсы вокруг:</b> у тебя есть пауза, уточняющий вопрос «Как?», согласие с фактом («Туман») и сухие цифры.<br>
          3) <b>Обойди препятствие сбоку:</b> переверни условие в свою пользу или верни выбор собеседнику!
        </div>
      `;
    }
  };
  row.insertBefore(btn, document.getElementById('send-text-btn'));
}

// 3. ОКНО «МАСТЕР-ПЛАН ДНЯ 4X» (ПОШАГОВЫЙ МАРШРУТ БЕЗ ПЕРЕГРУЗА)
function buildDailyPlanModal4X() {
  if (document.getElementById('daily-plan-4x-modal')) return;
  const mod = document.createElement('div');
  mod.id = 'daily-plan-4x-modal';
  mod.style.cssText = 'position:fixed;inset:42px;z-index:970;background:#0a0a0e;border:2px solid #f59e0b;border-radius:12px;padding:22px 26px;display:none;flex-direction:column;justify-content:space-between;box-shadow:0 25px 80px rgba(0,0,0,0.95);max-width:860px;margin:auto;max-height:540px;';
  mod.innerHTML = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:14px;">
        <span style="font-size:15px;font-weight:900;color:#fbbf24;">⚡ МАСТЕР-ПЛАН ДНЯ 4X (СИСТЕМА ПОСТОЯННОГО РОСТА БЕЗ ПЕРЕГРУЗА)</span>
        <button onclick="document.getElementById('daily-plan-4x-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:6px 14px;border-radius:6px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
      </div>
      <div style="font-size:13px;color:#d4d4d8;margin-bottom:14px;">Выполни 4 коротких шага в своём темпе, чтобы прокачать память, речь, логику и нейропластичность за 8–10 минут:</div>
      <div id="dp4x-steps-list" style="display:flex;flex-direction:column;gap:10px;"></div>
    </div>
    <div id="dp4x-footer" style="border-top:1px solid #27272a;padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:#a1a1aa;"></div>
  `;
  document.body.appendChild(mod);
}

function renderDailyPlanModal4X() {
  buildDailyPlanModal4X();
  const list = document.getElementById('dp4x-steps-list');
  const footer = document.getElementById('dp4x-footer');

  const steps = [
    {
      key: 'step1_mem',
      title: 'ШАГ 1 (2 мин): Закрепление памяти (Эббингауз + Дворец 25)',
      desc: 'Повтори 2–3 карточки в Повторителе Эббингауза, чтобы знания вшились навсегда.',
      btnTxt: '🧠 ОТКРЫТЬ ПАМЯТЬ',
      action: () => { dailyPlanState.step1_mem = true; saveDailyPlan4X(); document.getElementById('daily-plan-4x-modal').style.display='none'; if(typeof openEbbinghausModal==='function') openEbbinghausModal(); }
    },
    {
      key: 'step2_neg',
      title: 'ШАГ 2 (3 мин): Боевой раунд на Арене (Переговоры и защита границ)',
      desc: 'Отработай 1–2 ситуации на Арене или в Личной Академии (оценка 0–10 без скидок).',
      btnTxt: '⚔️ НА АРЕНУ',
      action: () => { dailyPlanState.step2_neg = true; saveDailyPlan4X(); document.getElementById('daily-plan-4x-modal').style.display='none'; if(typeof switchOsPage==='function') switchOsPage('arena'); }
    },
    {
      key: 'step3_log',
      title: 'ШАГ 3 (2 мин): Рентген цифр, логики и живой английский США',
      desc: 'Открой Модуль #23 (Личная Академия) и реши 1 задачу на расчёт или английский диалог.',
      btnTxt: '🎓 В АКАДЕМИЮ 999',
      action: () => { dailyPlanState.step3_log = true; saveDailyPlan4X(); document.getElementById('daily-plan-4x-modal').style.display='none'; if(typeof openInnerApp==='function') openInnerApp('neuro_apps/personal_academy_23.html','23. ЛИЧНАЯ АКАДЕМИЯ'); }
    },
    {
      key: 'step4_life',
      title: 'ШАГ 4 (1 мин): Правая рука для левши + Запись в потёртую книжку',
      desc: 'Зафиксируй 1 вывод дня чернилами в старой записной книжке и поработай правой рукой.',
      btnTxt: '📓 В ЗАПИСНУЮ КНИЖКУ',
      action: () => { dailyPlanState.step4_life = true; saveDailyPlan4X(); document.getElementById('daily-plan-4x-modal').style.display='none'; if(typeof openVintageNotebook==='function') openVintageNotebook(); }
    }
  ];

  list.innerHTML = '';
  steps.forEach((s, idx) => {
    const done = dailyPlanState[s.key];
    const row = document.createElement('div');
    row.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:${done ? '#091c15' : '#13131a'};border:1px solid ${done ? '#10b981' : '#27272a'};border-radius:8px;gap:12px;`;
    row.innerHTML = `
      <div>
        <div style="font-size:13px;font-weight:900;color:${done ? '#34d399' : '#f4f4f5'};">${done ? '✔ ' : ''}${s.title}</div>
        <div style="font-size:11.5px;color:#a1a1aa;margin-top:2px;">${s.desc}</div>
      </div>
      <button id="dp-btn-${idx}" style="padding:8px 14px;background:${done ? '#064e3b' : '#991b1b'};border:1px solid ${done ? '#10b981' : '#ef4444'};border-radius:6px;color:#fff;font-weight:800;font-size:11px;cursor:pointer;white-space:nowrap;">${done ? 'ВЫПОЛНЕНО' : s.btnTxt}</button>
    `;
    list.appendChild(row);
    document.getElementById(`dp-btn-${idx}`).onclick = s.action;
  });

  const allDone = dailyPlanState.step1_mem && dailyPlanState.step2_neg && dailyPlanState.step3_log && dailyPlanState.step4_life;
  if (allDone && !dailyPlanState.rewardClaimedToday) {
    dailyPlanState.rewardClaimedToday = true;
    dailyPlanState.completedDays++;
    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 500;
    localStorage.setItem('singularity_iq_bonus', curSIQ);
    saveDailyPlan4X();
  }

  footer.innerHTML = `
    <span>Закрыто полных дней эволюции: <b style="color:#fbbf24;">${dailyPlanState.completedDays}</b></span>
    <span style="color:#10b981;font-weight:bold;">${allDone ? '🏆 МАСТЕР-ПЛАН ДНЯ ВЫПОЛНЕН (+500 S-IQ)!' : 'Бонус за все 4 шага: +500 S-IQ'}</span>
  `;
}

function openDailyPlanModal4X() {
  renderDailyPlanModal4X();
  document.getElementById('daily-plan-4x-modal').style.display = 'flex';
}

// Автоматическая фиксация прогресса в Мастер-Плане при реальных действиях
if (typeof triggerHit === 'function') {
  const prevHit4X = triggerHit;
  triggerHit = function(isGood, msg) {
    if (isGood && !dailyPlanState.step2_neg) {
      dailyPlanState.step2_neg = true;
      saveDailyPlan4X();
    }
    prevHit4X(isGood, msg);
    updateMasterRankBadge();
  };
}

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('daily-plan-nav-btn')) {
    const b = document.createElement('button');
    b.id = 'daily-plan-nav-btn';
    b.className = 'os-tab';
    b.style.borderColor = '#f59e0b';
    b.style.background = '#1f1608';
    b.style.color = '#fde68a';
    b.innerText = '⚡ ПЛАН ДНЯ 4X';
    b.onclick = openDailyPlanModal4X;
    grp.insertBefore(b, grp.firstChild);
  }
  injectThreeStepFilterBtn();
  updateMasterRankBadge();
}, 500);
