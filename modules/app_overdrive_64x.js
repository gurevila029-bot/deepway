// === СИНГУЛЯРНОСТЬ ОМЕГА 64X: ЛИЧНЫЕ БОССЫ ИЗ ЖИЗНИ, СКАНЕР СОФИЗМОВ И АВТО-АРХИВ ===

// 1. КНОПКА «🔍 УЛОВКА» НА АРЕНЕ (РЕНТГЕН СОФИЗМА В РЕПЛИКЕ ВРАГА)
function injectFallacyScannerBtn64X() {
  const row = document.getElementById('input-row');
  if (!row || document.getElementById('btn-fallacy-64x')) return;

  const btn = document.createElement('button');
  btn.id = 'btn-fallacy-64x';
  btn.type = 'button';
  btn.innerText = '🔍 УЛОВКА';
  btn.title = 'Просканировать реплику субъекта на логическую уловку или софизм';
  btn.style.cssText = 'padding:0 12px;background:#141419;border:1px solid #3f3f46;border-radius:8px;color:#38bdf8;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;';
  btn.onclick = () => {
    const quote = (document.getElementById('boss-direct-speech')?.innerText || '').toLowerCase();
    let detected = 'Эмоциональное давление и попытка сбить фокус';
    let counterTip = 'Отдели проверяемые факты от эмоций и верни ответственность вопросом «Как?».';

    if (quote.includes('либо') || quote.includes('или ') || quote.includes('третьего')) {
      detected = 'Ложная дилемма (Чёрно-белое навязывание выбора)';
      counterTip = 'Выйди за пределы двух кнопок: «Какие ещё варианты возможны кроме этих двух?»';
    } else if (quote.includes('срочно') || quote.includes('сейчас') || quote.includes('осталось') || quote.includes('секунд')) {
      detected = 'Искусственный дефицит времени (Отключение логики паникой)';
      counterTip = 'Включи правило 999 IQ: любое решение, которое требуют принять в панике, получает паузу.';
    } else if (quote.includes('ты сам') || quote.includes('посмотри на себя') || quote.includes('тоном')) {
      detected = 'Ad Hominem / Тон-полисинг (Переход на личность вместо сути)';
      counterTip = 'Не защищайся и не оправдывайся — верни собеседника к предмету спора.';
    } else if (quote.includes('все ') || quote.includes('каждый') || quote.includes('нормальные люди')) {
      detected = 'Апелляция к большинству (Ложный консенсус)';
      counterTip = 'Массовость не делает ошибку истиной — опирайся только на сухие цифры.';
    } else if (quote.includes('виноват') || quote.includes('предал') || quote.includes('обидел') || quote.includes('жаль')) {
      detected = 'Инверсия вины / Моральный шантаж';
      counterTip = 'Поставь спокойный ярлык на эмоцию («Похоже, тебя это задело») без принятия чужой вины.';
    }

    const fb = document.getElementById('analysis-feedback');
    if (fb) {
      fb.innerHTML = `<div style="background:#0c1726;border-left:3px solid #38bdf8;padding:8px 12px;border-radius:5px;color:#bae6fd;font-size:12.5px;"><b>🔍 РЕНТГЕН СОФИЗМА:</b> Обнаружен приём <u>«${detected}»</u>.<br><b>Вектор защиты:</b> ${counterTip}</div>`;
    }
  };
  row.insertBefore(btn, document.getElementById('send-text-btn'));
}

// 2. КОНСТРУКТОР ЛИЧНЫХ БОССОВ ИЗ РЕАЛЬНОЙ ЖИЗНИ
function openCustomRealBossCreator64X() {
  let mod = document.getElementById('custom-boss-modal-64x');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'custom-boss-modal-64x';
    mod.style.cssText = 'position:fixed;inset:0;z-index:980;background:rgba(4,4,7,0.88);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:20px;';
    mod.innerHTML = `
      <div style="width:560px;max-width:95vw;background:#0e0e14;border:2px solid #f59e0b;border-radius:12px;padding:20px 24px;box-shadow:0 20px 60px #000;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:14px;">
          <span style="font-size:14.5px;font-weight:900;color:#fbbf24;">🎭 КОНСТРУКТОР ЛИЧНОГО БОССА ИЗ РЕАЛЬНОЙ ЖИЗНИ</span>
          <button onclick="document.getElementById('custom-boss-modal-64x').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:4px 10px;border-radius:5px;cursor:pointer;">✕</button>
        </div>
        <div style="font-size:12.5px;color:#d4d4d8;margin-bottom:12px;">Опиши реального человека или сложную ситуацию из своей жизни, чтобы отрепетировать спокойный, сильный ответ на Арене:</div>
        <input id="cb64-name" placeholder="Кто это? (например: Навязчивый знакомый / Сложный заказчик)" style="width:100%;background:#14141b;border:1px solid #3f3f46;border-radius:7px;color:#fff;padding:10px;font-size:13px;margin-bottom:10px;user-select:text;">
        <textarea id="cb64-quote" rows="3" placeholder="Что именно он тебе говорит или пишет? (вставь реальную фразу или давление)..." style="width:100%;background:#14141b;border:1px solid #3f3f46;border-radius:7px;color:#fff;padding:10px;font-size:13px;margin-bottom:12px;user-select:text;"></textarea>
        <button onclick="launchCustomRealBoss64X()" style="width:100%;padding:11px;background:#991b1b;border:1px solid #ef4444;border-radius:8px;color:#fff;font-weight:900;font-size:13px;cursor:pointer;">⚔️ ВЫВЕСТИ НА АРЕНУ И ОТРАБОТАТЬ ОТВЕТ</button>
      </div>
    `;
    document.body.appendChild(mod);
  }
  mod.style.display = 'flex';
}

function launchCustomRealBoss64X() {
  const bName = (document.getElementById('cb64-name')?.value || '').trim() || 'Реальный Собеседник';
  const bQuote = (document.getElementById('cb64-quote')?.value || '').trim() || '«Сделай это прямо сейчас, потом как-нибудь разберёмся!»';
  document.getElementById('custom-boss-modal-64x').style.display = 'none';

  if (typeof switchOsPage === 'function') switchOsPage('arena');
  if (!gameStarted) { gameStarted = true; isPaused = false; }

  st.bossHp = 100;
  timeLeft = 60;
  curSc = {
    type: "standard",
    optic: "emp",
    blockTitle: "ПОЛЕВОЙ МОСТ В РЕАЛЬНОСТЬ // ЛИЧНАЯ СИТУАЦИЯ",
    name: `ТРЕНИРОВКА: ${bName.toUpperCase()}`,
    boss: `${bName} [РЕАЛЬНАЯ ЖИЗНЬ]`,
    story: `Твоя личная ситуация из реальной жизни. Отработай спокойный ответ без оправданий и агрессии (можешь написать свой вариант ответа в строку снизу или выбрать тактическую карточку):`,
    quote: `«${bQuote}»`,
    best: [1, 2, 3],
    briefing: "В реальной ситуации главное — сохранить 3-секундную паузу, не оправдываться и вернуть выбор или рамку собеседнику.",
    example: "«Я слышу твою позицию. Как именно мы можем решить этот вопрос так, чтобы это было удобно обеим сторонам?»"
  };

  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerText = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = `<span style="color:#10b981;font-weight:bold;">🎭 ЛИЧНЫЙ БОСС НА АРЕНЕ! Напиши свой ответ в строку снизу для мгновенной проверки!</span>`;
  updateUI();
}

// 3. АВТО-ЗАПИСЬ ЛУЧШИХ ОТВЕТОВ СНАЙПЕРА В СТАРУЮ ЗАПИСНУЮ КНИЖКУ
if (typeof sendCustomReply === 'function') {
  const prevSend64X = sendCustomReply;
  sendCustomReply = async function() {
    const inp = document.getElementById('player-text');
    const raw = inp ? inp.value.trim() : '';
    await prevSend64X();
    if (raw && typeof sniperMode16X !== 'undefined' && sniperMode16X && typeof notebookPages !== 'undefined') {
      const lastP = notebookPages[notebookPages.length - 1];
      if (lastP && !lastP.leftNote.includes(raw)) {
        lastP.leftNote += `\n\n🎯 [Выстрел Снайпера]: «${raw}»`;
        if (typeof saveVintageNotebook === 'function') saveVintageNotebook();
      }
    }
  };
}

// 4. БЫСТРЫЙ СЕЙВ ПО ALT+S И КНОПКА СОЗДАНИЯ ЛИЧНОГО БОССА ВО ВКЛАДКЕ РЕЖИМОВ
document.addEventListener('keydown', (e) => {
  if (e.altKey && (e.key.toLowerCase() === 's' || e.key.toLowerCase() === 'ы')) {
    e.preventDefault();
    if (typeof saveSt === 'function') saveSt();
    const fb = document.getElementById('analysis-feedback');
    if (fb) fb.innerHTML = '<span style="color:#10b981;font-weight:bold;">💾 БЫСТРЫЙ СЕЙВ [ALT+S]: Весь прогресс, память Эббингауза и записная книжка сохранены!</span>';
  }
});

setTimeout(() => {
  injectFallacyScannerBtn64X();
  const lCol = document.getElementById('left-col');
  if (lCol && !document.getElementById('btn-create-real-boss')) {
    const b = document.createElement('button');
    b.id = 'btn-create-real-boss';
    b.className = 'mod-btn';
    b.style.cssText = 'border-color:#10b981;background:#091c15;color:#6ee7b7;font-weight:900;';
    b.innerText = '🎭 СОЗДАТЬ ЛИЧНОГО БОССА ИЗ ЖИЗНИ';
    b.onclick = openCustomRealBossCreator64X;
    lCol.insertBefore(b, lCol.firstChild);
  }
}, 650);
