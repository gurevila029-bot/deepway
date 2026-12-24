(function(){
  // 1. Граф синергии (матрица переноса: базовый навык усиливает связанные сложные)
  const SYNERGY_MAP = {
    cld: ['arc', 'gam', 'met'],
    ded: ['sof', 'bay', 'par'],
    frt: ['sys', 'inv', 'occ'],
    fbi: ['lat', 'arc', 'met'],
    sni: ['arc', 'cld', 'gam']
  };

  // Сквозной мост с 21 тренажёром из neuro_apps/
  function syncNeuroAppsBridge() {
    let externalPoints = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && !k.startsWith('abyss_') && /score|level|win|xp|record|best/i.test(k)) {
        const val = parseFloat(localStorage.getItem(k));
        if (!isNaN(val) && val > 0) externalPoints += Math.min(50, val);
      }
    }
    if (externalPoints > 0) {
      localStorage.setItem('abyss_neuro_bridge_xp', String(Math.round(externalPoints)));
    }
    return Math.round(externalPoints);
  }

  // Применение синергии при победе в любом из 17 режимов
  function applySynergyBoost(baseId, gain) {
    const targets = SYNERGY_MAP[baseId];
    if (!targets) return;
    const st = JSON.parse(localStorage.getItem('abyss_17_real_v2') || '{"sk":{}}');
    const synGain = Number((gain * 0.25).toFixed(2));
    targets.forEach(tid => {
      const cur = typeof st.sk[tid] === 'number' ? st.sk[tid] : 2.0;
      st.sk[tid] = Number(Math.min(100, cur + synGain).toFixed(2));
    });
    localStorage.setItem('abyss_17_real_v2', JSON.stringify(st));
  }

  // 2. Детектор когнитивной усталости + Затухающие подсказки
  let sessionMoves = 0;
  let sessionErrors = 0;
  let roundInScene = 1;

  function applyFadingFormula() {
    const chat = document.getElementById('chat');
    if (!chat || !window.cur) return;
    const fBox = chat.querySelector('div');
    if (!fBox || !fBox.innerText.includes('ЭТАЛОННАЯ ФОРМУЛА')) return;
    const rawFormula = window.cur[5] || '';
    if (roundInScene === 2) {
      const masked = rawFormula.split(' ').map((w, idx) => (idx % 2 === 1 && w.length > 3) ? w[0] + '•••' : w).join(' ');
      fBox.innerHTML = `<b>📐 ЗАТУХАЮЩАЯ ФОРМУЛА (50% ПАМЯТИ):</b> ${masked}`;
    } else if (roundInScene >= 3) {
      fBox.innerHTML = `<b>🧠 АКТИВНОЕ ПРИПОМИНАНИЕ (0% ПОДСКАЗОК):</b> Восстанови структуру удара из памяти!`;
    }
  }

  // 3. Голосовой ввод (Speech-to-Text) + отлов устных слов-паразитов
  function attachVoiceInput() {
    const inp = document.getElementById('inp');
    if (!inp || document.getElementById('btn-mic-72')) return;
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const micBtn = document.createElement('button');
    micBtn.id = 'btn-mic-72';
    micBtn.className = 'btn';
    micBtn.style.cssText = 'background:#1e1b4b;border-color:#818cf8;padding:0 12px;font-size:15px;';
    micBtn.title = 'Ответить вслух с микрофона (с отловом слов-паразитов)';
    micBtn.innerText = '🎙️';
    inp.parentNode.insertBefore(micBtn, inp.nextSibling);

    if (!SpeechRec) {
      micBtn.onclick = () => alert('Голосовой ввод поддерживается во встроенном движке Edge/Chrome при подключённом микрофоне.');
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'ru-RU';
    rec.interimResults = false;
    let listening = false;

    micBtn.onclick = () => {
      if (listening) { rec.stop(); return; }
      listening = true;
      micBtn.style.background = '#991b1b';
      micBtn.innerText = '🔴';
      rec.start();
    };

    rec.onresult = e => {
      const spoken = e.results[0][0].transcript.trim();
      inp.value = spoken;
      inp.dispatchEvent(new Event('input'));
      const fillers = (spoken.match(/\b(ну|ээ+|мм+|типа|короче|как бы|значит|вот)\b/gi) || []);
      if (fillers.length) {
        const meter = document.getElementById('live-meter-59');
        if (meter) meter.innerHTML += `<span style="color:#f87171;margin-left:8px">🎙️ Паразиты в речи: ${fillers.join(', ')}</span>`;
      }
    };
    rec.onend = () => { listening = false; micBtn.style.background = '#1e1b4b'; micBtn.innerText = '🎙️'; };
    rec.onerror = () => { listening = false; micBtn.style.background = '#1e1b4b'; micBtn.innerText = '🎙️'; };
  }

  // Наблюдатель за ходами: синергия 17x17, затухание формулы и контроль усталости
  const nx72Obs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('div[id^="m"]').forEach(box => {
      if (!box.dataset.nx72Done && box.innerText.includes('ОЦЕНКА:')) {
        box.dataset.nx72Done = '1';
        sessionMoves++;
        const won = box.innerText.includes('ЗАЧТЕНО') || box.innerText.includes('ВЗЯТ') || box.innerText.includes('ПОБЕДА');
        if (won) {
          roundInScene++;
          applyFadingFormula();
          if (window.cur) applySynergyBoost(window.cur[0], 0.8);
        } else {
          sessionErrors++;
        }

        // Проверка когнитивной усталости после 12 ходов при падении точности
        if (sessionMoves >= 12 && (sessionErrors / sessionMoves) > 0.55 && !chat.dataset.fatigueWarned) {
          chat.dataset.fatigueWarned = '1';
          chat.innerHTML += `<div style="background:#1c1408;border-left:4px solid #f59e0b;padding:8px;color:#fde68a;font-size:12px;">🧠 <b>ДЕТЕКТОР КОГНИТИВНОЙ УСТАЛОСТИ:</b> Точность упала из-за нагрузки (${sessionMoves} ходов подряд). Рекомендуется сделать паузу 5 минут или переключиться на «🎓 Экзамен словаря» без риска для рейтинга Эло.</div>`;
        }
      }
    });
  });

  const origOpen = window.openM;
  if (typeof origOpen === 'function') {
    window.openM = function(m) {
      roundInScene = 1;
      origOpen(m);
    };
  }

  window.addEventListener('DOMContentLoaded', () => {
    syncNeuroAppsBridge();
    attachVoiceInput();
    const ch = document.getElementById('chat');
    if (ch) nx72Obs.observe(ch, { childList: true, subtree: true });
    setInterval(attachVoiceInput, 1000);
  });
})();
