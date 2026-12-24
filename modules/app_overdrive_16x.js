// === СИНГУЛЯРНОСТЬ ОМЕГА 16X: СНАЙПЕР РЕЧИ, ТОЧНОСТЬ МЫШЛЕНИЯ И СИНХРОНИЗАЦИЯ HUD ===
let sniperMode16X = false;
let accuracyHistory16X = JSON.parse(localStorage.getItem('accuracy_history_16x') || '[8, 8, 9]');

function getAvgAccuracy16X() {
  if (!accuracyHistory16X.length) return 80;
  const sum = accuracyHistory16X.reduce((a, b) => a + b, 0);
  return Math.round((sum / accuracyHistory16X.length) * 10);
}

function recordAccuracy16X(score10) {
  accuracyHistory16X.push(score10);
  if (accuracyHistory16X.length > 25) accuracyHistory16X.shift();
  localStorage.setItem('accuracy_history_16x', JSON.stringify(accuracyHistory16X));
  syncTopHud16X();
}

// Синхронизация всех цифр в правом верхнем углу в реальном времени
function syncTopHud16X() {
  const nl = document.getElementById('nav-lvl');
  const ns = document.getElementById('nav-siq');
  if (nl && typeof st !== 'undefined') nl.innerText = st.level;
  if (ns && typeof computeSingularityIQ === 'function') {
    ns.innerText = computeSingularityIQ().totalSIQ + ' S-IQ';
  }
  if (typeof updateMasterRankBadge === 'function') updateMasterRankBadge();

  const navRight = document.querySelector('#os-nav-tabs > div:last-child');
  if (navRight) {
    let accEl = document.getElementById('nav-acc-16x');
    if (!accEl) {
      accEl = document.createElement('span');
      accEl.id = 'nav-acc-16x';
      accEl.style.cssText = 'color:#10b981;font-weight:800;border-left:1px solid #27272a;padding-left:8px;';
      navRight.appendChild(accEl);
    }
    accEl.innerText = `ТОЧНОСТЬ: ${getAvgAccuracy16X()}%`;
  }
}

// Кнопка «🎯 СНАЙПЕР (≤10 СЛОВ)» рядом с полем ввода
function injectSniperModeBtn16X() {
  const row = document.getElementById('input-row');
  if (!row || document.getElementById('btn-sniper-16x')) return;

  const btn = document.createElement('button');
  btn.id = 'btn-sniper-16x';
  btn.type = 'button';
  btn.innerText = '🎯 СНАЙПЕР';
  btn.title = 'Режим Снайпера Речи: победа только точным ответом не длиннее 10 слов (+250 S-IQ)';
  btn.style.cssText = 'padding:0 12px;background:#141419;border:1px solid #3f3f46;border-radius:8px;color:#d4d4d8;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;';
  btn.onclick = () => {
    sniperMode16X = !sniperMode16X;
    btn.style.background = sniperMode16X ? '#7f1d1d' : '#141419';
    btn.style.borderColor = sniperMode16X ? '#ef4444' : '#3f3f46';
    btn.style.color = sniperMode16X ? '#fff' : '#d4d4d8';
    btn.innerText = sniperMode16X ? '🎯 СНАЙПЕР: ≤10 СЛОВ' : '🎯 СНАЙПЕР';
    const fb = document.getElementById('analysis-feedback');
    if (fb) {
      fb.innerHTML = sniperMode16X
        ? '<span style="color:#fbbf24;font-weight:bold;">🎯 РЕЖИМ СНАЙПЕРА РЕЧИ ВКЛЮЧЁН: отвечай плотно (не более 10 слов без воды) за +250 S-IQ!</span>'
        : '<span style="color:#a1a1aa;">Обычный режим длины ответа восстановлен.</span>';
    }
  };
  row.insertBefore(btn, document.getElementById('send-text-btn'));
}

// Проверка лимита слов в режиме Снайпера и запись строгой статистики
if (typeof sendCustomReply === 'function') {
  const prevSend16X = sendCustomReply;
  sendCustomReply = async function() {
    const inp = document.getElementById('player-text');
    const txt = inp ? inp.value.trim() : '';
    if (sniperMode16X && txt) {
      const wordsCount = txt.split(/\s+/).filter(Boolean).length;
      if (wordsCount > 10) {
        const fb = document.getElementById('analysis-feedback');
        if (fb) {
          fb.innerHTML = `<span style="color:#ef4444;font-weight:bold;">⚠️ СНАЙПЕР РЕЧИ: слишком длинно (${wordsCount} слов из 10)! Убери лишние слова и оставь только лезвие смысла.</span>`;
        }
        return;
      }
    }
    await prevSend16X();
  };
}

if (typeof triggerHit === 'function') {
  const prevHit16X = triggerHit;
  triggerHit = function(isGood, msg) {
    if (isGood) {
      recordAccuracy16X(9);
      if (sniperMode16X) {
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 250;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        msg += ' [🎯 СНАЙПЕР РЕЧИ ≤10 СЛОВ: +250 S-IQ!]';
      }
    } else {
      recordAccuracy16X(4);
    }
    prevHit16X(isGood, msg);
    syncTopHud16X();
  };
}

setTimeout(() => {
  injectSniperModeBtn16X();
  syncTopHud16X();
  setInterval(syncTopHud16X, 3000);
}, 600);
