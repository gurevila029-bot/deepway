// === СИНГУЛЯРНОСТЬ ОМЕГА 1024X: ЯКОРЬ РАБОЧЕЙ ПАМЯТИ, НАУЧНЫЕ АНАЛОГИИ И БИЛИНГВАЛЬНЫЙ ФОРСАЖ ===
let bilingualBoost1024X = false;
let activeMemoryAnchor1024X = null;

const scienceIsomorphisms1024X = [
  "⚛️ ИЗОМОРФИЗМ ФИЗИКИ: Щит «Туман» работает как сверхтекучесть — импульс противника проходит сквозь тебя без трения и не разрушает твою систему.",
  "📐 ИЗОМОРФИЗМ МАТЕМАТИКИ: Вопрос «Как?» переводит уравнение с двумя неизвестными на сторону оппонента, где он сам вынужден искать решение.",
  "♟️ ИЗОМОРФИЗМ ТЕОРИИ ИГР: Отказ от выбора из двух плохих вариантов (Ложная дилемма) разрушает матрицу выигрыша манипулятора.",
  "🧠 ИЗОМОРФИЗМ НЕЙРОБИОЛОГИИ: Пауза в 3 секунды перед ответом переключает управление с импульсивной миндалины на префронтальную кору.",
  "⚖️ ИЗОМОРФИЗМ ТЕРМОДИНАМИКИ: Снижая эмоциональный накал речи, ты замедляешь хаотичное движение молекул конфликта до полного остывания."
];

const englishContextualPairs1024X = [
  { ru: "Давай не будем усложнять — посмотрим на суть.", en: "Let's keep it simple — bottom line, what are the real numbers?" },
  { ru: "Резонно, не торопись. Давай спишемся позже.", en: "Fair enough, no rush at all. Let's touch base once you check it!" },
  { ru: "Звучит отлично, это точно стоит попробовать.", en: "Sounds good to me — it's definitely worth a shot." },
  { ru: "Без проблем, я разберусь с этим и напишу.", en: "No worries, I'll look into it and keep you posted." }
];

// 1. СКРЫТЫЙ ЯКОРЬ РАБОЧЕЙ ПАМЯТИ (DUAL-TASK ANCHOR) + БИЛИНГВАЛЬНЫЙ КОНТЕКСТ
if (typeof prepareScenarioRender === 'function') {
  const prevPrep1024X = prepareScenarioRender;
  prepareScenarioRender = function() {
    prevPrep1024X();
    activeMemoryAnchor1024X = null;
    const oldAnchor = document.getElementById('mem-anchor-1024x');
    if (oldAnchor) oldAnchor.remove();

    // Генерируем 3-символьный якорь памяти на 4.5 секунды для тренировки оперативной памяти
    const letters = "АБВГДКМНПРСТ";
    const l1 = letters[Math.floor(Math.random() * letters.length)];
    const num = Math.floor(Math.random() * 89) + 10;
    const l2 = letters[Math.floor(Math.random() * letters.length)];
    activeMemoryAnchor1024X = `${l1}-${num}-${l2}`;

    const term = document.getElementById('story-terminal');
    if (term) {
      const box = document.createElement('div');
      box.id = 'mem-anchor-1024x';
      box.style.cssText = 'background:#141824;border:1px solid #38bdf8;color:#7dd3fc;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:800;margin-bottom:6px;display:flex;justify-content:space-between;';
      box.innerHTML = `<span>🧠 ЯКОРЬ РАБОЧЕЙ ПАМЯТИ (ЗАПОМНИ НА 4 СЕК): <b style="color:#fbbf24;font-size:12.5px;">${activeMemoryAnchor1024X}</b></span><span>+180 S-IQ ПОСЛЕ ПОБЕДЫ</span>`;
      term.insertBefore(box, term.firstChild);

      setTimeout(() => {
        if (box && box.parentNode) {
          box.innerHTML = `<span>🧠 ЯКОРЬ ПАМЯТИ СКРЫТ (УДЕРЖИВАЙ В ГОЛОВЕ ДО КОНЦА ХОДА)</span><span style="color:#fbbf24;">АКТИВНО</span>`;
        }
      }, 4500);
    }

    // Если включён режим EN/RU Форсаж — добавляем деловой перевод США
    if (bilingualBoost1024X) {
      const speechEl = document.getElementById('boss-direct-speech');
      if (speechEl) {
        const pair = englishContextualPairs1024X[Math.floor(Math.random() * englishContextualPairs1024X.length)];
        speechEl.innerHTML += `<div style="margin-top:8px;padding-top:6px;border-top:1px dashed rgba(255,255,255,0.18);font-size:13.5px;color:#7dd3fc;">🇺🇸 <b>США-КОНТЕКСТ:</b> <i>"${pair.en}"</i></div>`;
      }
    }
  };
}

// 2. НАУЧНЫЙ ИЗОМОРФИЗМ И ПРОВЕРКА ЯКОРЯ ПАМЯТИ ПОСЛЕ ПОБЕДЫ
if (typeof triggerHit === 'function') {
  const prevHit1024X = triggerHit;
  triggerHit = function(isGood, msg) {
    if (isGood) {
      const iso = scienceIsomorphisms1024X[Math.floor(Math.random() * scienceIsomorphisms1024X.length)];
      msg += `<br><span style="color:#fbbf24;font-size:12px;">${iso}</span>`;

      if (activeMemoryAnchor1024X) {
        const savedCode = activeMemoryAnchor1024X;
        activeMemoryAnchor1024X = null;
        setTimeout(() => {
          const fb = document.getElementById('analysis-feedback');
          if (fb) {
            fb.innerHTML += `
              <div id="anchor-check-box" style="margin-top:8px;padding:8px 12px;background:#0f172a;border:1px solid #38bdf8;border-radius:6px;display:flex;align-items:center;gap:8px;">
                <span style="font-size:12px;color:#bae6fd;">🧠 <b>ПРОВЕРКА ПАМЯТИ:</b> Вспомни скрытый код якоря:</span>
                <input id="anchor-inp-1024x" placeholder="Например: А-45-К" style="background:#09090d;border:1px solid #38bdf8;color:#fff;padding:4px 8px;border-radius:4px;font-size:12px;width:120px;user-select:text;">
                <button onclick="verifyMemoryAnchor1024X('${savedCode}')" style="background:#0284c7;color:#fff;border:none;padding:5px 10px;border-radius:4px;font-weight:bold;font-size:11px;cursor:pointer;">ПРОВЕРИТЬ (+180 S-IQ)</button>
              </div>
            `;
          }
        }, 300);
      }
    }
    prevHit1024X(isGood, msg);
  };
}

window.verifyMemoryAnchor1024X = function(expected) {
  const inp = document.getElementById('anchor-inp-1024x');
  const box = document.getElementById('anchor-check-box');
  if (!inp || !box) return;
  const val = inp.value.trim().toUpperCase().replace(/\s+/g, '');
  if (val === expected || val === expected.replace(/-/g, '')) {
    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 180;
    localStorage.setItem('singularity_iq_bonus', curSIQ);
    box.innerHTML = `<span style="color:#10b981;font-weight:bold;font-size:12.5px;">✔ ЯКОРЬ РАБОЧЕЙ ПАМЯТИ УДЕРЖАН (${expected})! +180 S-IQ НАЧИСЛЕНО!</span>`;
  } else {
    box.innerHTML = `<span style="color:#ef4444;font-weight:bold;font-size:12.5px;">✘ Код был: ${expected}. В следующем раунде сфокусируй взгляд на 2 секунды!</span>`;
  }
};

// 3. КНОПКА ПЕРЕКЛЮЧЕНИЯ «🌐 EN/RU ФОРСАЖ» В ВЕРХНЕЙ ПАНЕЛИ
function toggleBilingualBoost1024X() {
  bilingualBoost1024X = !bilingualBoost1024X;
  const btn = document.getElementById('btn-bilingual-1024x');
  if (btn) {
    btn.innerText = bilingualBoost1024X ? '🌐 EN/RU: ВКЛ' : '🌐 EN/RU ФОРСАЖ';
    btn.style.borderColor = bilingualBoost1024X ? '#38bdf8' : '#3f3f46';
    btn.style.color = bilingualBoost1024X ? '#7dd3fc' : '#d4d4d8';
  }
}

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('btn-bilingual-1024x')) {
    const b = document.createElement('button');
    b.id = 'btn-bilingual-1024x';
    b.className = 'os-tab';
    b.innerText = '🌐 EN/RU ФОРСАЖ';
    b.onclick = toggleBilingualBoost1024X;
    grp.appendChild(b);
  }
}, 700);
