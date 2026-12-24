let isPaused = false, isMuted = true, sessionSeconds = 0, selectedOptic = null;
function togglePause() { isPaused = !isPaused; document.getElementById('pause-btn').innerText = isPaused ? "СТАРТ" : "ПАУЗА"; }
function toggleMute() {
  isMuted = !isMuted;
  const btn = document.getElementById('mute-btn');
  btn.innerText = isMuted ? "ЗВУК: ВЫКЛ" : "ЗВУК: ВКЛ";
  btn.classList.toggle('off', isMuted);
}
function selectOptic(opt, btn) {
  selectedOptic = opt;
  document.querySelectorAll('.optic-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

let st = JSON.parse(localStorage.getItem('psych_architect_v4') || 'null') || {
  startDate: new Date().toISOString().slice(0, 10),
  level: 1, door: 1, hp: 100, mania: 52, bossHp: 100, threat: 1, streak: 0,
  lat: 72, calc: 82, lie: 78, scam: 80, riskVec: 50, dirVec: 50,
  cores: [75, 68, 82, 60, 74, 65, 80, 70, 85],
  inv: [
    { name: "💉 Шприц блокатора", type: "med" },
    { name: "📜 Письмо узника", type: "doc" },
    { name: "🗝️ Отмычка шлюза", type: "key" }
  ],
  customScenarios: [],
  memories: [],
  blindSpots: [],
  code: "4815"
};
function saveSt() { localStorage.setItem('psych_architect_v4', JSON.stringify(st)); }

let allScenarios = [...window.BASE_SCENARIOS, ...(st.customScenarios || [])];
let curSc = allScenarios[0], timeLeft = 35, flashCountdown = 0, targetReverseWord = "", bossShifted = false, ecgX = 0;

function getChronicleDay() {
  const start = new Date(st.startDate);
  const now = new Date();
  const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(3652, diff));
}

function getRankTitle() {
  if (st.level >= 600) return "ЗВАНИЕ: АБСОЛЮТНЫЙ АРХИТЕКТОР";
  if (st.level >= 400) return "ЗВАНИЕ: ГРОССМЕЙСТЕР ТРИАДЫ";
  if (st.level >= 200) return "ЗВАНИЕ: МАСТЕР ЩИТА «ТУМАН»";
  if (st.level >= 50)  return "ЗВАНИЕ: ОПЕРАТИВНИК-ПРОФАЙЛЕР";
  return "ЗВАНИЕ: КАЛИБРОВЩИК ТЕНИ";
}

function saveCustomScenario() {
  const boss = document.getElementById('b-boss').value.trim();
  const story = document.getElementById('b-story').value.trim();
  const quote = document.getElementById('b-quote').value.trim();
  if (!boss || !story || !quote) { alert("Заполни все 3 поля!"); return; }
  const newSc = {
    type: "standard", optic: "lat", cat: "ПОЛЬЗОВАТЕЛЬСКИЙ СЦЕНАРИЙ",
    boss: boss.toUpperCase(), story: story, quote: `«${quote}»`,
    best: [0, 2, 3], stance: `Личный кейс: ${boss}`
  };
  st.customScenarios.push(newSc);
  allScenarios.push(newSc);
  saveSt();
  document.getElementById('b-boss').value = '';
  document.getElementById('b-story').value = '';
  document.getElementById('b-quote').value = '';
  document.getElementById('builder-modal').style.display = 'none';
  curSc = newSc;
  renderCurrentScenario();
}

function renderRadarAndECG() {
  const t = performance.now() * 0.005;
  const ecg = document.getElementById('ecg-canvas').getContext('2d');
  ecg.fillStyle = 'rgba(5, 5, 7, 0.22)'; ecg.fillRect(0, 0, 125, 40);
  ecg.strokeStyle = '#ef4444'; ecg.lineWidth = 1.6;
  ecg.beginPath(); ecg.moveTo(ecgX, 20); ecgX = (ecgX + 2) % 125;
  ecg.lineTo(ecgX, 20 + (Math.sin(t * 3.2) > 0.85 ? Math.sin(t * 28) * 15 : Math.sin(t * 4) * 2.5)); ecg.stroke();

  const rc = document.getElementById('radar-canvas').getContext('2d');
  const w = 285, h = 160, cx = w/2, cy = h/2, R = 60;
  rc.clearRect(0, 0, w, h);
  rc.strokeStyle = 'rgba(239, 68, 68, 0.25)';
  [0.35, 0.7, 1.0].forEach(k => {
    rc.beginPath();
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(a) * R * k, y = cy + Math.sin(a) * R * k;
      if (i === 0) rc.moveTo(x, y); else rc.lineTo(x, y);
    }
    rc.closePath(); rc.stroke();
  });
  rc.beginPath();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 - Math.PI / 2;
    const r = (st.cores[i] / 100) * R;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    if (i === 0) rc.moveTo(x, y); else rc.lineTo(x, y);
  }
  rc.closePath(); rc.fillStyle = 'rgba(239, 68, 68, 0.35)'; rc.fill();
  rc.strokeStyle = '#ef4444'; rc.lineWidth = 2; rc.stroke();
}
function loop() { requestAnimationFrame(loop); renderRadarAndECG(); }

function updateUI() {
  document.getElementById('lvl-num').innerText = String(st.level).padStart(3, '0');
  document.getElementById('door-num').innerText = String(st.door).padStart(4, '0');
  document.getElementById('day-num').innerText = getChronicleDay();
  document.getElementById('rank-badge').innerText = getRankTitle();
  document.getElementById('streak-val').innerText = st.streak;
  document.getElementById('v-mania').innerText = st.mania + '%';
  document.getElementById('b-mania').style.width = st.mania + '%';
  document.getElementById('v-hp').innerText = st.hp + '%';
  document.getElementById('b-hp').style.width = st.hp + '%';
  document.getElementById('boss-hp-val').innerText = st.bossHp + '%';
  document.getElementById('m-lat').innerText = st.lat + '%';
  document.getElementById('m-calc').innerText = st.calc + '%';
  document.getElementById('m-lie').innerText = st.lie + '%';
  document.getElementById('m-scam').innerText = st.scam + '%';
  document.getElementById('vec-risk').innerText = st.riskVec + '%';
  document.getElementById('vec-dir').innerText = st.dirVec + '%';

  const stages = ["1/3 — В ТЕНИ КОРИДОРА", "2/3 — У РЕШЁТКИ ШЛЮЗА", "3/3 — ВПЛОТНУЮ К СТЕКЛУ [ОПАСНО!]"];
  document.getElementById('threat-stage').innerText = stages[Math.min(2, st.threat - 1)];
  document.getElementById('inv-mini').innerHTML = st.inv.map((it, idx) => `<span class="loot-pill" onclick="useLoot(${idx})">${it.name}</span>`).join('');
  if (st.memories.length > 0) document.getElementById('memory-list').innerHTML = st.memories.slice(-4).reverse().map(m => `• ${m}`).join('<br>');
}

function showBlindSpots() {
  const list = st.blindSpots.length > 0 ? st.blindSpots.slice(-8).join("\n• ") : "Слепых зон пока не зафиксировано.";
  alert(`ЖУРНАЛ СЛЕПЫХ ЗОН И УЯЗВИМОСТЕЙ:\n\n• ${list}`);
}

function useFlashImpulse() {
  if (st.inv.length === 0) { document.getElementById('analysis-feedback').innerText = "Нет предметов в инвентаре для разряда импульса!"; return; }
  st.inv.pop();
  st.threat = 1;
  document.getElementById('analysis-feedback').innerHTML = '<span style="color:#38bdf8;">⚡ ВСПЫШКА ИМПУЛЬСА: Субъект отброшен назад в тень!</span>';
  saveSt(); updateUI();
}

function loadNextScene(forcedType = null) {
  st.bossHp = 100; st.threat = 1; bossShifted = false; selectedOptic = null;
  document.querySelectorAll('.optic-btn').forEach(b => b.classList.remove('selected'));
  st.code = String(Math.floor(1000 + Math.random() * 8999));
  timeLeft = st.level >= 600 ? 12 : 35; flashCountdown = 0;

  if (forcedType) {
    const pool = allScenarios.filter(s => s.type === forcedType);
    curSc = pool[Math.floor(Math.random() * pool.length)] || allScenarios[0];
  } else {
    curSc = allScenarios[Math.floor(Math.random() * allScenarios.length)];
  }
  renderCurrentScenario();
}

function renderCurrentScenario() {
  document.getElementById('arena-sector').innerText = `УР.${st.level} // ${curSc.cat}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;

  const speechBox = document.getElementById('boss-direct-speech');
  if (curSc.type === "dual_mask") {
    speechBox.innerHTML = `<div class="dual-mask-box"><div class="mask-card">${curSc.maskA}</div><div class="mask-card purple">${curSc.maskB}</div></div>`;
  } else if (curSc.type === "messenger") {
    speechBox.innerHTML = `<span style="color:#38bdf8;">[МЕССЕНДЖЕР: собеседник печатает...]</span>`;
    setTimeout(() => {
      if (curSc.type === "messenger") speechBox.innerHTML = `<span style="color:#9ca3af;font-size:11px;">[18:04 • Прочитано]</span><br>${curSc.quote}`;
    }, 1800);
  } else if (curSc.type === "lie_click") {
    const words = curSc.quote.split(' ');
    speechBox.innerHTML = '«' + words.map(w => `<span class="clue-word" onclick="checkClueWord('${w.replace(/[.,!?«»]/g, '')}')">${w}</span>`).join(' ') + '» <span style="font-size:11px;color:#c084fc;">[Кликни по слову-лжи!]</span>';
  } else if (curSc.type === "flash") {
    speechBox.innerHTML = `СЕКРЕТНЫЙ КОД ШЛЮЗА: <span style="color:#fbbf24;font-size:20px;letter-spacing:4px;">${st.code}</span> (Исчезнет через 4 сек!)`;
    flashCountdown = 4;
  } else if (curSc.type === "reverse") {
    targetReverseWord = curSc.wordsPool[Math.floor(Math.random() * curSc.wordsPool.length)];
    speechBox.innerHTML = `СЛОВО ДЛЯ РЕВЕРСА: <span style="color:#38bdf8;font-size:18px;letter-spacing:3px;">${targetReverseWord}</span>`;
  } else {
    speechBox.innerText = curSc.quote;
  }
  document.getElementById('analysis-feedback').innerText = 'Выбери оптику ума сверху для ×2 урона, затем карту или впиши ответ...';
  updateUI();
}

function checkClueWord(word) {
  if (curSc.type !== "lie_click") return;
  if (word.toLowerCase().includes(curSc.lieWord.toLowerCase())) {
    st.lie = Math.min(100, st.lie + 3); st.bossHp = 0;
    triggerHit(true, `10/10 ДЕТЕКТОР ЛЖИ! Слово «${word}» выдало обман!`);
  } else {
    triggerHit(false, `МИМО! Слово «${word}» не является уликой (-16% HP)!`);
  }
}

function triggerHit(isGood, msg) {
  const fb = document.getElementById('analysis-feedback');
  if (isGood) {
    st.streak++;
    const mult = (selectedOptic && selectedOptic === curSc.optic) ? 2 : 1;
    st.bossHp = Math.max(0, st.bossHp - 50 * mult);
    st.mania = Math.max(10, st.mania - 7);
    fb.innerHTML = `<span style="color:#10b981;font-weight:bold;">${msg}${mult > 1 ? ' [ОПТИКА ×2!]' : ''}</span>`;
    if (st.bossHp === 50 && curSc.shiftQuote && !bossShifted) {
      bossShifted = true;
      document.getElementById('boss-direct-speech').innerText = curSc.shiftQuote;
    }
    if (st.bossHp <= 0) {
      if (st.streak > 0 && st.streak % 5 === 0) {
        st.inv.push({ name: "🏆 Трофей серии (+5 дверей)", type: "quantum" });
      }
      st.level = Math.min(666, st.level + 1); st.door = Math.min(1000, st.door + 1);
      st.memories.push(`Ур.${st.level}: ${curSc.stance}`);
      document.getElementById('door-code-hint').innerText = `КОД ВЗЛОМАН: ${st.code}`;
      saveSt(); setTimeout(() => loadNextScene(), 1400);
    }
  } else {
    st.streak = 0;
    st.threat = Math.min(3, st.threat + 1);
    st.hp = Math.max(0, st.hp - (st.threat === 3 ? 25 : 15));
    st.mania = Math.min(100, st.mania + 14);
    st.blindSpots.push(`Ур.${st.level} (${curSc.boss}): Уязвимость в теме «${curSc.cat}»`);
    fb.innerHTML = `<span style="color:#ef4444;font-weight:bold;">${msg} [СУБЪЕКТ ПРИБЛИЗИЛСЯ!]</span>`;
    if (st.hp <= 0) { alert("КРИТИЧЕСКИЙ СРЫВ // ОТКАТ НА 3 УРОВНЯ"); st.hp = 100; st.level = Math.max(1, st.level - 3); }
  }
  saveSt(); updateUI();
}

function useCard(idx) {
  const valid = (bossShifted && curSc.shiftBest) ? curSc.shiftBest : curSc.best;
  triggerHit(valid.includes(idx), valid.includes(idx) ? "10/10! Броня манипулятора пробита!" : "ОШИБКА! Ты попал в психологическую ловушку!");
}

async function sendCustomReply() {
  const inp = document.getElementById('player-text');
  const txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';

  if (txt.toUpperCase() === "АРХИТЕКТОР") {
    st.inv.push({ name: "👑 Ключ Архитектора (+50 ур.)", type: "arch" });
    document.getElementById('analysis-feedback').innerHTML = '<span style="color:#fbbf24;">[СЕКРЕТНЫЙ ДОСТУП]: Ключ Архитектора добавлен в инвентарь!</span>';
    saveSt(); updateUI(); return;
  }
  if (curSc.type === "math_scam" && txt === curSc.mathAns) {
    st.scam = Math.min(100, st.scam + 5); st.bossHp = 0;
    triggerHit(true, "10/10 РЕНТГЕН ЦИФР! 50% + 50% от остатка = 75%, афера вскрыта!");
    return;
  }
  if (curSc.type === "reverse" && targetReverseWord) {
    const rev = targetReverseWord.split('').reverse().join('');
    if (txt.toUpperCase() === rev) { st.bossHp = 0; triggerHit(true, `10/10 РЕВЕРС! Слово «${rev}» верно!`); }
    else triggerHit(false, `ОШИБКА РЕВЕРСА! Нужно: ${rev}`);
    return;
  }
  if (/^\d{4}$/.test(txt)) {
    if (txt === st.code) { st.bossHp = 0; triggerHit(true, `10/10 ПАМЯТЬ! Код ${st.code} принят!`); }
    else triggerHit(false, 'НЕВЕРНЫЙ КОД ШЛЮЗА!');
    return;
  }

  try {
    const prompt = `Судья дуэлей. Противник: ${curSc.boss}. Ситуация: "${curSc.story}". Ответ игрока: "${txt}". Оцени от 0 до 10. Верни СТРОГО JSON: {"score":8,"reply":"ответ","tip":"разбор"}`;
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 3500);
    const resp = await fetch('http://localhost:1234/v1/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
      body: JSON.stringify({ messages: [{ role: 'user', content: prompt }], temperature: 0.75, max_tokens: 220 })
    });
    if (resp.ok) {
      const data = await resp.json();
      const m = data.choices[0].message.content.match(/\{[\s\S]*\}/);
      if (m) {
        const res = JSON.parse(m[0]);
        document.getElementById('boss-direct-speech').innerText = '«' + (res.reply || '...') + '»';
        triggerHit((Number(res.score) || 5) >= 7, `[LM STUDIO: ${res.score}/10] ${res.tip || ''}`);
        return;
      }
    }
  } catch (e) {}

  const low = txt.toLowerCase();
  const good = low.includes('?') || low.includes('как') || low.includes('возможно') || low.includes('согласен') || low.includes('нет') || low.includes('пауз') || low.includes('факт') || low.includes('понимаю');
  triggerHit(good, good ? `СИЛЬНЫЙ ХОД («${txt}»): Защита пробита!` : `СЛАБЫЙ ОТВЕТ («${txt}»): Не хватает вопроса «Как?» или приёма «Туман»!`);
}
document.getElementById('player-text').addEventListener('keydown', e => { if (e.key === 'Enter') sendCustomReply(); });

function useLoot(idx) {
  const it = st.inv[idx]; if (!it) return;
  if (it.type === 'med') { st.hp = Math.min(100, st.hp + 25); st.mania = Math.max(10, st.mania - 15); }
  else if (it.type === 'doc') alert(`ЗАПИСКА УЗНИКА:\n«Код текущей гермодвери: ${st.code}.»`);
  else if (it.type === 'key') { st.level++; st.door++; st.inv.splice(idx, 1); saveSt(); loadNextScene(); return; }
  else if (it.type === 'quantum') { st.level += 5; st.door += 5; st.inv.splice(idx, 1); saveSt(); loadNextScene(); return; }
  else if (it.type === 'arch') { st.level = Math.min(666, st.level + 50); st.door = Math.min(1000, st.door + 50); st.inv.splice(idx, 1); saveSt(); loadNextScene(); return; }
  st.inv.splice(idx, 1); saveSt(); updateUI();
}

function craftItems() {
  if (st.inv.length < 2) { document.getElementById('analysis-feedback').innerText = "Нужно минимум 2 предмета для синтеза!"; return; }
  st.inv.splice(0, 2); st.inv.push({ name: "⚡ Квантовый дешифратор (+5 дверей)", type: "quantum" });
  saveSt(); updateUI();
}

function setModule(idx, btn) {
  document.querySelectorAll('.mod-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active');
  if (idx === 0) loadNextScene(Math.random() > 0.5 ? "standard" : "messenger");
  else if (idx === 1) loadNextScene("dual_mask");
  else if (idx === 2) loadNextScene("game_theory");
  else if (idx === 3) { const modes = ["lie_click", "flash", "reverse", "math_scam"]; loadNextScene(modes[Math.floor(Math.random() * modes.length)]); }
  else if (idx === 4) {
    const pool = [{ name: "💉 Шприц антидота", type: "med" }, { name: "📜 Карта шлюза", type: "doc" }, { name: "🗝️ Титановая отмычка", type: "key" }];
    st.inv.push(pool[Math.floor(Math.random() * pool.length)]);
    document.getElementById('analysis-feedback').innerText = "ОБЫСК ЗАВЕРШЁН: Предмет добавлен в Дворец памяти!";
    saveSt(); updateUI();
  }
}

function exportDossier() {
  const txt = `ПСИХОПОРТРЕТ // ПРОТОКОЛ «БЕЗДНА ЧУМЫ» v4.0 ARCHITECT\nДень хроники: ${getChronicleDay()}/3652 | ${getRankTitle()}\nУровень: ${st.level}/666 | Дверь: ${st.door}/1000 | HP: ${st.hp}%\nЛатерал: ${st.lat}% | Холод: ${st.calc}% | Дедукция: ${st.lie}% | Анти-скам: ${st.scam}%\n\nСЛЕПЫЕ ЗОНЫ:\n${st.blindSpots.join('\n')}`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })); a.download = 'DOSSIER_ARCHITECT_V4.txt'; a.click();
}

setInterval(() => {
  if (isPaused) return;
  sessionSeconds++; document.getElementById('session-min').innerText = String(Math.floor(sessionSeconds / 60)).padStart(2, '0');
  if (flashCountdown > 0) {
    flashCountdown--;
    if (flashCountdown === 0 && curSc.type === "flash") document.getElementById('boss-direct-speech').innerHTML = '<span style="color:#ef4444;">[ПОМЕХИ: КОД СТЁРТ! ВПИШИ 4 ЦИФРЫ ПО ПАМЯТИ СНИЗУ]</span>';
  }
  timeLeft--; document.getElementById('timer').innerText = `00:${String(Math.max(0, timeLeft)).padStart(2, '0')}`;
  if (timeLeft <= 0) { timeLeft = 35; triggerHit(false, "ВРЕМЯ ВЫШЛО!"); }
}, 1000);

loop(); loadNextScene();
