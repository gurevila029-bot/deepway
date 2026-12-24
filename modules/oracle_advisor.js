// === НЕЙРО-СИНГУЛЯРНОСТЬ 20X: ЖИВОЙ РЕНТГЕН СМЫСЛОВ И СВЕРХ-ПОТОК ===
let superFlowStreak = 0;

function detectHiddenMechanism(text) {
  const low = (text || "").toLowerCase();
  if (low.includes("50%") || low.includes("процент") || low.includes("остатк")) return "ЗАКОН АСИММЕТРИИ ПРОЦЕНТОВ: База расчёта меняется — минус X% и плюс X% всегда дают убыток.";
  if (low.includes("секунд") || low.includes("срочно") || low.includes("прямо сейчас") || low.includes("быстро")) return "ИСКУССТВЕННАЯ СРОЧНОСТЬ: Сжатие времени для отключения префронтальной коры мозга.";
  if (low.includes("выдумал") || low.includes("память") || low.includes("не говорил") || low.includes("кажется")) return "ГАЗЛАЙТИНГ: Попытка расшатать твою опору на собственную память и факты.";
  if (low.includes("жалко") || low.includes("потратил") || low.includes("сто лет") || low.includes("дружб")) return "ЛОВУШКА НЕВОЗВРАТНЫХ ЗАТРАТ: Давление прошлым опытом ради невыгодного шага в настоящем.";
  if (low.includes("темноте") || low.includes("света") || low.includes("видел") || low.includes("алиби")) return "ДЕТЕКТОР ПРОТИВОРЕЧИЙ: Ищи физическую нестыковку во времени, освещении или пространстве.";
  if (low.includes("пошутил") || low.includes("нежный") || low.includes("дуйся")) return "ПАССИВНАЯ АГРЕССИЯ ПОД МАСКОЙ ШУТКИ: Обесценивание твоих границ с уходом от ответственности.";
  return "ТАКТИЧЕСКАЯ КАЛИБРОВКА: Отдели эмоции собеседника от проверяемых фактов и задай вопрос «Как?».";
}

if (typeof prepareScenarioRender === 'function') {
  const prevPrepOracle = prepareScenarioRender;
  prepareScenarioRender = function() {
    prevPrepOracle();
    const mech = detectHiddenMechanism((curSc.story || "") + " " + (curSc.quote || ""));
    let radarEl = document.getElementById('oracle-xray-bar');
    if (!radarEl) {
      radarEl = document.createElement('div');
      radarEl.id = 'oracle-xray-bar';
      radarEl.style.cssText = "margin-top:10px;padding:7px 12px;background:rgba(56,189,248,0.1);border-left:3px solid #38bdf8;font-size:12px;color:#7dd3fc;";
      const speechEl = document.getElementById('boss-direct-speech');
      if (speechEl && speechEl.parentNode) speechEl.parentNode.insertBefore(radarEl, speechEl.nextSibling);
    }
    radarEl.innerHTML = `<b>🧠 РЕНТГЕН СИНГУЛЯРНОСТИ 20X:</b> ${mech} &nbsp;|&nbsp; <span style="color:#fbbf24;">ПОТОК: ${superFlowStreak}/5</span>`;
  };
}

if (typeof triggerHit === 'function') {
  const prevHitOracle = triggerHit;
  triggerHit = function(isGood, msg) {
    if (isGood) {
      superFlowStreak++;
      if (superFlowStreak >= 5) {
        const bonus = 150;
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + bonus;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        st.hp = Math.min(100, st.hp + 10);
        msg += ` [🔥 СВЕРХ-ПОТОК 20X: +${bonus} S-IQ!]`;
      }
    } else {
      superFlowStreak = 0;
    }
    prevHitOracle(isGood, msg);
  };
}
