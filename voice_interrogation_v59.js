(function(){
  let voiceEnabled = false, lastSpoken = '', audioCtx = null;

  function playPsychoPulse(sec = 4.0) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      for (let t = 0; t < sec; t += 0.5) {
        const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(68, now + t);
        osc.frequency.exponentialRampToValueAtTime(28, now + t + 0.16);
        g.gain.setValueAtTime(0.09, now + t);
        g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.18);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(now + t); osc.stop(now + t + 0.19);
      }
    } catch (e) {}
  }

  function speakText(txt) {
    if (!voiceEnabled || !('speechSynthesis' in window) || !txt || txt === lastSpoken) return;
    lastSpoken = txt;
    window.speechSynthesis.cancel();
    const clean = txt.replace(/[«»"*#]/g, '').trim();
    if (!clean) return;
    const chunks = clean.split(/(?<=[,.!?—])\s+|\s+(?=[а-яё]{5,})/i).filter(Boolean);
    const ruVoice = window.speechSynthesis.getVoices().find(v => v.lang && v.lang.includes('ru'));
    playPsychoPulse(Math.min(8, Math.max(2.5, clean.length * 0.09)));
    chunks.forEach((part, idx) => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = 'ru-RU';
      if (ruVoice) u.voice = ruVoice;
      const manic = (idx % 2 === 0);
      u.rate = manic ? (1.28 + Math.random() * 0.22) : (0.74 + Math.random() * 0.15);
      u.pitch = manic ? (1.35 + Math.random() * 0.35) : (0.42 + Math.random() * 0.25);
      window.speechSynthesis.speak(u);
    });
  }

  window.toggleVoice59 = function() {
    voiceEnabled = !voiceEnabled;
    if (!voiceEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    const btn = document.getElementById('btn-voice-59');
    if (btn) {
      btn.innerText = voiceEnabled ? '🤪 ГОЛОС ПСИХОПАТА: ВКЛ' : '🔇 ГОЛОС: ВЫКЛ';
      btn.style.background = voiceEnabled ? '#7f1d1d' : '#18181b';
    }
  };

  function attachLiveMeter() {
    const inp = document.getElementById('inp');
    if (!inp || document.getElementById('live-meter-59')) return;
    const meter = document.createElement('div');
    meter.id = 'live-meter-59';
    meter.style.cssText = 'margin-top:6px;padding:5px 10px;background:#090b10;border:1px solid #27272a;font-size:11.5px;display:flex;justify-content:space-between;color:#9ca3af;';
    meter.innerHTML = '<span>📡 СКАНЕР ВВОДА: ожидание текста...</span><span>Слов: 0</span>';
    inp.parentNode.parentNode.insertBefore(meter, inp.parentNode);
    inp.addEventListener('input', () => {
      const val = inp.value.trim(), words = val ? val.split(/\s+/).filter(Boolean).length : 0;
      if (!val) { meter.innerHTML = '<span>📡 СКАНЕР ВВОДА: ожидание текста...</span><span>Слов: 0</span>'; meter.style.borderColor = '#27272a'; return; }
      const low = val.toLowerCase();
      let st = '🟢 УВЕРЕННАЯ ПОДАЧА', col = '#22c55e';
      if (/(пожалуйста|извини|прости|ну давай|не знаю|может быть)/.test(low)) { st = '🔴 СЛАБАЯ ПОЗИЦИЯ (убери просьбы)'; col = '#ef4444'; }
      else if (words > 24) { st = '🟡 СЛИШКОМ ДЛИННО (сожми до 12–18 слов)'; col = '#f59e0b'; }
      else if (val.includes('?')) { st = '💎 ПЕРЕХВАТ КОНТРОЛЯ (вопрос в конце)'; col = '#38bdf8'; }
      meter.style.borderColor = col;
      meter.innerHTML = `<span style="color:${col};font-weight:700;">${st}</span><span>Слов: <b>${words}</b></span>`;
    });
  }

  window.startCrossInterrogation = async function() {
    const modeObj = ['ded', '⚖️ ПЕРЕКРЁСТНЫЙ ДОПРОС', 'Проверка последовательности под давлением', 'Генерация легенды и первого вопроса...', 'Удержать единую логику без противоречий.', 'ФОРМУЛА: [Чёткий факт] + [Железная последовательность]'];
    if (window.openM) window.openM(modeObj);
    const as = document.getElementById('as');
    if (as) as.innerText = '⏳ Qwen2.5-3B готовит каверзный вопрос...';
    if (window.ai) {
      const r = await window.ai('qwen2.5:3b', 'Придумай напряжённую ситуацию проверки (крупная сумма, алиби или закрытое собеседование). Строго 2 строки:\nСИТУАЦИЯ: (вводная + резкий вопрос)\nЦЕЛЬ: (что доказать)', 'Допрос', 140);
      if (r && as) {
        const ls = r.split('\n').filter(Boolean);
        const sTxt = (ls[0] || r).replace(/^СИТУАЦИЯ:\s*/i, '');
        as.innerText = sTxt; speakText(sTxt);
        const ag = document.getElementById('ag');
        if (ag) ag.innerHTML = '🎯 ' + (ls[1] || 'ЦЕЛЬ: Выдержать проверку без противоречий.');
      }
    }
  };

  const vObs = new MutationObserver(() => {
    const chat = document.getElementById('chat'); if (!chat) return;
    const msgs = chat.querySelectorAll('div[id^="m"]'); const last = msgs[msgs.length - 1];
    if (last && !last.dataset.voiced59 && last.innerText.includes('ОЦЕНКА:')) {
      last.dataset.voiced59 = '1';
      const quote = (last.innerText.split('\n')[0] || '').replace(/^ОЦЕНКА:\s*\d+(?:[.,]\d+)?\/10\s*[—-]\s*/i, '');
      speakText(quote);
    }
  });

  setInterval(() => {
    attachLiveMeter();
    const blitzBtn = document.getElementById('btn-blitz-999');
    if (blitzBtn && !document.getElementById('btn-voice-59')) {
      const vb = document.createElement('button'); vb.id = 'btn-voice-59'; vb.className = 'btn';
      vb.style.cssText = 'background:#18181b;border-color:#ef4444;color:#fca5a5;padding:4px 9px;font-size:10.5px;margin-left:6px;';
      vb.innerText = '🔇 ГОЛОС: ВЫКЛ'; vb.onclick = () => window.toggleVoice59();
      blitzBtn.parentNode.appendChild(vb);
    }
    const hub = document.getElementById('cmd-hub-54');
    if (hub && !document.getElementById('btn-interrog-59')) {
      const leftGrp = hub.querySelector('div');
      if (leftGrp) {
        const ib = document.createElement('button'); ib.id = 'btn-interrog-59'; ib.className = 'btn';
        ib.style.cssText = 'background:#1e1b4b;border-color:#818cf8;color:#e0e7ff;';
        ib.innerText = '⚖️ ДОПРОС'; ib.onclick = () => window.startCrossInterrogation();
        leftGrp.appendChild(ib);
      }
    }
  }, 450);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) vObs.observe(ch, { childList: true, subtree: true });
  });
})();
