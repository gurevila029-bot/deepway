// === ЖИВОЙ НЕЙРО-АДАПТАТОР ЭВОЛЮЦИИ РАЗУМА 10X (8 ВЕКТОРОВ + РЕЗОНАНС ПОЛУШАРИЙ + ДНЕВНИК ИНСАЙТОВ) ===
let brainVectors = JSON.parse(localStorage.getItem('brain_vectors_10x') || 'null') || {
  logic: 80, math: 82, lateral: 75, eq: 85,
  spatial: 78, memory: 80, speed: 76, lieDetect: 81,
  evolutionCycle: 1,
  lastCardUsed: -1,
  resonanceCombo: 0
};

let brainInsightsLog = JSON.parse(localStorage.getItem('brain_insights_log') || '[]');

function saveBrainVectors() {
  localStorage.setItem('brain_vectors_10x', JSON.stringify(brainVectors));
  localStorage.setItem('brain_insights_log', JSON.stringify(brainInsightsLog.slice(-40)));
}

function getWeakestBrainVector() {
  const arr = [
    { key: 'logic', name: 'Логика', val: brainVectors.logic, app: 'neuro_apps/chain_riddles.html', title: '13. ЦЕПНОЙ СИНТЕЗ ЗАГАДОК' },
    { key: 'math', name: 'Расчёт', val: brainVectors.math, app: 'neuro_apps/math_physics_lab.html', title: '14. ЛАБОРАТОРИЯ МАТЕМАТИКИ И ФИЗИКИ' },
    { key: 'lateral', name: 'Нестандарт', val: brainVectors.lateral, app: 'neuro_apps/reality_glitch_999.html', title: '21. 10D ЗАЗЕРКАЛЬЕ И ПАРАДОКСЫ' },
    { key: 'eq', name: 'Контроль речи', val: brainVectors.eq, app: 'neuro_apps/negotiation_sim.html', title: '11. СИМУЛЯТОР РЕАЛЬНЫХ ПЕРЕГОВОРОВ' }
  ].sort((a, b) => a.val - b.val);
  return arr[0];
}

function renderBrainEvolutionHUD() {
  const elL = document.getElementById('ev-log');
  const elM = document.getElementById('ev-math');
  const elA = document.getElementById('ev-lat');
  const elE = document.getElementById('ev-eq');
  const elT = document.getElementById('ev-target');
  if (!elL) return;

  elL.innerText = brainVectors.logic + '%';
  elM.innerText = brainVectors.math + '%';
  elA.innerText = brainVectors.lateral + '%';
  elE.innerText = brainVectors.eq + '%';

  const weak = getWeakestBrainVector();
  elT.innerText = `${weak.name} (Ц.${brainVectors.evolutionCycle})`;
}

// 1. Умный Шаг Дня: открывает тренажёр именно для самого отстающего вектора ума
function launchSmartStepOfDay() {
  const weak = getWeakestBrainVector();
  if (typeof openInnerApp === 'function') {
    openInnerApp(weak.app, `🚀 УМНЫЙ ШАГ ДНЯ (${weak.name.toUpperCase()}): ${weak.title}`);
  }
}

// 2. Дневник Инсайтов: показывает выжимку того, чему научился мозг
function openInsightsJournal() {
  const listHtml = brainInsightsLog.length
    ? brainInsightsLog.slice().reverse().map((it, i) => `• [Цикл #${it.cycle}] ${it.text}`).join('\n\n')
    : 'Пока записей нет — сделай 2–3 точных хода в игре, и адаптатор начнёт записывать твои ключевые выводы!';
  alert(`📖 ДНЕВНИК ЭВОЛЮЦИИ РАЗУМА (ЗАПИСЕЙ: ${brainInsightsLog.length})\n\n${listHtml}`);
}

// 3. Бережная адаптация каждого раунда и фоновая прокачка
if (typeof prepareScenarioRender === 'function') {
  const prevPrepEvol = prepareScenarioRender;
  prepareScenarioRender = function() {
    prevPrepEvol();
    renderBrainEvolutionHUD();

    const weak = getWeakestBrainVector();
    const storyEl = document.getElementById('situation-story');
    if (!storyEl || !curSc) return;

    if (typeof ironmanActive === 'undefined' || !ironmanActive) {
      timeLeft = Math.max(timeLeft, 60);
    }

    if (st.level % 2 === 0 && curSc.type === "standard") {
      const tips = {
        lateral: "🌀 <b>ФОКУС НЕСТАНДАРТНОГО УМА:</b> Попробуй обойти ловушку сбоку (Инверсия или Вопрос «Как?»), не сталкиваясь в лоб.",
        math: `⚡ <b>ФОКУС РАСЧЁТА:</b> Прикинь в уме без спешки: ${14 + (st.level % 8)} × 12 = ${(14 + (st.level % 8)) * 12}.`,
        logic: "🧠 <b>ФОКУС ДЕДУКЦИИ:</b> Отдели сухие проверяемые факты от эмоциональных оценок собеседника.",
        eq: "🛡️ <b>ФОКУС РЕЧИ:</b> Сделай спокойный выдох — твоя позиция не нуждается в оправданиях."
      };
      storyEl.innerHTML += `<div style="margin-top:8px;padding:6px 10px;background:rgba(56,189,248,0.1);border-left:3px solid #38bdf8;font-size:12px;color:#bae6fd;">${tips[weak.key]}</div>`;
    }
  };
}

// 4. Резонанс полушарий и непрерывная эволюция 8 векторов при каждом точном шаге
if (typeof triggerHit === 'function') {
  const prevHitEvol = triggerHit;
  triggerHit = function(isGood, msg) {
    if (isGood) {
      const weak = getWeakestBrainVector();
      brainVectors[weak.key] = Math.min(100, brainVectors[weak.key] + 3);
      brainVectors.logic   = Math.min(100, brainVectors.logic + 1);
      brainVectors.math    = Math.min(100, brainVectors.math + 1);
      brainVectors.lateral = Math.min(100, brainVectors.lateral + 1);
      brainVectors.eq      = Math.min(100, brainVectors.eq + 1);
      brainVectors.spatial = Math.min(100, brainVectors.spatial + 1);
      brainVectors.memory  = Math.min(100, brainVectors.memory + 1);
      brainVectors.speed   = Math.min(100, brainVectors.speed + 1);
      brainVectors.lieDetect = Math.min(100, brainVectors.lieDetect + 1);

      brainVectors.resonanceCombo++;
      if (brainVectors.resonanceCombo % 3 === 0) {
        const resBonus = 180;
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + resBonus;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        msg += ` [✨ РЕЗОНАНС ПОЛУШАРИЙ ×2.5: +${resBonus} S-IQ!]`;

        if (curSc && curSc.briefing) {
          brainInsightsLog.push({ cycle: brainVectors.evolutionCycle, text: `${curSc.name || 'Тактика'}: ${curSc.briefing}` });
        }
      }

      if (brainVectors.logic >= 100 && brainVectors.math >= 100 && brainVectors.lateral >= 100 && brainVectors.eq >= 100) {
        brainVectors.evolutionCycle++;
        brainVectors.logic = 70; brainVectors.math = 70; brainVectors.lateral = 70; brainVectors.eq = 70;
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 1200;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        msg += ` [🌟 ЦИКЛ ЭВОЛЮЦИИ МОЗГА #${brainVectors.evolutionCycle}: +1 200 S-IQ!]`;
      }

      saveBrainVectors();
      renderBrainEvolutionHUD();
    } else {
      brainVectors.resonanceCombo = 0;
      saveBrainVectors();
      if (curSc && curSc.example) {
        msg += ` | 💡 Подсказка 999 IQ: ${curSc.example}`;
      }
    }
    prevHitEvol(isGood, msg);
  };
}

setTimeout(renderBrainEvolutionHUD, 400);
