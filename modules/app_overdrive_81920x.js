// === СИНГУЛЯРНОСТЬ ОМЕГА 81920X: РЕДАКТОР СЛОГА «БЕЗ ВОДЫ», ЦЕПЬ 3 ХОДОВ, ОЗВУЧКА США И НЕЙРО-КОМПАС ===

// 1. КНОПКА «✂️ БЕЗ ВОДЫ» (МГНОВЕННЫЙ АУДИТ И СЖАТИЕ ТВОЕГО ЧЕРНОВИКА ПЕРЕД ОТПРАВКОЙ)
function injectSlagCleanerBtn81920X() {
  const row = document.getElementById('input-row');
  if (!row || document.getElementById('btn-clean-text-81920x')) return;

  const btn = document.createElement('button');
  btn.id = 'btn-clean-text-81920x';
  btn.type = 'button';
  btn.innerText = '✂️ БЕЗ ВОДЫ';
  btn.title = 'Проверить свой черновик на канцеляризмы, оправдания и лишние слова перед отправкой';
  btn.style.cssText = 'padding:0 12px;background:#141419;border:1px solid #3f3f46;border-radius:8px;color:#34d399;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;';
  btn.onclick = () => {
    const inp = document.getElementById('player-text');
    const txt = (inp ? inp.value : '').trim();
    const fb = document.getElementById('analysis-feedback');
    if (!txt) {
      if (fb) fb.innerHTML = '<span style="color:#fbbf24;">✍️ Сначала впиши свой черновик ответа в строку слева, а затем нажми «✂️ БЕЗ ВОДЫ» для разбора!</span>';
      return;
    }

    const low = txt.toLowerCase();
    let issues = [];
    if (low.includes('потому что') || low.includes('извини') || low.includes('я не хотел')) issues.push('Убери оправдания («потому что / извини») — они снижают твой статус');
    if (low.includes('осуществл') || low.includes('является') || low.includes('производ') || low.includes('обеспечив')) issues.push('Замени канцеляризм на прямой живой глагол действия');
    if (low.includes('постараюсь') || low.includes('попробую') || low.includes('надеюсь')) issues.push('Замени неуверенное «постараюсь / надеюсь» на твёрдый факт');
    if (!low.includes('?')) issues.push('Добавь в конец открытый вопрос «Как?» или выбор из двух «Да» (или А, или Б)');

    const words = txt.split(/\s+/).filter(Boolean).length;
    if (fb) {
      fb.innerHTML = `
        <div style="background:#081c15;border-left:3px solid #10b981;padding:8px 12px;border-radius:5px;color:#d1fae5;font-size:12.5px;line-height:1.45;">
          <b>✂️ АУДИТ СЛОГА (СЛОВ: ${words}):</b><br>
          ${issues.length ? issues.map(x => '• ' + x).join('<br>') : '✔ Чистый, плотный деловой слог без воды и оправданий (10/10)! Можно отправлять!'}
        </div>
      `;
    }
  };
  row.insertBefore(btn, document.getElementById('send-text-btn'));
}

// 2. ОЗВУЧКА АМЕРИКАНСКОГО АНГЛИЙСКОГО (TTS НОСИТЕЛЯ США БЕЗ ИНТЕРНЕТА)
window.speakEnglishUSA81920X = function(phrase) {
  try {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(phrase);
    utter.lang = 'en-US';
    utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const usVoice = voices.find(v => v.lang === 'en-US' && (v.name.includes('Aria') || v.name.includes('Guy') || v.name.includes('Jenny') || v.name.includes('David')));
    if (usVoice) utter.voice = usVoice;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
};

// Добавляем кнопку озвучки к блоку США-контекста, если он появился на Арене
if (typeof prepareScenarioRender === 'function') {
  const prevPrep81920X = prepareScenarioRender;
  prepareScenarioRender = function() {
    prevPrep81920X();
    setTimeout(() => {
      const speechEl = document.getElementById('boss-direct-speech');
      if (speechEl && speechEl.innerHTML.includes('США-КОНТЕКСТ:')) {
        const italicEl = speechEl.querySelector('i');
        if (italicEl && !speechEl.querySelector('.btn-tts-us')) {
          const cleanEn = italicEl.innerText.replace(/^"|"$/g, '');
          const b = document.createElement('button');
          b.className = 'btn-tts-us';
          b.type = 'button';
          b.innerText = '🔊 СЛУШАТЬ США';
          b.style.cssText = 'margin-left:8px;padding:2px 8px;background:#0c4a6e;border:1px solid #38bdf8;border-radius:4px;color:#e0f2fe;font-size:10.5px;font-weight:bold;cursor:pointer;';
          b.onclick = () => window.speakEnglishUSA81920X(cleanEn);
          italicEl.parentNode.appendChild(b);
        }
      }
    }, 60);
  };
}

// 3. РЕЖИМ «⛓️ ЦЕПЬ 3 ХОДОВ» (МНОГОХОДОВЫЕ ПЕРЕГОВОРЫ БЕЗ ПРАВА НА ОПРАВДАНИЕ)
let chainStage81920X = 0;

function launchThreeMoveChain81920X() {
  if (typeof switchOsPage === 'function') switchOsPage('arena');
  if (!gameStarted) { gameStarted = true; isPaused = false; }

  chainStage81920X = 1;
  st.bossHp = 100;
  timeLeft = 55;

  curSc = {
    type: "chain_3moves_81920x",
    optic: "emp",
    blockTitle: "⛓️ ЖИВАЯ ЦЕПЬ 3 ХОДОВ // ЭТАП 1/3: ЯРЛЫК НА ЭМОЦИЮ",
    name: "МНОГОХОДОВЫЕ ПЕРЕГОВОРЫ 10X",
    boss: "ЖЕЛЕЗНЫЙ ЗАКАЗЧИК [ЦЕПЬ 3 ХОДОВ]",
    story: "ЭТАП 1 ИЗ 3 (СНЯТИЕ НАПРЯЖЕНИЯ): Клиент раздражённо бросает: «Мы уже обжигались с подрядчиками, все только обещают золотые горы!». Поставь спокойный ярлык на его страх (карточка Щит «Туман» или своя фраза со словом «Похоже...»):",
    quote: "«Зачем мне снова рисковать временем и деньгами с очередным новичком?!»",
    best: [2, 3],
    briefing: "Этап 1 пройден: ярлык на эмоцию снял защиту собеседника.",
    example: "«Похоже, у вас был неудачный опыт и вы опасаетесь снова потерять время впустую.»"
  };

  document.getElementById('arena-sector').innerText = curSc.blockTitle;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerText = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = '<span style="color:#fbbf24;font-weight:bold;">⛓️ ЦЕПЬ 3 ХОДОВ АКТИВНА (ЭТАП 1/3): Сделай первый точный ход!</span>';
  updateUI();
}

if (typeof triggerHit === 'function') {
  const prevHitChain81920X = triggerHit;
  triggerHit = function(isGood, msg) {
    if (curSc && curSc.type === "chain_3moves_81920x") {
      if (!isGood) {
        chainStage81920X = 0;
        prevHitChain81920X(false, "⛓️ ЦЕПЬ ПРЕРВАНА! На многоходовых переговорах любая уступка или оправдание сбрасывает серию.");
        return;
      }

      if (chainStage81920X === 1) {
        chainStage81920X = 2;
        st.bossHp = 65;
        timeLeft = 50;
        curSc.blockTitle = "⛓️ ЖИВАЯ ЦЕПЬ 3 ХОДОВ // ЭТАП 2/3: ВОПРОС «КАК?»";
        curSc.story = "ЭТАП 2 ИЗ 3 (ВОЗВРАТ ОТВЕТСТВЕННОСТИ): Клиент смягчился, но ставит жёсткое условие: «Сделайте всю работу бесплатно за 2 дня, а если понравится — заплачу». Задай калиброванный вопрос «Как?» или примени Инверсный саботаж:";
        curSc.quote = "«Сначала покажите готовый результат бесплатно, а там посмотрим!»";
        curSc.best = [1, 2];
        document.getElementById('arena-sector').innerText = curSc.blockTitle;
        document.getElementById('situation-story').innerText = curSc.story;
        document.getElementById('boss-direct-speech').innerText = curSc.quote;
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#38bdf8;font-weight:bold;">✔ ЭТАП 1/3 ПРОЙДЕН! Переходим к Этапу 2/3 (Вопрос «Как?»)!</span>';
        updateUI();
        return;
      } else if (chainStage81920X === 2) {
        chainStage81920X = 3;
        st.bossHp = 30;
        timeLeft = 45;
        curSc.blockTitle = "⛓️ ЖИВАЯ ЦЕПЬ 3 ХОДОВ // ЭТАП 3/3: ВЫБОР ИЗ ДВУХ «ДА»";
        curSc.story = "ЭТАП 3 ИЗ 3 (ЗАКРЫТИЕ СДЕЛКИ): Клиент согласился на тестовый этап: «Хорошо, логично. И что делаем дальше?». Закрой диалог выбором из двух «Да» (или А, или Б):";
        curSc.quote = "«Ладно, как именно мы можем безопасно протестировать это?»";
        curSc.best = [0, 2, 3];
        document.getElementById('arena-sector').innerText = curSc.blockTitle;
        document.getElementById('situation-story').innerText = curSc.story;
        document.getElementById('boss-direct-speech').innerText = curSc.quote;
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#10b981;font-weight:bold;">✔ ЭТАП 2/3 ПРОЙДЕН! Финальный удар — Этап 3/3 (Выбор из двух «Да»)!</span>';
        updateUI();
        return;
      } else if (chainStage81920X === 3) {
        chainStage81920X = 0;
        st.bossHp = 0;
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 600;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        if (typeof notebookPages !== 'undefined' && typeof saveVintageNotebook === 'function') {
          const lastP = notebookPages[notebookPages.length - 1];
          if (lastP) {
            lastP.leftNote += `\n\n⛓️ [Победа в Цепи 3 ходов]: Ярлык → Вопрос «Как?» → Выбор из двух «Да» (+600 S-IQ).`;
            saveVintageNotebook();
          }
        }
        saveSt(); updateUI();
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#10b981;font-weight:900;">🏆 ЦЕПЬ 3 ХОДОВ ЗАВЕРШЕНА БЕЗУПРЕЧНО! +600 S-IQ • Запись добавлена в Старую Записную Книжку!</span>';
        setTimeout(() => loadNextScene(), 2600);
        return;
      }
    }
    prevHitChain81920X(isGood, msg);
  };
}

setTimeout(() => {
  injectSlagCleanerBtn81920X();
  const lCol = document.getElementById('left-col');
  if (lCol && !document.getElementById('btn-chain-81920x')) {
    const b = document.createElement('button');
    b.id = 'btn-chain-81920x';
    b.className = 'mod-btn';
    b.style.cssText = 'border-color:#f59e0b;background:#21170a;color:#fde68a;font-weight:900;';
    b.innerText = '⛓️ ЗАПУСТИТЬ ЦЕПЬ 3 ХОДОВ (+600 S-IQ)';
    b.onclick = launchThreeMoveChain81920X;
    lCol.insertBefore(b, lCol.firstChild);
  }
}, 850);
