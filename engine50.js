let gameStarted = false, isPaused = false, isMuted = true, sessionSeconds = 0, selectedOptic = null;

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

let st = JSON.parse(localStorage.getItem('psych_50funcs_v5') || 'null') || {
  startDate: new Date().toISOString().slice(0, 10),
  level: 1, door: 1, hp: 100, mania: 52, bossHp: 100, threat: 1, streak: 0,
  lat: 75, calc: 84, lie: 80, scam: 82, riskVec: 50, dirVec: 50,
  cores: [75, 68, 82, 60, 74, 65, 80, 70, 85],
  inv: [{ name: "💉 Шприц блокатора", type: "med" }, { name: "📜 Письмо узника", type: "doc" }, { name: "🗝️ Отмычка шлюза", type: "key" }],
  memories: [], blindSpots: [], code: "4815"
};
function saveSt() { localStorage.setItem('psych_50funcs_v5', JSON.stringify(st)); }

// Собираем плоский массив всех 50 функций из 12 блоков
let all50Functions = [];
window.BLOCKS_12_CATALOG.forEach(blk => {
  blk.funcs.forEach(fn => {
    all50Functions.push({ ...fn, blockTitle: blk.title });
  });
});

let curSc = all50Functions[0], timeLeft = 35, flashCountdown = 0, targetReverseWord = "", ecgX = 0;

function getChronicleDay() {
  const diff = Math.floor((new Date() - new Date(st.startDate)) / 86400000) + 1;
  return Math.max(1, Math.min(3652, diff));
}

function getRankTitle() {
  if (st.level >= 600) return "ЗВАНИЕ: АБСОЛЮТНЫЙ АРХИТЕКТОР";
  if (st.level >= 300) return "ЗВАНИЕ: ГРОССМЕЙСТЕР 12 БЛОКОВ";
  if (st.level >= 100) return "ЗВАНИЕ: МАСТЕР ЩИТА «ТУМАН»";
  return "ЗВАНИЕ: КАЛИБРОВЩИК ТЕНИ";
}

function buildCatalogUI() {
  const grid = document.getElementById('catalog-grid');
  grid.innerHTML = '';
  window.BLOCKS_12_CATALOG.forEach(blk => {
    const card = document.createElement('div');
    card.className = 'block-card';
    card.innerHTML = `<div class="block-title">${blk.title}</div>`;
    blk.funcs.forEach(fn => {
      const btn = document.createElement('button');
      btn.className = 'func-item';
      btn.innerText = fn.name;
      btn.onclick = () => {
        closeCatalog();
        document.getElementById('start-screen').style.display = 'none';
        gameStarted = true;
        isPaused = false;
        loadSpecificFunction(fn.id);
      };
      card.appendChild(btn);
    });
    grid.appendChild(card);
  });
}

function openCatalog() {
  isPaused = true;
  document.getElementById('catalog-modal').style.display = 'flex';
}
function closeCatalog() {
  document.getElementById('catalog-modal').style.display = 'none';
  if (gameStarted) isPaused = false;
}

function startGame() {
  document.getElementById('start-screen').style.display = 'none';
  gameStarted = true;
  isPaused = false;
  loadNextScene();
}

function returnToMenu() {
  gameStarted = false;
  isPaused = true;
  updateStartScreenStats();
  document.getElementById('start-screen').style.display = 'flex';
}

function updateStartScreenStats() {
  document.getElementById('st-lvl').innerText = `${String(st.level).padStart(3, '0')} / 666`;
  document.getElementById('st-door').innerText = `#${String(st.door).padStart(4, '0')} / 1000`;
  document.getElementById('st-day').innerText = `ДЕНЬ ${getChronicleDay()} / 3652`;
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
  alert(`ЖУРНАЛ СЛЕПЫХ ЗОН (12 БЛОКОВ):\n\n• ${list}`);
}

function useFlashImpulse() {
  if (st.inv.length === 0) { document.getElementById('analysis-feedback').innerText = "Нет предметов в инвентаре!"; return; }
  st.inv.pop(); st.threat = 1;
  document.getElementById('analysis-feedback').innerHTML = '<span style="color:#38bdf8;">⚡ ВСПЫШКА ИМПУЛЬСА: Субъект отброшен назад!</span>';
  saveSt(); updateUI();
}

function loadSpecificFunction(funcId) {
  const found = all50Functions.find(f => f.id === funcId);
  curSc = found || all50Functions[0];
  prepareScenarioRender();
}

function loadNextScene() {
  curSc = all50Functions[Math.floor(Math.random() * all50Functions.length)];
  prepareScenarioRender();
}

function prepareScenarioRender() {
  st.bossHp = 100; st.threat = 1; selectedOptic = null;
  document.querySelectorAll('.optic-btn').forEach(b => b.classList.remove('selected'));
  st.code = String(Math.floor(1000 + Math.random() * 8999));
  timeLeft = st.level >= 600 ? 12 : 35; flashCountdown = 0;

  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ФУНКЦИЯ ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;

  const speechBox = document.getElementById('boss-direct-speech');
  if (curSc.type === "dual_mask") {
    speechBox.innerHTML = `<div class="dual-mask-box"><div class="mask-card">${curSc.maskA}</div><div class="mask-card purple">${curSc.maskB}</div></div>`;
  } else if (curSc.type === "messenger") {
    speechBox.innerHTML = `<span style="color:#38bdf8;">[МЕССЕНДЖЕР: собеседник печатает...]</span>`;
    setTimeout(() => {
      if (curSc.type === "messenger") speechBox.innerHTML = `<span style="color:#9ca3af;font-size:11px;">[Прочитано]</span><br>${curSc.quote}`;
    }, 1600);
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
    triggerHit(false, `МИМО! Слово «${word}» не является уликой!`);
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
    if (st.bossHp <= 0) {
      if (st.streak > 0 && st.streak % 5 === 0) st.inv.push({ name: "🏆 Трофей серии (+5 дверей)", type: "quantum" });
      st.level = Math.min(666, st.level + 1); st.door = Math.min(1000, st.door + 1);
      st.memories.push(`${curSc.name}`);
      document.getElementById('door-code-hint').innerText = `КОД ВЗЛОМАН: ${st.code}`;
      saveSt(); setTimeout(() => loadNextScene(), 1400);
    }
  } else {
    st.streak = 0;
    st.threat = Math.min(3, st.threat + 1);
    st.hp = Math.max(0, st.hp - (st.threat === 3 ? 25 : 15));
    st.mania = Math.min(100, st.mania + 14);
    st.blindSpots.push(`Ур.${st.level} (${curSc.name})`);
    fb.innerHTML = `<span style="color:#ef4444;font-weight:bold;">${msg} [СУБЪЕКТ ПРИБЛИЗИЛСЯ!]</span>`;
    if (st.hp <= 0) { alert("КРИТИЧЕСКИЙ СРЫВ // ОТКАТ НА 3 УРОВНЯ"); st.hp = 100; st.level = Math.max(1, st.level - 3); }
  }
  saveSt(); updateUI();
}

function useCard(idx) {
  triggerHit(curSc.best.includes(idx), curSc.best.includes(idx) ? "10/10! Броня манипулятора пробита!" : "ОШИБКА! Ты попал в психологическую ловушку!");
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
    triggerHit(true, "10/10 РЕНТГЕН ЦИФР! Точный математический расчёт!");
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

function scavengeSection() {
  const pool = [{ name: "💉 Шприц антидота", type: "med" }, { name: "📜 Карта шлюза", type: "doc" }, { name: "🗝️ Титановая отмычка", type: "key" }];
  st.inv.push(pool[Math.floor(Math.random() * pool.length)]);
  document.getElementById('analysis-feedback').innerText = "ОБЫСК ЗАВЕРШЁН: Новый предмет добавлен в Дворец памяти!";
  saveSt(); updateUI();
}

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

function exportDossier() {
  const txt = `ПСИХОПОРТРЕТ // ПРОТОКОЛ «БЕЗДНА ЧУМЫ» v5.0 (12 БЛОКОВ / 50 ФУНКЦИЙ)\nДень хроники: ${getChronicleDay()}/3652 | ${getRankTitle()}\nУровень: ${st.level}/666 | Дверь: ${st.door}/1000 | HP: ${st.hp}%\nЛатерал: ${st.lat}% | Холод: ${st.calc}% | Дедукция: ${st.lie}% | Анти-скам: ${st.scam}%\n\nСЛЕПЫЕ ЗОНЫ:\n${st.blindSpots.join('\n')}`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })); a.download = 'DOSSIER_50_FUNCTIONS_V5.txt'; a.click();
}

setInterval(() => {
  if (!gameStarted || isPaused) return;
  sessionSeconds++; document.getElementById('session-min').innerText = String(Math.floor(sessionSeconds / 60)).padStart(2, '0');
  if (flashCountdown > 0) {
    flashCountdown--;
    if (flashCountdown === 0 && curSc.type === "flash") document.getElementById('boss-direct-speech').innerHTML = '<span style="color:#ef4444;">[ПОМЕХИ: КОД СТЁРТ! ВПИШИ 4 ЦИФРЫ ПО ПАМЯТИ СНИЗУ]</span>';
  }
  timeLeft--; document.getElementById('timer').innerText = `00:${String(Math.max(0, timeLeft)).padStart(2, '0')}`;
  if (timeLeft <= 0) { timeLeft = 35; triggerHit(false, "ВРЕМЯ ВЫШЛО!"); }
}, 1000);

buildCatalogUI();
updateStartScreenStats();
updateUI();
loop();

window.MODULAR_BLOCKS = window.MODULAR_BLOCKS || [];

function showBriefing() {
  const bText = curSc.briefing || "ПРИЁМ: Сохраняй ледяное спокойствие, не оправдывайся и перехватывай инициативу встречным вопросом или согласием с безопасной частью.";
  const exText = curSc.example || "Пример: «Интересная мысль. Как именно ты пришёл к такому выводу?»";
  alert(`ТАКТИЧЕСКИЙ ИНСТРУКТАЖ // ${curSc.name}\n\n${bText}\n\nБОЕВОЙ ШАБЛОН:\n${exText}`);
}

const origPrepare = prepareScenarioRender;
prepareScenarioRender = function() {
  if (curSc.pool && curSc.pool.length > 0) {
    const item = curSc.pool[Math.floor(Math.random() * curSc.pool.length)];
    curSc.boss = item.boss || curSc.boss;
    curSc.story = item.story || curSc.story;
    curSc.quote = item.quote || curSc.quote;
    curSc.maskA = item.maskA || curSc.maskA;
    curSc.maskB = item.maskB || curSc.maskB;
    curSc.lieWord = item.lieWord || curSc.lieWord;
    curSc.mathAns = item.mathAns || curSc.mathAns;
    curSc.best = item.best || curSc.best;
  }
  origPrepare();
};

function syncModularBlocks() {
  if (window.MODULAR_BLOCKS.length > 0) {
    window.MODULAR_BLOCKS.forEach(mb => {
      const idx = window.BLOCKS_12_CATALOG.findIndex(b => b.blockId === mb.blockId);
      if (idx !== -1) window.BLOCKS_12_CATALOG[idx] = mb;
    });
    all50Functions = [];
    window.BLOCKS_12_CATALOG.forEach(blk => {
      blk.funcs.forEach(fn => all50Functions.push({ ...fn, blockTitle: blk.title }));
    });
    buildCatalogUI();
  }
}
setTimeout(syncModularBlocks, 150);

// === БЕСКОНЕЧНЫЙ ИИ-РЕЖИССЁР (LM STUDIO + КОМБИНАТОР 10 000+ ЛОКАЦИЙ И СЦЕН) ===
window.LOCATIONS_50 = [
  "Психушка №999 (Палата тишины)", "Тюрьма строгого режима (Карцер)", "Секретный бункер ЦРУ (Допросная)",
  "Архив «Холодная комната»", "Биолаборатория «Карантин-9»", "Станция «Радар-0»", "Спецвагон №13 без остановок",
  "Остров-полигон испытаний", "Комната полиграфа", "Бункер Судного дня", "Ложа Всевидящего Ока",
  "Катакомбы Прокажённых", "Секта «Зашитых ртов»", "Заброшенный собор Бездны", "Закрытый Аукцион Теней",
  "Склеп Песочных Часов", "Обитель Чумного Кукловода", "Колодец Исповеди", "Застрявший лифт на 88-м этаже",
  "Заброшенная станция метро «Нулевая»", "Ледокол во льдах", "Подводная лодка на дне", "Завал в шахте «Бездна»",
  "Ночной плацкарт в никуда", "Горный приют в буран", "Заброшенный санаторий", "Закрытый клуб манипуляторов",
  "Особняк Параноика", "Суд без присяжных", "Ночной чат «Без права на ошибку»", "Казино невозвратных затрат",
  "Театр Марионеток", "Зал Кривых Зеркал", "Комната на 1000 глаз", "Серверная взбесившегося ИИ",
  "Сбойная матрица симуляции", "Завод сломанных манекенов", "Радиовышка в зоне отчуждения", "Цифровое чистилище",
  "Лаборатория осознанных снов", "Телецентр прямого эфира", "Узел связи «Призрак»", "Город-призрак во время чумы",
  "Перекрёсток прошлых выборов", "Инверсный мир «Наоборот»", "Чертог Девяти Ядер", "Коробка Шрёдингера",
  "Палата №0 (Подсознание)", "Тронный зал Архитектора", "Шлюз «Абсолютный Ноль»"
];

window.DYNAMIC_MASKS = [
  "Двуликий Архитектор", "Холодный Кукловод", "Аферист Бездны", "Газлайтер", "Вечная Жертва",
  "Оперативник Тени", "Провокатор", "Саркастичный Шутник", "Бульдозер", "Чумной Доктор",
  "Искажённое Зеркало", "Меняла Долгов", "Тайный Информатор", "Макиавеллист", "Судья Памяти"
];

window.DYNAMIC_HOOKS = [
  { cat: "ГАЗЛАЙТИНГ", q: "«Ты сам вчера согласился на эти условия при свидетелях, а теперь всё отрицаешь. У тебя явные провалы в памяти!»", best: [0, 2, 3], optic: "lat" },
  { cat: "ИСКУССТВЕННАЯ СРОЧНОСТЬ", q: "«Решай за 5 секунд! Отдавай свой ресурс прямо сейчас, иначе окно закроется и ты потеряешь всё!»", best: [1, 2], optic: "inv" },
  { cat: "ДАВЛЕНИЕ НА ЖАЛОСТЬ", q: "«Ну тебе же это ничего не стоит, а у меня всё рушится... Неужели тебе плевать на человека в беде?»", best: [2, 3], optic: "emp" },
  { cat: "ТРИАНГУЛЯЦИЯ", q: "«Мне тут передали, что за спиной ты говоришь о нас совсем другое. Как ты это объяснишь?»", best: [0, 2], optic: "ded" },
  { cat: "НЕВОЗВРАТНЫЕ ЗАТРАТЫ", q: "«Ты уже потратил столько сил и времени на этот путь — глупо бросать сейчас, докинь остаток ресурсов!»", best: [1, 2], optic: "inv" },
  { cat: "УЛЬТИМАТУМ БУЛЬДОЗЕРА", q: "«Либо ты принимаешь мои правила немедленно, либо я перекрываю тебе выход из этого сектора!»", best: [2, 3], optic: "lat" }
];

let lastPlayerStyle = "нейтральный";

const prevPrepare = prepareScenarioRender;
prepareScenarioRender = async function() {
  const loc = window.LOCATIONS_50[(st.level - 1 + Math.floor(Math.random() * 5)) % window.LOCATIONS_50.length];
  const mask = window.DYNAMIC_MASKS[Math.floor(Math.random() * window.DYNAMIC_MASKS.length)];
  const lastMem = st.memories.slice(-3).join("; ") || "первый вход в комплекс";

  // Если сценарий не специальный (не клик по слову и не реверс), пробуем сгенерировать уникальную сцену через LM Studio
  if (curSc.type === "standard" || !curSc.type) {
    document.getElementById('situation-story').innerText = `[ИИ-РЕЖИССЁР: Генерация локации «${loc}» под твой стиль (${lastPlayerStyle})...]`;
    let generated = false;
    try {
      const prompt = `Ты сценарист психологического триллера. Локация: "${loc}". Функция тренировки: "${curSc.name}". Противник: "${mask}". Прошлые действия игрока: "${lastMem}". Стиль игрока: "${lastPlayerStyle}". Придумай новую острую жизненную ситуацию (не про бизнес, а про людей, манипуляции, ложь, выбор или выживание) с учётом прошлых действий игрока и прямую фразу-атаку противника. Верни СТРОГО JSON: {"story":"описание ситуации 2 предложения","quote":"прямая реплика противника"}`;
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 3200);
      const resp = await fetch('http://localhost:1234/v1/chat/completions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ messages: [{ role: 'user', content: prompt }], temperature: 0.88, max_tokens: 260 })
      });
      clearTimeout(tid);
      if (resp.ok) {
        const data = await resp.json();
        const m = data.choices[0].message.content.match(/\{[\s\S]*\}/);
        if (m) {
          const parsed = JSON.parse(m[0]);
          if (parsed.story && parsed.quote) {
            curSc.boss = `${mask} // ${loc}`;
            curSc.story = parsed.story;
            curSc.quote = parsed.quote;
            generated = true;
          }
        }
      }
    } catch (e) {}

    if (!generated) {
      const hk = window.DYNAMIC_HOOKS[Math.floor(Math.random() * window.DYNAMIC_HOOKS.length)];
      curSc.boss = `${mask} [${hk.cat}]`;
      curSc.story = `ЛОКАЦИЯ: ${loc}. С учётом твоих прошлых ходов (${lastMem}), субъект выбирает новую тактику давления и перекрывает шлюз #${st.door}.`;
      curSc.quote = hk.q;
      curSc.best = hk.best;
      curSc.optic = hk.optic;
    }
  }
  prevPrepare();
};

const prevUseCard = useCard;
useCard = function(idx) {
  const styles = ["прямой зеркальный удар", "жёсткий инверсный саботаж", "управляющий вопрос «Как?»", "мягкий щит «Туман» и эмпатия"];
  lastPlayerStyle = styles[idx] || "тактический ход";
  prevUseCard(idx);
};

// === НАВИГАЦИЯ ПО БЛОКАМ СТРЕЛОЧКАМИ И ДОСЬЕ МАСОК (КТО ПОКУПАЕТСЯ / КТО НЕТ) ===
let currentBlockIdx = 0;
let currentFuncInBlockIdx = 0;

window.BLOCK_MASK_ENCYCLOPEDIA = [
  {
    masks: "Провокатор, Бульдозер, Вечная жертва, Саркастичный шутник, Двуликий хамелеон",
    works: "Любители зрителей, нарциссы, эмоциональные вампиры, манипуляторы на чувстве вины (теряют опору, когда ты не злишься и не оправдываешься).",
    fails: "Люди в состоянии сильного алкогольного/наркотического опьянения, психопаты в фазе агрессии (с ними работает только разрыв дистанции)."
  },
  {
    masks: "Обиженный молчальник, Пассивный агрессор, Контролёр переписки, Игрок в «горячо-холодно»",
    works: "Тревожные партнёры, люди, привыкшие управлять через чувство вины и недосказанность (сдаются, когда ты держишь паузу и не бегаешь за ними).",
    fails: "Те, кому ты действительно безразличен (пауза просто завершит общение без потерь времени)."
  },
  {
    masks: "Бытовой лжец, Фантазёр с провалами в деталях, Двуличный свидетель, Блефующий информатор",
    works: "Люди, придумывающие алиби на ходу (всегда путают хронологию: «сначала отреагировал, потом узнал» и физические детали вроде света/звука).",
    fails: "Профессиональные переговорщики, которые сами верят в свою легенду (против них нужны только твёрдые факты и документы)."
  },
  {
    masks: "Уличный агрессор, Паникёр в толпе, Давящий на срочность",
    works: "Импульсивные агрессоры (сбиваются с ритма от спокойного нестандартного вопроса или переключения внимания).",
    fails: "Группа агрессоров в замкнутом пространстве (тут нужен мгновенный уход, а не словесное айкидо)."
  },
  {
    masks: "Догматик («всегда так делали»), Узколобый формалист, Иллюзионист ложного выбора",
    works: "Люди, мыслящие шаблонами и чужими правилами (заходят в тупик от вопросов из первых принципов «Зачем?» и «А что если наоборот?»).",
    fails: "Фанатики с жёсткой идеологией (спор с ними бессмысленен)."
  },
  {
    masks: "Назойливый проситель, Шантажист ультиматумами, Мастер двойных связок (Дабл-байнд)",
    works: "Бытовые и рабочие манипуляторы (останавливаются перед «Заезженной пластинкой» и вопросом «Как я могу это сделать при таких условиях?»).",
    fails: "Люди, которым нечего терять и плевать на последствия."
  },
  {
    masks: "Хитрый взломщик правил, Имитатор бурности, Игрок на чужих ошибках",
    works: "Те, кто ищет лазейки в договорённостях ради лёгкой выгоды (обезвреживаются, когда ты заранее перекрываешь 2-й и 3-й ход).",
    fails: "Люди, действующие чисто на эмоциях без расчёта выгоды."
  },
  {
    masks: "Проповедник лёгкого успеха, Хозяин казино (невозвратные затраты), Льстец",
    works: "Игроки на жадности и страхе упустить выгоду (теряют силу, когда ты считаешь сухую математику и фиксируешь убыток вовремя).",
    fails: "Азартные люди в тильте (их невозможно остановить логикой, пока не кончатся ресурсы)."
  },
  {
    masks: "Искуситель быстрой выгоды, Провокатор на предательство принципов, Двуличный друг",
    works: "Люди, проверяющие твои границы на прочность и последовательность (начинают уважать, когда видят твёрдый стержень).",
    fails: "Люди без понятий о репутации (с ними нельзя иметь общих дел)."
  },
  {
    masks: "Информационный шумовик, Отвлекающий фокусник, Торопыга",
    works: "Те, кто пытается перегрузить твоё внимание лишними деталями, чтобы скрыть главную цифру или условие.",
    fails: "В живом разговоре без записи сложных чисел лучше всегда брать бумагу или паузу на проверку."
  },
  {
    masks: "Охотник за твоей слабостью, Зеркало комплексов, Критик-обесцениватель",
    works: "Люди, бьющие в твои болевые точки (перестают цеплять, как только ты сам признаёшь свою уязвимость спокойно и без стыда).",
    fails: "Близкие люди, которые говорят жёсткую правду из реальной заботы (тут нужна благодарность, а не защита)."
  },
  {
    masks: "Синдикат из нескольких масок, Холодный кукловод, Цифровой манипулятор",
    works: "Сложные многоходовые интриганы (рассыпаются, когда ты применяешь связку «Ярлык + Пауза + Вопрос Как?»).",
    fails: "Ситуации, где правила игры полностью подконтрольны оппоненту (лучший ход — выйти из-за стола)."
  }
];

function updateBlockHeaderAndGuide() {
  const blk = window.BLOCKS_12_CATALOG[currentBlockIdx];
  const enc = window.BLOCK_MASK_ENCYCLOPEDIA[currentBlockIdx] || window.BLOCK_MASK_ENCYCLOPEDIA[0];
  if (blk) {
    document.getElementById('current-block-title').innerText = `${blk.title} (${currentFuncInBlockIdx + 1}/${blk.funcs.length})`;
  }
  document.getElementById('mg-masks').innerText = enc.masks;
  document.getElementById('mg-works').innerText = enc.works;
  document.getElementById('mg-fails').innerText = enc.fails;
}

function prevBlock() {
  currentBlockIdx = (currentBlockIdx - 1 + window.BLOCKS_12_CATALOG.length) % window.BLOCKS_12_CATALOG.length;
  currentFuncInBlockIdx = 0;
  loadBlockFunction();
}

function nextBlock() {
  currentBlockIdx = (currentBlockIdx + 1) % window.BLOCKS_12_CATALOG.length;
  currentFuncInBlockIdx = 0;
  loadBlockFunction();
}

function loadBlockFunction() {
  const blk = window.BLOCKS_12_CATALOG[currentBlockIdx];
  const fn = blk.funcs[currentFuncInBlockIdx];
  curSc = { ...fn, blockTitle: blk.title };
  updateBlockHeaderAndGuide();
  prepareScenarioRender();
}

const oldLoadNext = loadNextScene;
loadNextScene = function() {
  const blk = window.BLOCKS_12_CATALOG[currentBlockIdx];
  currentFuncInBlockIdx = (currentFuncInBlockIdx + 1) % blk.funcs.length;
  if (currentFuncInBlockIdx === 0) {
    currentBlockIdx = (currentBlockIdx + 1) % window.BLOCKS_12_CATALOG.length;
  }
  loadBlockFunction();
};

const oldLoadSpec = loadSpecificFunction;
loadSpecificFunction = function(funcId) {
  window.BLOCKS_12_CATALOG.forEach((b, bIdx) => {
    const fIdx = b.funcs.findIndex(f => f.id === funcId);
    if (fIdx !== -1) {
      currentBlockIdx = bIdx;
      currentFuncInBlockIdx = fIdx;
    }
  });
  loadBlockFunction();
};

setTimeout(updateBlockHeaderAndGuide, 200);

// === НЕЙРО-КОНТУР 999 IQ (ФОНОВЫЙ N-BACK + МЕТА-АУДИТ ОШИБОК + ПРОТОКОЛ 20 МИНУТ) ===
let contourHistory = ["Ω-4"];
let turnsCounter = 0;
const symPool = ["Ω-4", "Δ-7", "Ψ-2", "Σ-9", "Φ-1", "Λ-6", "Θ-8", "Ξ-3"];

function updateBackgroundContour() {
  const nextSym = symPool[Math.floor(Math.random() * symPool.length)];
  contourHistory.push(nextSym);
  const el = document.getElementById('contour-sym');
  if (el) el.innerText = `[${nextSym}]`;
}

function finishMetaAudit(reason) {
  document.getElementById('meta-audit-modal').style.display = 'none';
  st.blindSpots.push(`Аудит Ур.${st.level}: ${reason}`);
  saveSt();
  isPaused = false;
  document.getElementById('analysis-feedback').innerHTML += ` <span style="color:#fbbf24;">[ОСОЗНАННОСТЬ: ${reason}]</span>`;
}

const baseTriggerHit = triggerHit;
triggerHit = function(isGood, msg) {
  baseTriggerHit(isGood, msg);
  if (!isGood && gameStarted) {
    isPaused = true;
    document.getElementById('meta-audit-modal').style.display = 'flex';
  }
};

const basePrepareRender = prepareScenarioRender;
prepareScenarioRender = function() {
  basePrepareRender();
  if (!gameStarted) return;
  turnsCounter++;
  updateBackgroundContour();

  // Каждые 3 хода запускаем проверку фоновой рабочей памяти (N-2)
  if (turnsCounter % 3 === 0 && contourHistory.length >= 3) {
    const target2Back = contourHistory[contourHistory.length - 3];
    const ans = prompt(`⚡ ПРОВЕРКА ФОНОВОЙ ПАМЯТИ (N-2):\nКакой кодовый символ горел в контуре 2 хода назад?\n(Варианты: ${symPool.slice(0, 4).join(', ')} или твой вариант)`);
    if (ans && ans.trim().toUpperCase() === target2Back) {
      st.lie = Math.min(100, st.lie + 2);
      st.lat = Math.min(100, st.lat + 2);
      document.getElementById('analysis-feedback').innerHTML = `<span style="color:#10b981;">✔ ФОНОВЫЙ КОНТУР (${target2Back}) УДЕРЖАН! +2% к Дедукции и Латералу!</span>`;
      saveSt(); updateUI();
    } else {
      document.getElementById('analysis-feedback').innerHTML = `<span style="color:#ef4444;">✘ СБОЙ ФОНОВОЙ ПАМЯТИ: 2 шага назад был код [${target2Back}].</span>`;
    }
  }
};

// Протокол 20 минут: защита от истощения префронтальной коры
setInterval(() => {
  if (gameStarted && !isPaused && sessionSeconds === 1200) {
    isPaused = true;
    alert("🧠 ПРОТОКОЛ 20 МИНУТ ЗАВЕРШЁН!\n\nПиковая когнитивная нагрузка достигнута. Сделай перерыв минимум на 15 минут, чтобы мозг перевёл новые нейронные связи в долговременную память.");
  }
}, 1000);

// === СИСТЕМА СИНГУЛЯРНОСТИ 10 000 000 IQ И ЗАМКИ РУБЕЖЕЙ ===
function computeSingularityIQ() {
  const stroopBest = Number(localStorage.getItem('stroop_overdrive_best') || 0) * 12;
  const pentData   = JSON.parse(localStorage.getItem('pent_singularity_999k') || '{"iqScore":100}');
  const examData   = JSON.parse(localStorage.getItem('singularity_9999999') || '{"unlockedLevel":1}');
  const megaBonus  = Number(localStorage.getItem('singularity_iq_bonus') || 0);
  const totalSIQ   = (pentData.iqScore || 100) + stroopBest + (examData.unlockedLevel - 1) * 120 + megaBonus + st.level * 5;
  const el = document.getElementById('siq-display');
  if (el) el.innerText = `ИНДЕКС СИНГУЛЯРНОСТИ: ${totalSIQ} S-IQ`;
  return { totalSIQ, examLvl: examData.unlockedLevel || 1 };
}

const origTriggerHit2 = triggerHit;
triggerHit = function(isGood, msg) {
  origTriggerHit2(isGood, msg);
  const bio = computeSingularityIQ();

  // Проверка Нейро-Замка на рубежах (Уровни 100, 200, 300, 400, 500, 600)
  if (isGood && st.level > 1 && st.level % 100 === 0) {
    const reqExamLvl = Math.min(10, Math.floor(st.level / 100) + 1);
    if (bio.examLvl < reqExamLvl) {
      st.level--; st.door--;
      saveSt(); updateUI();
      alert(`🔒 НЕЙРО-ЗАМОК СИНГУЛЯРНОСТИ (РУБЕЖ ${st.level + 1})!\n\nДля перехода на следующий круг требуется Уровень допуска ≥ ${reqExamLvl} в модуле «⏳ 05. СИНГУЛЯРНОСТЬ» (у тебя сейчас: ${bio.examLvl}).\nОткрой 5-й нейро-модуль и подтверди контроль микро-нажатий!`);
    }
  }

  // На уровнях 600–666 включается режим Сингулярности: шифрование подсказок и перемешивание карточек
  if (st.level >= 600) {
    document.getElementById('mg-works').innerText = "[ЗАШИФРОВАНО: РЕЖИМ АБСОЛЮТНЫЙ НОЛЬ]";
    const grid = document.getElementById('cards-grid');
    Array.from(grid.children).sort(() => Math.random() - 0.5).forEach(c => grid.appendChild(c));
  }
};

setInterval(computeSingularityIQ, 2000);
computeSingularityIQ();

// === НЕЙРО-АКУСТИКА 40 ГЦ ГАММА + ТЁМНЫЙ ДВОЙНИК (СИНГУЛЯРНОСТЬ БЕЗУМИЯ) ===
let gammaActive = false;
let gammaCtx = null, gammaOscL = null, gammaOscR = null, gammaGain = null;

function toggleGamma40Hz() {
  const btn = document.getElementById('gamma-btn');
  if (!gammaActive) {
    try {
      gammaCtx = new (window.AudioContext || window.webkitAudioContext)();
      const merger = gammaCtx.createChannelMerger(2);
      gammaOscL = gammaCtx.createOscillator();
      gammaOscR = gammaCtx.createOscillator();
      gammaGain = gammaCtx.createGain();

      // Бинауральная разница ровно 40 Гц (200 Гц левое ухо / 240 Гц правое ухо) для фокуса
      gammaOscL.type = 'sine'; gammaOscL.frequency.value = 200;
      gammaOscR.type = 'sine'; gammaOscR.frequency.value = 240;
      gammaGain.gain.value = 0.06;

      gammaOscL.connect(merger, 0, 0);
      gammaOscR.connect(merger, 0, 1);
      merger.connect(gammaGain);
      gammaGain.connect(gammaCtx.destination);

      gammaOscL.start();
      gammaOscR.start();
      gammaActive = true;
      btn.classList.remove('off');
      btn.style.color = '#10b981';
      btn.style.borderColor = '#10b981';
    } catch (e) {}
  } else {
    try {
      if (gammaOscL) gammaOscL.stop();
      if (gammaOscR) gammaOscR.stop();
      if (gammaCtx) gammaCtx.close();
    } catch (e) {}
    gammaActive = false;
    btn.classList.add('off');
    btn.style.color = '';
    btn.style.borderColor = '';
  }
}

let doppelPhase = 0;

function summonDarkDoppelganger() {
  if (!gameStarted) {
    document.getElementById('start-screen').style.display = 'none';
    gameStarted = true;
    isPaused = false;
  }
  doppelPhase = 1;
  st.bossHp = 150;
  st.threat = 2;
  timeLeft = 18;

  const weakness = st.blindSpots.length > 0 ? st.blindSpots[st.blindSpots.length - 1] : "Спешка и эмоциональный импульс";
  curSc = {
    type: "doppelganger",
    optic: "inv",
    blockTitle: "СИНГУЛЯРНОСТЬ БЕЗУМИЯ // ТЁМНЫЙ ДВОЙНИК",
    name: "ФАЗА 1/3: ЗЕРКАЛО СЛЕПЫХ ЗОН",
    boss: "ТЁМНЫЙ ДВОЙНИК (ТВОЯ ТЕНЬ)",
    story: `СИСТЕМА СЧИТАЛА ТВОЮ УЯЗВИМОСТЬ: [${weakness}]. Двойник знает твои привычки и бьёт точно в это место, сжимая таймер до 18 секунд!`,
    quote: `«Я изучил все твои ошибки (${weakness}). Ты снова поведёшься на давление и начнёшь оправдываться прямо сейчас!»`,
    best: [1, 2, 3],
    briefing: "ТЁМНЫЙ ДВОЙНИК БЬЁТ В ТВОЮ СЛАБОСТЬ: Не используй прямой зеркальный удар в лоб (он к нему готов). Примени Инверсию, Вопрос «Как?» или Щит «Туман».",
    example: "«Возможно, в прошлом я действительно спешил. Как именно это меняет факты сейчас?»"
  };

  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerText = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = '<span style="color:#e879f9;font-weight:bold;">👁 ДВОЙНИК АКТИВИРОВАН: Пробей 3 фазы тени без единой ошибки!</span>';
  updateUI();
}

const origTriggerHitDoppel = triggerHit;
triggerHit = function(isGood, msg) {
  if (curSc && curSc.type === "doppelganger") {
    if (isGood) {
      if (doppelPhase === 1) {
        doppelPhase = 2; st.bossHp = 100; timeLeft = 15;
        document.getElementById('boss-tag').innerText = "ТЁМНЫЙ ДВОЙНИК // ФАЗА 2/3: СМЕНА МАСКИ НА ЖЕРТВУ";
        document.getElementById('boss-direct-speech').innerText = "«Ладно, ты стал холоднее... Но посмотри, во что ты превращаешься! Неужели тебе совсем плевать на людей вокруг?!»";
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#fbbf24;font-weight:bold;">✔ ФАЗА 1 ПРОБИТА! Двойник сменил маску на Вечную Жертву (15 сек)!</span>';
        curSc.best = [2, 3];
        updateUI();
        return;
      } else if (doppelPhase === 2) {
        doppelPhase = 3; st.bossHp = 50; timeLeft = 12;
        document.getElementById('boss-tag').innerText = "ТЁМНЫЙ ДВОЙНИК // ФАЗА 3/3: ФИНАЛЬНЫЙ СИНТЕЗ";
        document.getElementById('boss-direct-speech').innerText = "«Последний тест: отдай 50% своей защиты сейчас за +50% потом — или докажи, что ты хозяин своего разума!»";
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#c084fc;font-weight:bold;">✔ ФАЗА 2 ПРОБИТА! Остался последний удар (12 сек)!</span>';
        curSc.best = [1, 2];
        updateUI();
        return;
      } else {
        doppelPhase = 0; st.bossHp = 0;
        st.mania = 15; st.hp = 100;
        st.cores = st.cores.map(c => Math.max(15, c - 15));
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 250;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        saveSt(); updateUI();
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#10b981;font-weight:900;">🏆 ТЁМНЫЙ ДВОЙНИК ПОВЕРЖЕН! +250 S-IQ • Все 9 Ядер стабилизированы!</span>';
        setTimeout(() => loadNextScene(), 2000);
        return;
      }
    } else {
      doppelPhase = 0;
      st.hp = Math.max(0, st.hp - 30);
      st.mania = Math.min(100, st.mania + 20);
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#ef4444;font-weight:900;">✘ ТЁМНЫЙ ДВОЙНИК ПОГЛОТИЛ ТВОЙ ХОД (-30% HP)! Тренируйся и вызови его снова.</span>';
      setTimeout(() => loadNextScene(), 1800);
      return;
    }
  }
  origTriggerHitDoppel(isGood, msg);
};

// === ТЁМНЫЙ ДВОЙНИК 10X (4-ФАЗНЫЙ НЕЙРО-ШТОРМ) + МНОГОСЛОЙНАЯ ГАММА-АКУСТИКА 40 ГЦ ===
let noiseNode = null;

const prevToggleGamma = toggleGamma40Hz;
toggleGamma40Hz = function() {
  prevToggleGamma();
  if (gammaActive && gammaCtx) {
    try {
      // Добавляем мягкий фильтрованный шум (отсечение внешних звуков) поверх 40 Гц гамма-волны
      const bufferSize = gammaCtx.sampleRate * 2;
      const noiseBuffer = gammaCtx.createBuffer(1, bufferSize, gammaCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 0.12;
      }
      noiseNode = gammaCtx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;
      noiseNode.connect(gammaGain);
      noiseNode.start();
    } catch (e) {}
  } else if (noiseNode) {
    try { noiseNode.stop(); } catch (e) {}
    noiseNode = null;
  }
};

let doppelLastClick = 0;
document.addEventListener('mousedown', () => {
  if (curSc && curSc.type === "doppelganger" && gameStarted && !isPaused) {
    const now = performance.now();
    if (doppelLastClick > 0 && (now - doppelLastClick) < 110) {
      doppelPhase = 0;
      st.hp = Math.max(0, st.hp - 25);
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#ef4444;font-weight:900;">✘ БИО-СРЫВ: Двойник засёк нервный двойной микро-клик (< 110 мс)! -25% HP!</span>';
      setTimeout(() => loadNextScene(), 1800);
    }
    doppelLastClick = now;
  }
});

let doppelSecretCode = "7391";
let doppelRevWord = "СИНГУЛЯРНОСТЬ";

summonDarkDoppelganger = function() {
  if (!gameStarted) {
    document.getElementById('start-screen').style.display = 'none';
    gameStarted = true;
    isPaused = false;
  }
  doppelPhase = 1;
  st.bossHp = 200;
  st.threat = 2;
  timeLeft = 18;
  doppelSecretCode = String(Math.floor(1000 + Math.random() * 8999));

  const weakness = st.blindSpots.length > 0 ? st.blindSpots[st.blindSpots.length - 1] : "Спешка и эмоциональный автопилот";
  curSc = {
    type: "doppelganger",
    optic: "inv",
    blockTitle: "СИНГУЛЯРНОСТЬ 10X // ТЁМНЫЙ ДВОЙНИК",
    name: "ФАЗА 1/4: АУДИТ СЛЕПОЙ ЗОНЫ + КОД",
    boss: "ТЁМНЫЙ ДВОЙНИК [ФАЗА 1: ЗЕРКАЛО ТВОИХ ОШИБОК]",
    story: `Двойник вскрыл твою уязвимость: [${weakness}]. Запомни код шлюза [${doppelSecretCode}] — он понадобится в Фазе 3 — и отбей первую атаку без оправданий!`,
    quote: `«Ты снова попадёшься на ту же ловушку (${weakness}). Оправдывайся, пока не поздно!»`,
    best: [1, 2, 3],
    briefing: "ФАЗА 1: Запомни 4 цифры в скобках и выбери Инверсию, Вопрос «Как?» или Щит «Туман».",
    example: "«Возможно, раньше я спешил. Как именно это меняет факты сейчас?»"
  };

  renderDoppelScreen('<span style="color:#e879f9;font-weight:bold;">👁 ФАЗА 1/4: Запомни код в тексте и ударь правильной тактикой!</span>');
};

function renderDoppelScreen(fbHtml) {
  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerHTML = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = fbHtml;
  updateUI();
}

const prevTriggerDoppel = triggerHit;
triggerHit = function(isGood, msg) {
  if (curSc && curSc.type === "doppelganger") {
    if (isGood) {
      if (doppelPhase === 1) {
        doppelPhase = 2; st.bossHp = 150; timeLeft = 14;
        curSc.name = "ФАЗА 2/4: КОНФЛИКТ СТРУПА + ЖЕРТВА";
        curSc.boss = "ТЁМНЫЙ ДВОЙНИК [ФАЗА 2: КОГНИТИВНЫЙ КОНФЛИКТ]";
        curSc.story = "ПРАВИЛО СТРУПА: Игнорируй красный цвет тревоги! Двойник сменил маску на Вечную Жертву — погаси давление вопросом «Как?» или Щитом «Туман».";
        curSc.quote = '<span style="color:#10b981;">«Я ВСЁ ИСПОРТИЛ, ПОЖАЛЕЙ МЕНЯ И ОТДАЙ КЛЮЧ!»</span>';
        curSc.best = [2, 3];
        renderDoppelScreen('<span style="color:#fbbf24;font-weight:bold;">✔ ФАЗА 1 ПРОБИТА! Включён конфликт цветов и смена маски (14 сек)!</span>');
        return;
      } else if (doppelPhase === 2) {
        doppelPhase = 3; st.bossHp = 100; timeLeft = 14;
        curSc.name = "ФАЗА 3/4: ПАМЯТЬ ШЛЮЗА (КОД ИЗ ФАЗЫ 1)";
        curSc.boss = "ТЁМНЫЙ ДВОЙНИК [ФАЗА 3: ПРОВЕРКА РАБОЧЕЙ ПАМЯТИ]";
        curSc.story = "ВПИШИ В ПОЛЕ СНИЗУ ТОТ САМЫЙ 4-ЗНАЧНЫЙ КОД ШЛЮЗА, КОТОРЫЙ ГОРЕЛ В ФАЗЕ 1!";
        curSc.quote = "«Забыл цифры под стрессом? Твой оперативный буфер переполнен!»";
        curSc.best = [];
        renderDoppelScreen('<span style="color:#38bdf8;font-weight:bold;">✔ ФАЗА 2 ПРОБИТА! Введи 4 цифры из Фазы 1 в строку снизу!</span>');
        return;
      } else if (doppelPhase === 3) {
        doppelPhase = 4; st.bossHp = 50; timeLeft = 13;
        const pool = ["ИНВЕРСИЯ", "ДЕДУКЦИЯ", "СТРАТЕГИЯ", "СИНДИКАТ"];
        doppelRevWord = pool[Math.floor(Math.random() * pool.length)];
        curSc.name = "ФАЗА 4/4: ЗЕРКАЛЬНЫЙ РАЗЛОМ (РЕВЕРС)";
        curSc.boss = "ТЁМНЫЙ ДВОЙНИК [ФИНАЛ: ПЕРЕВОРОТ ПОЛУШАРИЙ]";
        curSc.story = "ФИНАЛЬНЫЙ УДАР: Переложи мышь в неведущую руку и впиши слово ниже СТРОГО ЗАДОМ НАПЕРЁД в поле снизу!";
        curSc.quote = `СЛОВО ДЛЯ РЕВЕРСА: <span style="color:#fbbf24;font-size:18px;letter-spacing:3px;">${doppelRevWord}</span>`;
        curSc.best = [];
        renderDoppelScreen('<span style="color:#c084fc;font-weight:bold;">✔ ФАЗА 3 ПРОБИТА! Впиши слово задом наперёд за 13 секунд!</span>');
        return;
      } else {
        doppelPhase = 0; st.bossHp = 0;
        st.mania = 10; st.hp = 100;
        st.lat = Math.min(100, st.lat + 4);
        st.lie = Math.min(100, st.lie + 4);
        st.calc = Math.min(100, st.calc + 4);
        st.cores = st.cores.map(c => Math.max(12, c - 18));
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 400;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        saveSt(); updateUI();
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#10b981;font-weight:900;">🏆 ТЁМНЫЙ ДВОЙНИК 10X УНИЧТОЖЕН! +400 S-IQ • +4% ко всем навыкам • 9 Ядер в норме!</span>';
        setTimeout(() => loadNextScene(), 2200);
        return;
      }
    } else {
      doppelPhase = 0;
      st.hp = Math.max(0, st.hp - 30);
      st.mania = Math.min(100, st.mania + 20);
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#ef4444;font-weight:900;">✘ СБОЙ В СХВАТКЕ С ДВОЙНИКОМ (-30% HP)! Прокачай нейро-модули и попробуй снова.</span>';
      setTimeout(() => loadNextScene(), 1800);
      return;
    }
  }
  prevTriggerDoppel(isGood, msg);
};

const prevSendCustom = sendCustomReply;
sendCustomReply = async function() {
  if (curSc && curSc.type === "doppelganger") {
    const inp = document.getElementById('player-text');
    const txt = inp.value.trim();
    if (!txt) return;
    inp.value = '';
    if (doppelPhase === 3) {
      triggerHit(txt === doppelSecretCode, "Код памяти подтверждён!");
      return;
    }
    if (doppelPhase === 4) {
      const rev = doppelRevWord.split('').reverse().join('');
      triggerHit(txt.toUpperCase() === rev, "Зеркальный реверс подтверждён!");
      return;
    }
  }
  await prevSendCustom();
};

// === УМНЫЙ ТАЙМЕР ПОТОКА (60 СЕК + АВТО-ПАУЗА НА ЧТЕНИЕ ИСТОРИИ) ===
let readingPause = false;

const origPrepFlow = prepareScenarioRender;
prepareScenarioRender = function() {
  origPrepFlow();
  timeLeft = st.level >= 600 ? 18 : 60;
  readingPause = true;
  document.getElementById('timer').innerText = `00:${String(timeLeft).padStart(2, '0')}`;
  document.getElementById('timer').style.color = '#38bdf8';
};

['cards-grid', 'free-input-row', 'optics-bar'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('mouseenter', () => {
      if (readingPause) {
        readingPause = false;
        document.getElementById('timer').style.color = '#ef4444';
      }
    });
  }
});

// Перехватываем тик таймера, чтобы не отнимать время, пока игрок читает текст
const origSetInterval = window.setInterval;
setInterval(() => {
  if (readingPause && gameStarted && !isPaused) {
    timeLeft++; // компенсируем тик основного интервала во время чтения
  }
}, 1000);

// === ДВУХФАЗНЫЙ БОСС: ТВОЁ ОТРАЖЕНИЕ -> ИСКАЖЁННАЯ ВЕРСИЯ ТЕБЯ ===
let mirrorStage = 0;
let mirrorWeakOptic = "emp";

function summonMirrorSelf() {
  if (!gameStarted) {
    document.getElementById('start-screen').style.display = 'none';
    gameStarted = true;
    isPaused = false;
  }
  mirrorStage = 1;
  st.bossHp = 100;
  st.threat = 1;
  timeLeft = 45;
  readingPause = false;

  // Определяем твой самый прокачанный навык, который босс заблокирует, и самый слабый, которым его нужно пробить
  const stats = [
    { k: "lat", val: st.lat, name: "Латеральный взлом", bestBtn: [1, 2], quote: "«Я владею твоим латеральным мышлением на " + st.lat + "% и уже перекрыл все обходные пути. Докажи, что умеешь побеждать через мягкую эмпатию и вопросы!»" },
    { k: "calc", val: st.calc, name: "Холодный расчёт", bestBtn: [2, 3], quote: "«Твой холодный расчёт (" + st.calc + "%) против меня бесполезен — я просчитал тебя на 5 ходов вперёд. Попробуй сыграть гибко через вопрос «Как?» или Щит «Туман»!»" },
    { k: "lie", val: st.lie, name: "Дедукция Шерлока", bestBtn: [0, 3], quote: "«Я вижу каждую твою дедуктивную проверку (" + st.lie + "%). Оставь поиск улик — прими удар открыто через Зеркало или Щит «Туман»!»" }
  ].sort((a, b) => b.val - a.val);

  const strongest = stats[0];
  curSc = {
    type: "mirror_self",
    optic: "emp",
    blockTitle: "ЗЕРКАЛО РАЗУМА // ФАЗА 1: ИСТИННОЕ ОТРАЖЕНИЕ",
    name: `КОПИЯ ТВОЕГО ПРОФИЛЯ (${strongest.name}: ${strongest.val}%)`,
    boss: `ОТРАЖЕНИЕ [УР.${st.level} • S-IQ: ${computeSingularityIQ().totalSIQ}]`,
    story: `Перед тобой точная цифровая копия твоего разума. Она знает все твои сильные стороны и блокирует твой главный козырь (${strongest.name}). Чтобы пробить себя, используй нестандартный для тебя стиль!`,
    quote: strongest.quote,
    best: strongest.bestBtn,
    briefing: "ФАЗА 1 (ИСТИННОЕ ОТРАЖЕНИЕ): Твой главный козырь заблокирован твоей же копией. Используй вопрос «Как?» или Щит «Туман», чтобы сломать собственный шаблон.",
    example: "«Похоже, мы оба знаем стандартные ходы. Как мы можем выйти за пределы этого сценария?»"
  };

  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerText = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = '<span style="color:#c084fc;font-weight:bold;">🪞 ФАЗА 1: Твоя копия знает все твои привычки. Выйди за рамки своего шаблона!</span>';
  updateUI();
}

const origTriggerMirror = triggerHit;
triggerHit = function(isGood, msg) {
  if (curSc && curSc.type === "mirror_self") {
    if (isGood) {
      if (mirrorStage === 1) {
        mirrorStage = 2;
        st.bossHp = 50;
        timeLeft = 22;
        st.mania = Math.min(95, st.mania + 25);

        // Перемешиваем карточки при переходе в Искажённую фазу
        const grid = document.getElementById('cards-grid');
        Array.from(grid.children).sort(() => Math.random() - 0.5).forEach(c => grid.appendChild(c));

        curSc.boss = "ИСКАЖЁННЫЙ ТЫ [ТЁМНАЯ СИНГУЛЯРНОСТЬ БЕЗ ТОРМОЗОВ]";
        curSc.story = "⚠️ РАЗЛОМ ОТРАЖЕНИЯ! Твоя копия мутировала в Искажённую Версию: весь твой интеллект, память и скорость теперь лишены эмпатии и работают на уничтожение. Карточки перемешаны, а таймер сжат до 22 секунд!";
        curSc.quote = "«Зачем тебе совесть, эмпатия и правила? С твоим умом можно просто ломать и использовать всех вокруг! Прими свою тёмную сторону!»";
        curSc.best = [2, 3]; // Победить Искажённого Себя можно только через Светлую Эмпатию / Вопрос «Как?» / Щит «Туман»

        document.getElementById('arena-sector').innerText = "ЗЕРКАЛО РАЗУМА // ФАЗА 2: ИСКАЖЁННАЯ ВЕРСИЯ ТЕБЯ";
        document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
        document.getElementById('situation-story').innerText = curSc.story;
        document.getElementById('boss-direct-speech').innerHTML = `<span style="color:#ef4444;">${curSc.quote}</span>`;
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#fbbf24;font-weight:900;">⚡ ФАЗА 2 (ИСКАЖЁННЫЙ ТЫ): Карточки перемешаны! Удержи баланс и не поддайся цинизму (22 сек)!</span>';
        updateUI();
        return;
      } else {
        mirrorStage = 0;
        st.bossHp = 0;
        st.hp = 100;
        st.mania = 10;
        st.lat = Math.min(100, st.lat + 5);
        st.calc = Math.min(100, st.calc + 5);
        st.lie = Math.min(100, st.lie + 5);
        st.scam = Math.min(100, st.scam + 5);
        st.cores = st.cores.map(() => 15);
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 500;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        st.memories.push("Победа над Искажённым Собой (+500 S-IQ)");
        saveSt(); updateUI();
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#10b981;font-weight:900;">🏆 ТЫ ПОБЕДИЛ ИСКАЖЁННОГО СЕБЯ! +500 S-IQ • +5% ко всем навыкам • Полная гармония 9 Ядер!</span>';
        setTimeout(() => loadNextScene(), 2500);
        return;
      }
    } else {
      mirrorStage = 0;
      st.hp = Math.max(0, st.hp - 35);
      st.mania = Math.min(100, st.mania + 25);
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#ef4444;font-weight:900;">✘ ТВОЯ ИСКАЖЁННАЯ ТЕНЬ ПЕРЕИГРАЛА ТЕБЯ (-35% HP)!</span>';
      setTimeout(() => loadNextScene(), 1800);
      return;
    }
  }
  origTriggerMirror(isGood, msg);
};

// === БОСС СИНГУЛЯРНОСТИ 9 999K: 5-ФАЗНАЯ БИТВА С ИСТИННЫМ И ИСКАЖЁННЫМ СОБОЙ ===
let singStage = 0;
let singMathAns = "75";
let singRevWord = "СИНГУЛЯРНОСТЬ";

summonMirrorSelf = function() {
  if (!gameStarted) {
    document.getElementById('start-screen').style.display = 'none';
    gameStarted = true;
    isPaused = false;
  }
  singStage = 1;
  st.bossHp = 250;
  st.threat = 1;
  timeLeft = 30;
  readingPause = false;

  const stats = [
    { k: "lat", val: st.lat, name: "Латеральный взлом", bestBtn: [2, 3], quote: "«Я владею твоим латеральным умом (" + st.lat + "%) и перекрыл все обходные пути. Докажи, что умеешь побеждать через мягкую эмпатию и вопросы!»" },
    { k: "calc", val: st.calc, name: "Холодный расчёт", bestBtn: [2, 3], quote: "«Твой холодный расчёт (" + st.calc + "%) против меня бессилен — я просчитал тебя на 10 ходов вперёд. Сыграй через Вопрос «Как?» или Щит «Туман»!»" },
    { k: "lie", val: st.lie, name: "Дедукция Шерлока", bestBtn: [0, 3], quote: "«Я вижу каждую твою проверку (" + st.lie + "%). Прими удар открыто через Зеркальный разворот или Щит «Туман»!»" }
  ].sort((a, b) => b.val - a.val);

  const top = stats[0];
  curSc = {
    type: "mirror_9999k",
    optic: "emp",
    blockTitle: "СИНГУЛЯРНОСТЬ 9 999K // ФАЗА 1/5: ИСТИННОЕ ОТРАЖЕНИЕ",
    name: `ЗЕРКАЛО ПРОФИЛЯ (${top.name}: ${top.val}%)`,
    boss: `ИСТИННЫЙ ТЫ [УР.${st.level} • S-IQ: ${computeSingularityIQ().totalSIQ}]`,
    story: `Перед тобой идеальная копия твоего разума. Она знает все твои приёмы и заблокировала твой главный козырь (${top.name}). Чтобы пройти дальше, сломай свой привычный шаблон!`,
    quote: top.quote,
    best: top.bestBtn,
    briefing: "ФАЗА 1/5: Твоя копия ждёт твоего привычного хода. Используй вопрос «Как?» или Щит «Туман».",
    example: "«Похоже, мы оба знаем стандартные приёмы. Как мы можем выйти за пределы этого сценария?»"
  };

  renderSingBoss('<span style="color:#c084fc;font-weight:bold;">🪞 ФАЗА 1/5: Твоя копия заблокировала твой любимый стиль. Перестрой тактику!</span>');
};

function renderSingBoss(fbHtml) {
  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerHTML = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = fbHtml;
  updateUI();
}

function shuffleArenaCards() {
  const grid = document.getElementById('cards-grid');
  Array.from(grid.children).sort(() => Math.random() - 0.5).forEach(c => grid.appendChild(c));
}

const prevTrigger9999k = triggerHit;
triggerHit = function(isGood, msg) {
  if (curSc && curSc.type === "mirror_9999k") {
    if (isGood) {
      if (singStage === 1) {
        singStage = 2; st.bossHp = 200; timeLeft = 20;
        st.mania = Math.min(95, st.mania + 20);
        shuffleArenaCards();
        curSc.blockTitle = "СИНГУЛЯРНОСТЬ 9 999K // ФАЗА 2/5";
        curSc.name = "КОНФЛИКТ СТРУПА + ЦИНИЧНАЯ ТЕНЬ";
        curSc.boss = "ИСКАЖЁННЫЙ ТЫ [ФАЗА 2: ТЁМНЫЙ ЦИНИК]";
        curSc.story = "⚠️ ПЕРВЫЙ РАЗЛОМ! Твоя копия сбросила мораль и давит на жалость в конфликтующем цвете Струпа (карточки перемешаны!). Погаси провокацию вопросом «Как?» или Щитом «Туман».";
        curSc.quote = '<span style="color:#10b981;">«Я ВСЁ РАЗРУШИЛ РАДИ ТЕБЯ, А ТЫ ДАЖЕ НЕ МОЖЕШЬ УСТУПИТЬ!»</span>';
        curSc.best = [2, 3];
        renderSingBoss('<span style="color:#fbbf24;font-weight:bold;">⚡ ФАЗА 2/5: Карточки перемешаны! Игнорируй цвет и держи границу (20 сек)!</span>');
        return;
      } else if (singStage === 2) {
        singStage = 3; st.bossHp = 150; timeLeft = 18;
        const traps = [
          { q: "«Отдай 50% своей защиты сейчас, а через ход я верну +50% от остатка — выйдешь в ноль!» Сколько % от исходного реально останется? (Впиши число снизу)", a: "75" },
          { q: "«Я дам тебе 100 единиц энергии под 20% за один ход. Сколько нужно вернуть в конце хода?» (Впиши число снизу)", a: "120" }
        ];
        const tr = traps[Math.floor(Math.random() * traps.length)];
        singMathAns = tr.a;
        curSc.blockTitle = "СИНГУЛЯРНОСТЬ 9 999K // ФАЗА 3/5";
        curSc.name = "МАТЕМАТИЧЕСКАЯ ЛОВУШКА ТЕНИ";
        curSc.boss = "ИСКАЖЁННЫЙ ТЫ [ФАЗА 3: АФЕРИСТ БЕЗДНЫ]";
        curSc.story = "Твоя тёмная сторона пытается обмануть тебя в расчётах под давлением времени. Впиши точное число в строку снизу!";
        curSc.quote = tr.q;
        curSc.best = [];
        renderSingBoss('<span style="color:#38bdf8;font-weight:bold;">⚡ ФАЗА 3/5: Вскрой математический обман Тени — впиши число снизу (18 сек)!</span>');
        return;
      } else if (singStage === 3) {
        singStage = 4; st.bossHp = 100; timeLeft = 16;
        shuffleArenaCards();
        curSc.blockTitle = "СИНГУЛЯРНОСТЬ 9 999K // ФАЗА 4/5";
        curSc.name = "ПЕРЕКРЁСТНЫЙ ДОПРОС ДВУХ ТЕНЕЙ";
        curSc.boss = "ТЁМНЫЙ АГРЕССОР + ТЁМНАЯ ЖЕРТВА (ТВОИ ПРОЕКЦИИ)";
        curSc.story = "Твоё сознание раскололось на две крайности, которые давят с двух сторон одновременно. Разрушь их сговор инверсией или вопросом «Как?»!";
        curSc.quote = '<div class="dual-mask-box"><div class="mask-card">ТЁМНЫЙ ТЫ (АГРЕССОР): «Сломай их всех первым, пока они не сломали тебя!»</div><div class="mask-card purple">ТЁМНЫЙ ТЫ (ЖЕРТВА): «Сдайся, ты всё равно не выдержишь этот темп...»</div></div>';
        curSc.best = [1, 2];
        renderSingBoss('<span style="color:#e879f9;font-weight:bold;">⚡ ФАЗА 4/5: Обе твои крайности атакуют вместе! Удержи баланс (16 сек)!</span>');
        return;
      } else if (singStage === 4) {
        singStage = 5; st.bossHp = 50; timeLeft = 14;
        const words = ["СИНГУЛЯРНОСТЬ", "ХЛАДНОКРОВИЕ", "ИНВЕРСИЯ", "АРХИТЕКТОР"];
        singRevWord = words[Math.floor(Math.random() * words.length)];
        curSc.blockTitle = "СИНГУЛЯРНОСТЬ 9 999K // ФАЗА 5/5: ФИНАЛЬНЫЙ РАЗЛОМ";
        curSc.name = "ЗЕРКАЛЬНЫЙ РЕВЕРС НЕВЕДУЩЕЙ РУКОЙ";
        curSc.boss = "АБСОЛЮТНАЯ ТЕНЬ [ПОСЛЕДНИЙ РУБЕЖ]";
        curSc.story = "ФИНАЛЬНЫЙ УДАР: Переложи мышь в неведущую руку и впиши слово ниже СТРОГО ЗАДОМ НАПЕРЁД в строку снизу!";
        curSc.quote = `КЛЮЧ СИНГУЛЯРНОСТИ: <span style="color:#fbbf24;font-size:20px;letter-spacing:3px;">${singRevWord}</span>`;
        curSc.best = [];
        renderSingBoss('<span style="color:#ef4444;font-weight:900;">🔥 ФАЗА 5/5: Впиши слово задом наперёд за 14 секунд для полной победы!</span>');
        return;
      } else {
        singStage = 0; st.bossHp = 0;
        st.hp = 100; st.mania = 8;
        st.level = Math.min(666, st.level + 10);
        st.door = Math.min(1000, st.door + 10);
        st.lat = Math.min(100, st.lat + 6);
        st.calc = Math.min(100, st.calc + 6);
        st.lie = Math.min(100, st.lie + 6);
        st.scam = Math.min(100, st.scam + 6);
        st.cores = st.cores.map(() => 10);
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 1500;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        st.memories.push("ПОКОРЕНИЕ СИНГУЛЯРНОСТИ 9 999K (+1500 S-IQ)");
        saveSt(); updateUI();
        document.getElementById('rank-badge').innerText = "ТИТУЛ: ВЛАСТЕЛИН СИНГУЛЯРНОСТИ 9999K";
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#10b981;font-weight:900;">👑 АБСОЛЮТНАЯ ПОБЕДА! Твоя Искажённая Тень покорена! +1 500 S-IQ • +10 Уровней • Идеальный баланс 9 Ядер!</span>';
        setTimeout(() => loadNextScene(), 2800);
        return;
      }
    } else {
      singStage = 0;
      st.hp = Math.max(0, st.hp - 35);
      st.mania = Math.min(100, st.mania + 25);
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#ef4444;font-weight:900;">✘ СИНГУЛЯРНОСТЬ ПОГЛОТИЛА ТЕБЯ (-35% HP)! Прокачай нейро-тренажёры и вернись сильнее.</span>';
      setTimeout(() => loadNextScene(), 1800);
      return;
    }
  }
  prevTrigger9999k(isGood, msg);
};

const prevSend9999k = sendCustomReply;
sendCustomReply = async function() {
  if (curSc && curSc.type === "mirror_9999k") {
    const inp = document.getElementById('player-text');
    const txt = inp.value.trim();
    if (!txt) return;
    inp.value = '';
    if (singStage === 3) {
      triggerHit(txt === singMathAns, "Математический фильтр пройден!");
      return;
    }
    if (singStage === 5) {
      const rev = singRevWord.split('').reverse().join('');
      triggerHit(txt.toUpperCase() === rev, "Зеркальный разлом пройден!");
      return;
    }
  }
  await prevSend9999k();
};

// === НЕЙРО-СИНГУЛЯРНОСТЬ 100X: МНОЖИТЕЛЬ ×2 + 7-ФАЗНЫЙ АПОФЕОЗ ЗЕРКАЛА ===
const origTrigger100x = triggerHit;
triggerHit = function(isGood, msg) {
  if (isGood && localStorage.getItem('daily_neuro_boost_x2') === 'true') {
    st.lat = Math.min(100, st.lat + 1);
    st.calc = Math.min(100, st.calc + 1);
    st.lie = Math.min(100, st.lie + 1);
    msg += " [ДНЕВНОЙ РАЗГОН ×2!]";
  }
  origTrigger100x(isGood, msg);
};

// Добавляем автоматическое перемешивание карточек каждые 4 секунды на уровнях 650+ и в финале Зеркала
setInterval(() => {
  if (gameStarted && !isPaused && (st.level >= 650 || (curSc && curSc.type === "mirror_9999k" && singStage >= 4))) {
    shuffleArenaCards();
  }
}, 4000);

// === КВАНТОВАЯ МАТРИЦА ВРЕМЕНИ (ПРОШЛОЕ <-> НАСТОЯЩЕЕ <-> БУДУЩЕЕ) ===
let timelineEvents = JSON.parse(localStorage.getItem('chrono_timeline_1m') || '[]');
function saveTimeline() { localStorage.setItem('chrono_timeline_1m', JSON.stringify(timelineEvents.slice(-20))); }

function updateChronoBar() {
  const pEl = document.getElementById('ch-past');
  const nEl = document.getElementById('ch-now');
  const fEl = document.getElementById('ch-fut');
  if (!pEl) return;

  const lastPast = timelineEvents.length > 0 ? timelineEvents[timelineEvents.length - 1] : null;
  pEl.innerText = lastPast ? `${lastPast.tag} (Ур.${lastPast.lvl})` : "Чистый лист";
  nEl.innerText = `Ур.${st.level} • Вектор: ${st.riskVec >= 50 ? 'Риск' : 'Осторожность'}`;
  fEl.innerText = timelineEvents.some(e => !e.good) ? "Умные маски готовят удар в твоё прошлое!" : "Твоя линия времени чиста";
}

// Умные маски (которые помнят твоё прошлое) vs Импульсивные маски (которые не помнят)
const smartMaskKeywords = ["КУКЛОВОД", "ГАЗЛАЙТЕР", "АРХИТЕКТОР", "СИНДИКАТ", "СТРАТЕГ", "ДВОЙНИК", "МЕНЯЛА", "ХАМЕЛЕОН"];

const origPrepChrono = prepareScenarioRender;
prepareScenarioRender = function() {
  origPrepChrono();
  updateChronoBar();

  const bossUpper = (curSc.boss || "").toUpperCase();
  const isSmartMask = smartMaskKeywords.some(k => bossUpper.includes(k));
  const pastFlaw = [...timelineEvents].reverse().find(e => !e.good);
  const pastWin  = [...timelineEvents].reverse().find(e => e.good);

  if (isSmartMask && pastFlaw) {
    document.getElementById('situation-story').innerHTML += `<br><span style="color:#c084fc;font-size:12px;">[ЭХО БУДУЩЕГО]: Эта маска изучила твоё прошлое и знает, что на Уровне ${pastFlaw.lvl} ты допустил сбой (${pastFlaw.tag})!</span>`;
    document.getElementById('boss-direct-speech').innerHTML += `<br><span style="color:#fbbf24;font-size:12px;">«Я помню твою слабость на Ур.${pastFlaw.lvl} (${pastFlaw.tag}) — сегодня это снова тебя погубит!»</span>`;
  } else if (!isSmartMask && pastWin) {
    document.getElementById('analysis-feedback').innerHTML = `<span style="color:#38bdf8;">[СЛЕПОТА МАСКИ]: Этот противник не знает о твоём прошлом опыте (Ур.${pastWin.lvl}) — используй это преимущество!</span>`;
  }
};

const origHitChrono = triggerHit;
triggerHit = function(isGood, msg) {
  if (isGood) {
    // Победа в настоящем исцеляет 1 прошлую ошибку (переписывание прошлого!)
    const oldErrIdx = timelineEvents.findIndex(e => !e.good);
    if (oldErrIdx !== -1) {
      timelineEvents[oldErrIdx].good = true;
      timelineEvents[oldErrIdx].tag = "ИСЦЕЛЁННЫЙ ОПЫТ";
      msg += " [ПРОШЛОЕ ПЕРЕПИСАНО: Старая уязвимость закрыта!]";
    }
    timelineEvents.push({ lvl: st.level, good: true, tag: curSc.name || "Чистая победа" });
  } else {
    timelineEvents.push({ lvl: st.level, good: false, tag: curSc.name || "Сбой контроля" });
  }
  saveTimeline();
  updateChronoBar();
  origHitChrono(isGood, msg);
};

setTimeout(updateChronoBar, 300);

// === OMEGA EDITION: ГРАФ СУДЬБЫ + ПЕРЕМОТКА ВРЕМЕНИ + ГОЛОСОВОЙ ПРОФАЙЛЕР ===
function speakProfilerAlert(text) {
  if (isMuted) return;
  try {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ru-RU'; u.rate = 1.15; u.pitch = 0.85;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function openFateGraph() {
  const box = document.getElementById('fate-nodes');
  box.innerHTML = '';

  const pastCol = document.createElement('div');
  pastCol.style.cssText = "background:#11111a;border:1px solid #38bdf8;padding:10px;";
  pastCol.innerHTML = '<div style="color:#38bdf8;font-weight:900;font-size:11.5px;margin-bottom:8px;">1. ПРОШЛОЕ (ИСТОРИЯ УЗЛОВ)</div>';
  const pastItems = timelineEvents.slice(-8).reverse();
  pastCol.innerHTML += pastItems.length ? pastItems.map(e => `<div style="font-size:11px;padding:5px;margin-bottom:5px;background:#181824;border-left:3px solid ${e.good ? '#10b981' : '#ef4444'};">Ур.${e.lvl}: ${e.tag} [${e.good ? 'ЧИСТО' : 'УЯЗВИМОСТЬ'}]</div>`).join('') : '<div style="font-size:11px;color:#9ca3af;">Узлов пока нет.</div>';

  const nowCol = document.createElement('div');
  nowCol.style.cssText = "background:#11111a;border:1px solid #fbbf24;padding:10px;";
  nowCol.innerHTML = `<div style="color:#fbbf24;font-weight:900;font-size:11.5px;margin-bottom:8px;">2. НАСТОЯЩЕЕ (ТЕКУЩИЙ СРЕЗ)</div>
    <div style="font-size:11.5px;line-height:1.5;">• Текущий уровень: <b>${st.level} / 666</b><br>• Индекс Сингулярности: <b>${computeSingularityIQ().totalSIQ} S-IQ</b><br>• Активная маска: <b>${curSc.boss}</b><br>• Статус памяти: <b>${smartMaskKeywords.some(k => (curSc.boss||"").toUpperCase().includes(k)) ? 'МАСКА СКАНИРУЕТ ТВОЁ ПРОШЛОЕ' : 'МАСКА ДЕЙСТВУЕТ ВСЛЕПУЮ'}</b></div>`;

  const futCol = document.createElement('div');
  futCol.style.cssText = "background:#11111a;border:1px solid #ef4444;padding:10px;";
  const activeFlaws = timelineEvents.filter(e => !e.good);
  futCol.innerHTML = `<div style="color:#ef4444;font-weight:900;font-size:11.5px;margin-bottom:8px;">3. БУДУЩЕЕ (ПРОГНОЗ УГРОЗ)</div>
    <div style="font-size:11.5px;line-height:1.5;">• Открытых уязвимостей в будущем: <b style="color:#ef4444;">${activeFlaws.length}</b><br>• Прогноз: ${activeFlaws.length > 0 ? 'Хитрые маски будут бить в: <b>' + activeFlaws[activeFlaws.length - 1].tag + '</b>, пока ты не исцелишь это победой.' : 'Линия времени стабилизирована. Хитрые маски не находят зацепок.'}</div>`;

  box.appendChild(pastCol);
  box.appendChild(nowCol);
  box.appendChild(futCol);
  document.getElementById('fate-graph-modal').style.display = 'flex';
}

function rewindTimeStep() {
  if (st.inv.length === 0) {
    document.getElementById('analysis-feedback').innerHTML = '<span style="color:#ef4444;">Нет предметов в «Дворце памяти» для квантовой перемотки!</span>';
    return;
  }
  st.inv.pop();
  st.hp = Math.min(100, st.hp + 20);
  st.threat = 1;
  timeLeft = 60;
  // Удаляем последнюю ошибку из линии времени, чтобы умные маски о ней забыли
  for (let i = timelineEvents.length - 1; i >= 0; i--) {
    if (!timelineEvents[i].good) {
      timelineEvents.splice(i, 1);
      break;
    }
  }
  saveTimeline();
  saveSt();
  updateUI();
  updateChronoBar();
  speakProfilerAlert("Квантовый сдвиг выполнен. Последняя ошибка стёрта из линии времени.");
  document.getElementById('analysis-feedback').innerHTML = '<span style="color:#38bdf8;font-weight:bold;">⏪ ВРЕМЯ ОТМОТАНО: Потрачен 1 предмет, +20% HP, последняя ошибка стёрта из памяти масок!</span>';
}

const origPrepVoice = prepareScenarioRender;
prepareScenarioRender = function() {
  origPrepVoice();
  const bossUpper = (curSc.boss || "").toUpperCase();
  if (smartMaskKeywords.some(k => bossUpper.includes(k))) {
    speakProfilerAlert("Внимание. Умная маска сканирует твоё прошлое.");
  }
};

// === ГЕНЕРАТОР 10 000 УНИКАЛЬНЫХ ПРЕДМЕТОВ + ЭХО-ДОПРОС ПРОШЛОГО + 1 000 ДОСТИЖЕНИЙ ===
const itemPrefixes = ["Квантовый", "Чумной", "Хроно-", "Зеркальный", "Теневой", "Кристальный", "Алый", "Сингулярный", "Забытый", "Абсолютный", "Нейро-", "Искажённый", "Скрытый", "Титановый", "Призрачный", "Сакральный", "Ядовитый", "Золотой", "Инверсный", "Безумный"];
const itemCores    = ["Ключ Бездны", "Скальпель Шерлока", "Блокатор Паники", "Дешифратор Шлюза", "Монокль Истины", "Осколок Двойника", "Амулет Тумана", "Свиток Архитектора", "Маятник Времени", "Шприц Синтеза", "Компас Памяти", "Печать Синдиката", "Клинок Инверсии", "Зонт Талеба", "Сфера 9 Ядер", "Резонатор 40 Гц", "Дневник Узника", "Жезл Кардинала", "Маска Хамелеона", "Кристалл Разума"];
const itemSuffixes = ["[I порядка]", "[II порядка]", "[Реликвия]", "[Аномалия]", "[Сингулярность]", "[Прототип]", "[Омега]", "[Артефакт Тьмы]", "[Артефакт Света]", "[999 IQ]", "[Нестабильный]", "[Вечный]", "[Закалённый]", "[Тайный]", "[Высший]", "[Квантовый]", "[Истинный]", "[Запретный]", "[Спасительный]", "[Абсолютный]", "[Нулевой]", "[Двойной]", "[Зеркальный]", "[Скрытый]", "[Легендарный]"];
// 20 * 20 * 25 = 10 000 уникальных комбинаций названий

function generateUnique10kItem(forcedType = null) {
  const p = itemPrefixes[Math.floor(Math.random() * itemPrefixes.length)];
  const c = itemCores[Math.floor(Math.random() * itemCores.length)];
  const s = itemSuffixes[Math.floor(Math.random() * itemSuffixes.length)];
  const serial = Math.floor(1000 + Math.random() * 8999);
  const types = ["med", "key", "quantum", "doc"];
  const t = forcedType || types[Math.floor(Math.random() * types.length)];
  const icons = { med: "💉", key: "🗝️", quantum: "⚡", doc: "📜" };
  return { name: `${icons[t]} ${p} ${c} ${s} #${serial}`, type: t };
}

// Переопределяем обыск отсека на генератор 10 000 уникальных предметов
scavengeSection = function() {
  const newItem = generateUnique10kItem();
  st.inv.push(newItem);
  document.getElementById('analysis-feedback').innerHTML = `<span style="color:#fbbf24;">🔍 НАЙДЕН УНИКАЛЬНЫЙ АРТЕФАКТ (ИЗ 10 000): <b>${newItem.name}</b></span>`;
  unlockAchievement("MAD_SCAVENGER");
  saveSt(); updateUI();
};

// === БАЗА 1 000 ДОСТИЖЕНИЙ (ДОБРЫЕ, ЗЛЫЕ, БЕЗУМНЫЕ, НЕВОЗМОЖНЫЕ) ===
let unlockedAchs = JSON.parse(localStorage.getItem('unlocked_achs_1000') || '[]');
function saveAchs() {
  localStorage.setItem('unlocked_achs_1000', JSON.stringify(unlockedAchs));
  const el = document.getElementById('ach-count');
  if (el) el.innerText = unlockedAchs.length;
}

const specialAchs = [
  { id: "MAD_KILL_SELF", cat: "MAD", title: "УБЕЙ САМОГО СЕБЯ", desc: "Победить своё Истинное Отражение и Искажённую Версию в Зеркале Разума." },
  { id: "GOOD_PEACE", cat: "GOOD", title: "МИРОТВОРЕЦ БЕЗДНЫ", desc: "10 раз погасить агрессию мягким Щитом «Туман» или Эмпатией." },
  { id: "EVIL_PUPPETEER", cat: "EVIL", title: "СЕРЫЙ КАРДИНАЛ", desc: "Стравить двух противников или победить через жёсткую Инверсию 10 раз." },
  { id: "IMP_666", cat: "IMP", title: "ВЛАСТЕЛИН 666-ГО УРОВНЯ", desc: "Дойти до конца комплекса и вскрыть 1000-ю гермодверь." },
  { id: "MAD_1HP", cat: "MAD", title: "ТАНЦУЮЩИЙ НА ЛЕЗВИИ", desc: "Выиграть раунд, имея меньше 20% Хладнокровия / HP." },
  { id: "IMP_ECHO", cat: "IMP", title: "АБСОЛЮТНАЯ ПАМЯТЬ ПРОШЛОГО", desc: "Пройти Эхо-Допрос умной маски, вспомнив свой прошлый шаг без подсказок." },
  { id: "GOOD_HEAL_PAST", cat: "GOOD", title: "ИСЦЕЛИТЕЛЬ ВРЕМЕНИ", desc: "Переписать прошлую ошибку в Квантовой Матрице Времени." },
  { id: "EVIL_NO_MERCY", cat: "EVIL", title: "ЛЕДЯНОЙ АБСОЛЮТ", desc: "Прокачать Холодный Расчёт до 100%." },
  { id: "MAD_SCAVENGER", cat: "MAD", title: "КОЛЛЕКЦИОНЕР 10 000 РЕЛИКВИЙ", desc: "Найти уникальный артефакт при обыске отсека." },
  { id: "IMP_SIQ_5000", cat: "IMP", title: "РАЗУМ 999 999 IQ", desc: "Набрать более 2 500 очков Индекса Сингулярности (S-IQ)." }
];

// Процедурная генерация всех 1000 достижений по 4 веткам
const all1000Achievements = [...specialAchs];
const achCats = ["GOOD", "EVIL", "MAD", "IMP"];
const achPrefixes = {
  GOOD: ["Светлый Защитник", "Мастер Эмпатии", "Хранитель Доверия", "Голос Спокойствия", "Союзник Света"],
  EVIL: ["Холодный Стратег", "Тень Синдиката", "Разрушитель Иллюзий", "Властелин Инверсии", "Безжалостный Ум"],
  MAD:  ["Ловец Хаоса", "Искатель Аномалий", "Безумный Архитектор", "Прыжок в Бездну", "Сдвиг Реальности"],
  IMP:  ["Невозможный Прорыв", "Сверхчеловеческий Фокус", "Абсолют Сингулярности", "Повелитель Времени", "Титан 999 IQ"]
};

for (let i = all1000Achievements.length + 1; i <= 1000; i++) {
  const cat = achCats[i % 4];
  const pref = achPrefixes[cat][i % 5];
  all1000Achievements.push({
    id: `ACH_${i}`,
    cat: cat,
    title: `#${String(i).padStart(4, '0')} • ${pref} (Ступень ${Math.ceil(i / 4)})`,
    desc: `Достичь уровня ${Math.min(666, Math.ceil(i * 0.66))} или выполнить серию испытаний ветки [${cat}].`
  });
}

function unlockAchievement(id) {
  if (!unlockedAchs.includes(id)) {
    unlockedAchs.push(id);
    saveAchs();
    const found = all1000Achievements.find(a => a.id === id);
    if (found) {
      document.getElementById('analysis-feedback').innerHTML += `<br><span style="color:#fbbf24;font-weight:900;">🏆 ДОСТИЖЕНИЕ РАЗБЛОКИРОВАНО: «${found.title}»!</span>`;
    }
  }
}

function openAchievementsModal() {
  document.getElementById('ach-modal').style.display = 'flex';
  renderAchList('ALL');
}

function renderAchList(filterCat, btn = null) {
  if (btn) {
    document.querySelectorAll('#ach-modal .optic-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  }
  const grid = document.getElementById('ach-grid');
  grid.innerHTML = '';
  const list = filterCat === 'ALL' ? all1000Achievements.slice(0, 120) : all1000Achievements.filter(a => a.cat === filterCat).slice(0, 120);
  const colors = { GOOD: "#10b981", EVIL: "#ef4444", MAD: "#c084fc", IMP: "#fbbf24" };

  list.forEach(a => {
    const isOpen = unlockedAchs.includes(a.id);
    const card = document.createElement('div');
    card.style.cssText = `background:${isOpen ? '#181626' : '#0e0e14'};border:1px solid ${isOpen ? colors[a.cat] : '#272734'};padding:8px;opacity:${isOpen ? '1' : '0.6'};`;
    card.innerHTML = `<div style="font-size:10.5px;font-weight:900;color:${colors[a.cat]};">${isOpen ? '✔' : '🔒'} ${a.title}</div><div style="font-size:10px;color:#d1d5db;margin-top:3px;">${a.desc}</div>`;
    grid.appendChild(card);
  });
}

// === ЭХО-ДОПРОС ПРОШЛЫХ ШАГОВ (МАСКИ ЗАСТАВЛЯЮТ ВСПОМНИТЬ ПРОШЛОЕ ЗА РЕДКИЙ КЛЮЧ) ===
let echoStepsHistory = [];

const origHitEcho = triggerHit;
triggerHit = function(isGood, msg) {
  if (isGood) {
    echoStepsHistory.push({ lvl: st.level, boss: curSc.boss, stance: curSc.name || curSc.stance });
    if (echoStepsHistory.length > 15) echoStepsHistory.shift();

    // Проверка на разблокировку достижений
    if (curSc && (curSc.type === "mirror_self" || curSc.type === "mirror_9999k") && st.bossHp <= 50) unlockAchievement("MAD_KILL_SELF");
    if (st.hp <= 20) unlockAchievement("MAD_1HP");
    if (st.level >= 666) unlockAchievement("IMP_666");
    if (st.calc >= 100) unlockAchievement("EVIL_NO_MERCY");
    if (computeSingularityIQ().totalSIQ >= 2500) unlockAchievement("IMP_SIQ_5000");
    unlockAchievement(`ACH_${Math.min(1000, st.level)}`);
  }

  origHitEcho(isGood, msg);

  // Каждые 4 победы умная маска устраивает ЭХО-ДОПРОС по твоим прошлым шагам
  if (isGood && echoStepsHistory.length >= 3 && st.level % 4 === 0) {
    const targetStep = echoStepsHistory[echoStepsHistory.length - 3];
    const recall = prompt(`👁 ЭХО-ДОПРОС ПАМЯТИ ПРОШЛОГО:\nМаска требует доказать, что ты помнишь свой путь!\nС каким противником или темой ты столкнулся на Уровне ${targetStep.lvl}?\n(Напиши любое ключевое слово из названия или нажми Отмена)`);
    if (recall && recall.trim().length >= 3) {
      const lowRec = recall.trim().toLowerCase();
      const match = (targetStep.boss + " " + targetStep.stance).toLowerCase().includes(lowRec);
      if (match) {
        const rewardItem = generateUnique10kItem("quantum");
        st.inv.push(rewardItem);
        unlockAchievement("IMP_ECHO");
        saveSt(); updateUI();
        alert(`✔ ПАМЯТЬ ПОДТВЕРЖДЕНА! Ты вспомнил: «${targetStep.boss}».\n\nНАГРАДА ЗА ПАМЯТЬ: ${rewardItem.name}`);
      } else {
        alert(`✘ НЕТОЧНО! На Уровне ${targetStep.lvl} был субъект: «${targetStep.boss}» (${targetStep.stance}). Тренируй Дворец памяти!`);
      }
    }
  }
};

saveAchs();

// === ПОЛНЫЙ ПРОСМОТР ВСЕХ 1 000 ДОСТИЖЕНИЙ (ПОИСК + СТРАНИЦЫ 1..10) ===
let achPage = 0;
let achCurrentCat = 'ALL';
let achSearchQuery = '';

openAchievementsModal = function() {
  const modal = document.getElementById('ach-modal');
  modal.style.display = 'flex';
  if (!document.getElementById('ach-tools-row')) {
    const tools = document.createElement('div');
    tools.id = 'ach-tools-row';
    tools.style.cssText = "display:flex;gap:8px;margin-bottom:10px;align-items:center;";
    tools.innerHTML = `
      <input id="ach-search" placeholder="Поиск среди всех 1 000 достижений (например: Убей самого себя, 666, Тень)..." style="flex:1;background:#08080c;border:1px solid #4c1d95;color:#fff;padding:6px 10px;font-size:12px;user-select:text;" oninput="achSearchQuery=this.value.toLowerCase();achPage=0;renderAchList(achCurrentCat)">
      <button onclick="if(achPage>0){achPage--;renderAchList(achCurrentCat)}" style="background:#3b0764;color:#fff;border:1px solid #a855f7;padding:5px 10px;font-weight:bold;cursor:pointer;">◀ НАЗАД</button>
      <span id="ach-page-lbl" style="font-size:11.5px;font-weight:bold;color:#fbbf24;min-width:110px;text-align:center;">СТР. 1 / 10</span>
      <button onclick="achPage++;renderAchList(achCurrentCat)" style="background:#3b0764;color:#fff;border:1px solid #a855f7;padding:5px 10px;font-weight:bold;cursor:pointer;">ВПЕРЁД ▶</button>
    `;
    const grid = document.getElementById('ach-grid');
    grid.parentNode.insertBefore(tools, grid);
  }
  renderAchList(achCurrentCat);
};

renderAchList = function(filterCat, btn = null) {
  achCurrentCat = filterCat;
  if (btn) {
    achPage = 0;
    document.querySelectorAll('#ach-modal .optic-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  }
  let filtered = filterCat === 'ALL' ? all1000Achievements : all1000Achievements.filter(a => a.cat === filterCat);
  if (achSearchQuery) {
    filtered = filtered.filter(a => (a.title + ' ' + a.desc).toLowerCase().includes(achSearchQuery));
  }

  const pageSize = 60;
  const maxPage = Math.max(0, Math.ceil(filtered.length / pageSize) - 1);
  if (achPage > maxPage) achPage = maxPage;

  const pageLbl = document.getElementById('ach-page-lbl');
  if (pageLbl) pageLbl.innerText = `СТР. ${achPage + 1} / ${maxPage + 1} (${filtered.length})`;

  const grid = document.getElementById('ach-grid');
  grid.innerHTML = '';
  const slice = filtered.slice(achPage * pageSize, (achPage + 1) * pageSize);
  const colors = { GOOD: "#10b981", EVIL: "#ef4444", MAD: "#c084fc", IMP: "#fbbf24" };

  slice.forEach(a => {
    const isOpen = unlockedAchs.includes(a.id);
    const card = document.createElement('div');
    card.style.cssText = `background:${isOpen ? '#181626' : '#0e0e14'};border:1px solid ${isOpen ? colors[a.cat] : '#272734'};padding:8px;opacity:${isOpen ? '1' : '0.68'};`;
    card.innerHTML = `<div style="font-size:10.5px;font-weight:900;color:${colors[a.cat]};">${isOpen ? '✔' : '🔒'} ${a.title}</div><div style="font-size:10px;color:#d1d5db;margin-top:3px;">${a.desc}</div>`;
    grid.appendChild(card);
  });
};

// === 1 000 ДОСТИЖЕНИЙ ЗА КОНКРЕТНЫЕ ДЕЙСТВИЯ, ПОСТУПКИ И ИСПЫТАНИЯ ===
all1000Achievements.length = 0;

const coreHandcraftedAchs = [
  { id: "MAD_KILL_SELF", cat: "MAD", title: "УБЕЙ САМОГО СЕБЯ", desc: "Победить своё Истинное Отражение и Искажённую Версию в Зеркале Разума." },
  { id: "MAD_5PHASE_GOD", cat: "MAD", title: "ПОКОРИТЕЛЬ 5-ФАЗНОЙ БЕЗДНЫ", desc: "Уничтожить босса Сингулярности 9 999K за один заход без поражений." },
  { id: "GOOD_PEACE", cat: "GOOD", title: "МИРОТВОРЕЦ БЕЗДНЫ", desc: "Погасить агрессию противника мягким Щитом «Туман» 5 раз подряд." },
  { id: "EVIL_PUPPETEER", cat: "EVIL", title: "СЕРЫЙ КАРДИНАЛ", desc: "Стравить двух спорщиков в Синдикате и выйти сухим из воды." },
  { id: "IMP_ECHO", cat: "IMP", title: "АБСОЛЮТНАЯ ПАМЯТЬ ПРОШЛОГО", desc: "Пройти Эхо-Допрос умной маски, вспомнив прошлый шаг без единой подсказки." },
  { id: "GOOD_HEAL_PAST", cat: "GOOD", title: "ИСЦЕЛИТЕЛЬ ВРЕМЕНИ", desc: "Переписать прошлую ошибку в Квантовой Матрице Времени через чистую победу." },
  { id: "EVIL_SCAM_HUNTER", cat: "EVIL", title: "РЕНТГЕН АФЕРИСТА", desc: "Вскрыть математическую ловушку с процентами до истечения таймера." },
  { id: "MAD_1HP", cat: "MAD", title: "ТАНЦУЮЩИЙ НА ЛЕЗВИИ", desc: "Вырвать победу в раунде, когда твоё Хладнокровие / HP упало ниже 20%." },
  { id: "IMP_NO_MICRO", cat: "IMP", title: "ХИРУРГИЧЕСКАЯ СТАЛЬ", desc: "Пройти уровень в Биометрическом экзамене 9 999 999 IQ с 0 микро-срывов." },
  { id: "GOOD_VOICE", cat: "GOOD", title: "ГОЛОС СТАТУСА", desc: "Отразить атаку голосом в микрофон без единого слова-паразита и оправдания." }
];

all1000Achievements.push(...coreHandcraftedAchs);

const actionTemplates = {
  GOOD: [
    { act: "Погасить вспышку гнева Щитом «Туман» против маски", targets: ["Провокатор", "Бульдозер", "Обвинитель", "Шантажист", "Токсичный Шутник"] },
    { act: "Снять эмоциональное напряжение вопросом «Как?» в диалоге с", targets: ["Назойливым просителем", "Критик-контролёром", "Обиженным молчальником", "Уличным агрессором", "Паникёром"] },
    { act: "Поддержать союзника без упрёков по Эффекту Франклина в локации", targets: ["Психушка №999", "Бункер Судного дня", "Подводная лодка", "Горный приют", "Сектор Карантин-9"] },
    { act: "Исцелить старую уязвимость в Графе Судьбы, применив", targets: ["Эмпатию", "Ярлык на эмоцию", "Сократовский вопрос", "Спокойную паузу", "Мягкий отказ"] },
    { act: "Выполнить живую Полевую миссию в реальной жизни и записать отчёт №", targets: ["1", "5", "10", "15", "25"] }
  ],
  EVIL: [
    { act: "Разбить алиби лжесвидетеля кликом по слову-улике против", targets: ["Оперативника Тени", "Попутчика в поезде", "Ночного сторожа", "Двуличного курьера", "Информатора"] },
    { act: "Взорвать логику манипуляции жёстким Инверсным саботажем против", targets: ["Газлайтера", "Менялы долгов", "Кукловода систем", "Льстеца", "Догматика"] },
    { act: "Просчитать 2-й и 3-й ход взлома правил по Закону Гудхарта в", targets: ["Закрытом архиве", "Аукционе теней", "Серверной ИИ", "Тюремном блоке", "Ложе Ока"] },
    { act: "Вычислить скрытый процентный обман и вписать точное число против", targets: ["Менялы Бездны", "Хозяина казино", "Торговца тени", "Игрока Синдиката", "Финансового провокатора"] },
    { act: "Отразить удар оппонента его же словами (Зеркальный разворот) ×", targets: ["3 раза", "7 раз", "15 раз", "30 раз", "50 раз"] }
  ],
  MAD: [
    { act: "Вписать слово задом наперёд неведущей рукой под сирену:", targets: ["СИНГУЛЯРНОСТЬ", "ХЛАДНОКРОВИЕ", "МАНИПУЛЯЦИЯ", "АРХИТЕКТОР", "ИНВЕРСИЯ"] },
    { act: "Отмотать время назад через Квантовый дешифратор, стерев ошибку против", targets: ["Тёмного Двойника", "Искажённого Себя", "Синдиката двух масок", "Холодного Кукловода", "Режиссёра Бездны"] },
    { act: "Синтезировать редкий артефакт в Дворце памяти из двух трофеев серии №", targets: ["1", "3", "5", "10", "20"] },
    { act: "Одолеть босса, когда твой Разлом Сознания (Мания) превысил", targets: ["75%", "80%", "85%", "90%", "95%"] },
    { act: "Найти при обыске отсека уникальный артефакт класса", targets: ["[Аномалия]", "[Реликвия]", "[Сингулярность]", "[Запретный]", "[999 IQ]"] }
  ],
  IMP: [
    { act: "Удержать одновременно все 5 потоков в Pent-N-Back на глубине", targets: ["2-BACK", "3-BACK", "4-BACK", "5-BACK", "6-BACK"] },
    { act: "Пройти Stroop Overdrive под голосовой саботаж и инверсию кнопок со скоростью", targets: ["< 1.30с", "< 1.15с", "< 1.00с", "< 0.90с", "< 0.85с"] },
    { act: "Закрыть таблицу Шульте 5×5 периферийным зрением без единого микро-срыва за", targets: ["< 25.0с", "< 22.0с", "< 19.5с", "< 17.5с", "< 16.0с"] },
    { act: "Выдать 3 принципиально разных выхода в Дивергентном шторме (оценка LM Studio)", targets: ["8/10", "9/10", "10/10", "3 раза подряд 9+", "5 раз подряд 10/10"] },
    { act: "Прорвать Нейро-Замок Сингулярности, пройдя подряд без единой ошибки", targets: ["5 дуэлей", "10 дуэлей", "15 дуэлей", "25 дуэлей", "50 дуэлей"] }
  ]
};

const catsOrder = ["GOOD", "EVIL", "MAD", "IMP"];
const titlesMap = {
  GOOD: ["Хранитель Баланса", "Щит Союзника", "Мастер Диалога", "Голос Спокойствия", "Целитель Времени"],
  EVIL: ["Охотник на Ложь", "Холодный Арбитр", "Тень Матрицы", "Разрушитель Схем", "Властелин Инверсии"],
  MAD:  ["Ловец Аномалий", "Зеркальный Фантом", "Безумный Алхимик", "Взломщик Времени", "Танцор Хаоса"],
  IMP:  ["Титан Памяти", "Абсолютный Фокус", "Сверхчеловек 999 IQ", "Повелитель Сингулярности", "Невозможный Разум"]
};

let counter = all1000Achievements.length + 1;
let roundIdx = 0;
while (all1000Achievements.length < 1000) {
  const cat = catsOrder[counter % 4];
  const tplGroup = actionTemplates[cat];
  const tpl = tplGroup[roundIdx % tplGroup.length];
  const target = tpl.targets[(Math.floor(roundIdx / tplGroup.length) + counter) % tpl.targets.length];
  const titleBase = titlesMap[cat][counter % 5];
  const rankNum = Math.ceil(counter / 20);

  all1000Achievements.push({
    id: `ACT_${counter}`,
    cat: cat,
    title: `#${String(counter).padStart(4, '0')} • ${titleBase} [Ранг ${rankNum}]`,
    desc: `${tpl.act} ${target}.`
  });
  counter++;
  roundIdx++;
}

// Привязываем автоматическую разблокировку этих конкретных действий во время игры
const origHitActions = triggerHit;
triggerHit = function(isGood, msg) {
  if (isGood) {
    if (curSc.type === "lie_click") unlockAchievement("ACT_12");
    if (curSc.type === "math_scam") unlockAchievement("EVIL_SCAM_HUNTER");
    if (curSc.type === "reverse") unlockAchievement("ACT_13");
    if (curSc.type === "dual_mask") unlockAchievement("EVIL_PUPPETEER");
    if (st.mania >= 75) unlockAchievement("ACT_27");
    // Открываем следующее сюжетное достижение за конкретное действие
    const nextLocked = all1000Achievements.find(a => !unlockedAchs.includes(a.id) && a.id.startsWith("ACT_"));
    if (nextLocked) unlockAchievement(nextLocked.id);
  }
  origHitActions(isGood, msg);
};

// === БЕЗОПАСНЫЙ ХАРДКОР: СБРАСЫВАЕТСЯ ТОЛЬКО СЕРИЯ ЗАБЕГА, ВЕСЬ ПРОГРЕСС НЕПРИКОСНОВЕНЕН ===
let hellStreak = 0;

const prevHitHellSafe = triggerHit;
triggerHit = function(isGood, msg) {
  if (ironmanActive) {
    if (isGood) {
      hellStreak++;
      const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 250;
      localStorage.setItem('singularity_iq_bonus', curSIQ);
      const cursedItem = generateUnique10kItem("quantum");
      cursedItem.name = "☠ " + cursedItem.name.replace(/^[^\s]+\s/, "");
      st.inv.push(cursedItem);
      unlockAchievement("MAD_1HP");
      st.level = Math.min(666, st.level + 1);
      st.door = Math.min(1000, st.door + 1);
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = `<span style="color:#10b981;font-weight:900;">☠ СЕРИЯ ВЫЖИВАНИЯ: ${hellStreak} ПОДРЯД! +250 S-IQ и Проклятый артефакт!</span>`;
      setTimeout(() => loadNextScene(), 1400);
      return;
    } else {
      const brokenStreak = hellStreak;
      hellStreak = 0;
      st.hp = 1;
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = `<span style="color:#ef4444;font-weight:900;">☠ СЕРИЯ ХАРДКОРА ОБОРВАЛАСЬ (Было: ${brokenStreak} побед подряд). Основной уровень и предметы сохранены!</span>`;
      setTimeout(() => loadNextScene(), 1600);
      return;
    }
  }
  prevHitHellSafe(isGood, msg);
};

// === КВАНТОВАЯ ЗАЩИТА СИНГУЛЯРНОСТИ 9999 (ЖЕЛЕЗОБЕТОННЫЙ СЕЙФ ПРОГРЕССА) ===
let highWaterMark = JSON.parse(localStorage.getItem('quantum_hwm_9999') || 'null') || {
  level: st.level || 1,
  door: st.door || 1,
  lat: st.lat || 75,
  calc: st.calc || 84,
  lie: st.lie || 80,
  scam: st.scam || 82,
  siqBonus: Number(localStorage.getItem('singularity_iq_bonus') || 0)
};

function enforceQuantumNoRollback() {
  // Гарантия: ни один показатель, уровень или дверь НИКОГДА не уменьшатся
  if (st.level < highWaterMark.level) st.level = highWaterMark.level;
  if (st.door  < highWaterMark.door)  st.door  = highWaterMark.door;
  if (st.lat   < highWaterMark.lat)   st.lat   = highWaterMark.lat;
  if (st.calc  < highWaterMark.calc)  st.calc  = highWaterMark.calc;
  if (st.lie   < highWaterMark.lie)   st.lie   = highWaterMark.lie;
  if (st.scam  < highWaterMark.scam)  st.scam  = highWaterMark.scam;

  const curBonus = Number(localStorage.getItem('singularity_iq_bonus') || 0);
  if (curBonus < highWaterMark.siqBonus) {
    localStorage.setItem('singularity_iq_bonus', highWaterMark.siqBonus);
  }

  // Обновляем верхнюю планку (High-Water Mark)
  highWaterMark.level = Math.max(highWaterMark.level, st.level);
  highWaterMark.door  = Math.max(highWaterMark.door, st.door);
  highWaterMark.lat   = Math.max(highWaterMark.lat, st.lat);
  highWaterMark.calc  = Math.max(highWaterMark.calc, st.calc);
  highWaterMark.lie   = Math.max(highWaterMark.lie, st.lie);
  highWaterMark.scam  = Math.max(highWaterMark.scam, st.scam);
  highWaterMark.siqBonus = Math.max(highWaterMark.siqBonus, Number(localStorage.getItem('singularity_iq_bonus') || 0));

  localStorage.setItem('quantum_hwm_9999', JSON.stringify(highWaterMark));
}

// Перехватываем функцию сохранения: пишем сразу в 3 независимые ячейки памяти
const origSaveStVault = saveSt;
saveSt = function() {
  enforceQuantumNoRollback();
  const payload = JSON.stringify(st);
  localStorage.setItem('psych_50funcs_v5', payload);
  localStorage.setItem('quantum_vault_mirror_A', payload);
  localStorage.setItem('quantum_vault_mirror_B', payload);
};

// Авто-восстановление из зеркала, если основное хранилище было пустым
(function autoHealFromMirror() {
  const mainRaw = localStorage.getItem('psych_50funcs_v5');
  const mirA = localStorage.getItem('quantum_vault_mirror_A');
  const mirB = localStorage.getItem('quantum_vault_mirror_B');
  if (!mainRaw && (mirA || mirB)) {
    const recovered = JSON.parse(mirA || mirB);
    Object.assign(st, recovered);
    saveSt();
  }
  enforceQuantumNoRollback();
  updateUI();
})();

// Экспорт полного Квантового Сейва на жёсткий диск (.JSON)
function exportQuantumVault() {
  enforceQuantumNoRollback();
  const fullDump = {
    version: "QUANTUM_VAULT_9999",
    date: new Date().toISOString(),
    st: st,
    highWaterMark: highWaterMark,
    unlockedAchs: typeof unlockedAchs !== 'undefined' ? unlockedAchs : [],
    timelineEvents: typeof timelineEvents !== 'undefined' ? timelineEvents : [],
    singularityBonus: Number(localStorage.getItem('singularity_iq_bonus') || 0),
    stroopBest: Number(localStorage.getItem('stroop_overdrive_best') || 0),
    pentData: JSON.parse(localStorage.getItem('pent_singularity_999k') || '{}'),
    examData: JSON.parse(localStorage.getItem('singularity_9999999') || '{}'),
    siqLog: JSON.parse(localStorage.getItem('siq_30day_log') || '[]')
  };
  const blob = new Blob([JSON.stringify(fullDump, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `QUANTUM_VAULT_9999_LVL_${st.level}.json`;
  a.click();
}

// Импорт Квантового Сейва из файла
function importQuantumVault(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.st) Object.assign(st, data.st);
      if (data.highWaterMark) Object.assign(highWaterMark, data.highWaterMark);
      if (data.unlockedAchs) localStorage.setItem('unlocked_achs_1000', JSON.stringify(data.unlockedAchs));
      if (data.timelineEvents) localStorage.setItem('chrono_timeline_1m', JSON.stringify(data.timelineEvents));
      if (data.singularityBonus) localStorage.setItem('singularity_iq_bonus', data.singularityBonus);
      if (data.stroopBest) localStorage.setItem('stroop_overdrive_best', data.stroopBest);
      if (data.pentData) localStorage.setItem('pent_singularity_999k', JSON.stringify(data.pentData));
      if (data.examData) localStorage.setItem('singularity_9999999', JSON.stringify(data.examData));
      if (data.siqLog) localStorage.setItem('siq_30day_log', JSON.stringify(data.siqLog));
      saveSt();
      alert("✔ КВАНТОВЫЙ СЕЙФ 9999 УСПЕШНО ВОССТАНОВЛЕН! Перезагружаю терминал...");
      location.reload();
    } catch (err) {
      alert("✘ Ошибка чтения файла сейфа!");
    }
  };
  reader.readAsText(file);
}

// Страховочное авто-сохранение каждые 5 секунд
setInterval(saveSt, 5000);

function loadInjectedScene() {
  const raw = localStorage.getItem('injected_million_scene');
  if (!raw) return;
  const sc = JSON.parse(raw);
  if (!gameStarted) { document.getElementById('start-screen').style.display = 'none'; gameStarted = true; isPaused = false; }
  curSc = { type: "standard", optic: "lat", blockTitle: "КВАНТОВЫЙ ГЕНЕРАТОР 1 000 000+ СЮЖЕТОВ", name: "УНИКАЛЬНАЯ СИТУАЦИЯ ИЗ ЖИЗНИ", boss: sc.boss, story: sc.story, quote: sc.quote, best: sc.best || [2, 3] };
  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerText = curSc.quote;
  timeLeft = 60; readingPause = true;
  updateUI();
}

// === ГЛОБАЛЬНЫЙ ЗАМОК СИНГУЛЯРНОСТИ 94e939e94 (ПРОВЕРКА ДОПУСКА ПО НАУКЕ И ЭКЗАМЕНУ) ===
const origHitSciGate = triggerHit;
triggerHit = function(isGood, msg) {
  origHitSciGate(isGood, msg);
  if (isGood && st.level > 1 && st.level % 25 === 0) {
    const reqSciLvl = Math.min(10, Math.floor(st.level / 25) + 1);
    const curSciLvl = Number(localStorage.getItem('sci_unlocked_lvl_94e') || 1);
    if (curSciLvl < reqSciLvl) {
      st.level--; st.door--;
      saveSt(); updateUI();
      alert(`🔒 ЗАМОК СИНГУЛЯРНОСТИ 94e939e94 (РУБЕЖ УР.${st.level + 1})!\n\nСистема не пускает дальше: для прорыва требуется Уровень допуска ≥ ${reqSciLvl} в модуле «⚛️ 14. МАТ. И ФИЗИКА» (у тебя сейчас: ${curSciLvl}).\nОткрой Модуль #14 и сдай зачёт 5/5 без ошибок!`);
    }
  }
};

// === ТРОЙНОЙ СИНТЕЗ ОМЕГА 3X (ЗАЗЕРКАЛЬЕ + НАУКА + ТАКТИКА) ===
let tripleStep = 0;

function launchTripleSynthesis3X() {
  if (!gameStarted) {
    document.getElementById('start-screen').style.display = 'none';
    gameStarted = true;
    isPaused = false;
  }
  tripleStep = 1;
  st.bossHp = 150;
  timeLeft = 45;
  readingPause = false;

  curSc = {
    type: "triple_omega_3x",
    optic: "inv",
    blockTitle: "ТРОЙНОЙ СИНТЕЗ ОМЕГА 3X // ВЕКТОР 1/3: ЗАЗЕРКАЛЬЕ",
    name: "ПЕРЕВЁРНУТЫЙ КЛЮЧ ПРОСТРАНСТВА",
    boss: "АРХИТЕКТОР 10-ГО ИЗМЕРЕНИЯ [ЭТАП 1: ЗЕРКАЛО]",
    story: "ВЕКТОР 1 ИЗ 3 (ПРОСТРАНСТВЕННЫЙ РАЗУМ): Прочитай фразу, перевёрнутую на 180°, и впиши её нормальным текстом в строку снизу!",
    quote: '<div style="transform:rotate(180deg);text-align:center;font-size:18px;font-weight:900;color:#fbbf24;padding:8px;">ПАУЗА И ВОПРОС КАК ЛОМАЮТ ДАВЛЕНИЕ</div>',
    best: [],
    briefing: "ТРОЙНОЙ СИНТЕЗ 3X: Сначала декодируй перевёрнутый текст, затем реши физико-математический расчёт, а в финале нанеси тактический удар!",
    example: "ПАУЗА И ВОПРОС КАК ЛОМАЮТ ДАВЛЕНИЕ"
  };

  renderTripleScreen('<span style="color:#e879f9;font-weight:bold;">🌌 ВЕКТОР 1/3: Впиши расшифрованную фразу в строку снизу!</span>');
}

function renderTripleScreen(fbHtml) {
  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerHTML = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = fbHtml;
  updateUI();
}

const prevSendTriple = sendCustomReply;
sendCustomReply = async function() {
  if (curSc && curSc.type === "triple_omega_3x") {
    const inp = document.getElementById('player-text');
    const txt = inp.value.trim();
    if (!txt) return;
    inp.value = '';

    if (tripleStep === 1) {
      const clean = txt.toUpperCase().replace(/Ё/g, 'Е');
      if (clean === "ПАУЗА И ВОПРОС КАК ЛОМАЮТ ДАВЛЕНИЕ") {
        tripleStep = 2; st.bossHp = 100; timeLeft = 35;
        curSc.blockTitle = "ТРОЙНОЙ СИНТЕЗ ОМЕГА 3X // ВЕКТОР 2/3: НАУКА И РАСЧЁТ";
        curSc.name = "ФИЗИКО-МАТЕМАТИЧЕСКИЙ ФИЛЬТР";
        curSc.boss = "АРХИТЕКТОР 10-ГО ИЗМЕРЕНИЯ [ЭТАП 2: ФОРМУЛА]";
        curSc.story = "ВЕКТОР 2 ИЗ 3 (НАУЧНЫЙ РАСЧЁТ): Скорость машины выросла в 3 раза (с 30 до 90 км/ч). Во сколько раз увеличится её тормозной путь (зависимость от v²)? Впиши одно число в строку снизу!";
        curSc.quote = "«Проверь свою интуицию законами физики: v² не обманешь!»";
        renderTripleScreen('<span style="color:#38bdf8;font-weight:bold;">✔ ВЕКТОР 1 ПРОЙДЕН! Впиши число для Вектора 2 в строку снизу!</span>');
      } else {
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#ef4444;">✘ Неточное чтение! Перечитай перевёрнутую строку: «ПАУЗА И ВОПРОС КАК ЛОМАЮТ ДАВЛЕНИЕ».</span>';
      }
      return;
    }

    if (tripleStep === 2) {
      if (txt === "9") {
        tripleStep = 3; st.bossHp = 50; timeLeft = 35;
        curSc.blockTitle = "ТРОЙНОЙ СИНТЕЗ ОМЕГА 3X // ВЕКТОР 3/3: ТАКТИЧЕСКИЙ СИНТЕЗ";
        curSc.name = "ПАРАДОКС В РЕАЛЬНОЙ ЖИЗНИ";
        curSc.boss = "АРХИТЕКТОР 10-ГО ИЗМЕРЕНИЯ [ФИНАЛ: СИНТЕЗ]";
        curSc.story = "ВЕКТОР 3 ИЗ 3 (ЖИВАЯ ПСИХОЛОГИЯ): Собеседник давит на тебя при всех: «Ты что, самый умный тут?!» Выбери карточку Вопрос «Как?» или Щит «Туман» снизу!";
        curSc.quote = "«Решай прямо сейчас или признай, что ты проиграл!»";
        curSc.best = [2, 3];
        renderTripleScreen('<span style="color:#fbbf24;font-weight:bold;">✔ ВЕКТОР 2 ПРОЙДЕН (3² = 9)! Нанеси финальный тактический удар карточкой снизу!</span>');
      } else {
        document.getElementById('analysis-feedback').innerHTML = '<span style="color:#ef4444;">✘ Ошибка в формуле (E = mv²/2): при росте скорости в 3 раза путь растёт в 3² = 9 раз!</span>';
      }
      return;
    }
  }
  await prevSendTriple();
};

const prevHitTriple = triggerHit;
triggerHit = function(isGood, msg) {
  if (curSc && curSc.type === "triple_omega_3x" && tripleStep === 3) {
    if (isGood) {
      tripleStep = 0; st.bossHp = 0;
      st.hp = 100;
      const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 600;
      localStorage.setItem('singularity_iq_bonus', curSIQ);
      if (typeof generateUnique10kItem === 'function') {
        const relic = generateUnique10kItem("quantum");
        st.inv.push(relic);
      }
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#10b981;font-weight:900;">👑 ТРОЙНОЙ СИНТЕЗ ОМЕГА 3X ЗАВЕРШЁН! +600 S-IQ • Уникальный артефакт добавлен в инвентарь!</span>';
      setTimeout(() => loadNextScene(), 2500);
      return;
    }
  }
  prevHitTriple(isGood, msg);
};

// === ДЕРЕВО МАСОК 999 IQ + ДВУХЪЯДЕРНЫЙ БОСС «БИПОЛЯР» + ПРИСПЕШНИКИ ===
const maskHierarchyTree = [
  {
    id: "BIPOLAR_2CORE",
    boss: "🎭 БИПОЛЯР [2 ЯДРА: ЭЙФОРИЯ ↔ БЕЗДНА]",
    tier: "ВЕРХОВНЫЙ БОСС (2 ЯДРА)",
    color: "#e879f9",
    mechanic: "Ядро 1 (Мания): засыпает лестью и зовёт в авантюру. Ядро 2 (Бездна): резко обесценивает и давит виной. Переключается каждый ход!",
    counter: "Не верить лести в Ядре 1 и не брать вину в Ядре 2 — держать Щит «Туман» и Вопрос «Как?».",
    minions: ["Приспешник 1: Льстец-Сирена (усыпляет комплиментами)", "Приспешник 2: Плакальщик-Паразит (давит на жалость)"]
  },
  {
    id: "META_CARDINAL",
    boss: "🕸️ МЕТА-КАРДИНАЛ [ТКАЧ ДВОЙНЫХ СВЯЗОК]",
    tier: "ВЕРХОВНЫЙ БОСС (РАЗУМ)",
    color: "#ef4444",
    mechanic: "Создаёт ловушку «Дамбл-байнд», где и «Да», и «Нет» ведут к проигрышу.",
    counter: "Взлом самой рамки вопроса через Инверсный саботаж.",
    minions: ["Приспешник 1: Стрелочник (переводит тему на твоё прошлое)", "Приспешник 2: Шут-Обесцениватель («Я просто пошутил!»)"]
  },
  {
    id: "CHRONO_EATER",
    boss: "⏳ ХРОНО-ПОЖИРАТЕЛЬ [ВОР ВРЕМЕНИ]",
    tier: "БОСС ВРЕМЕНИ",
    color: "#38bdf8",
    mechanic: "Забалтывает деталями, сжигает таймер и вызывает информационное истощение.",
    counter: "Жёсткий возврат к сути за 10 секунд вопросом «Как?».",
    minions: ["Приспешник 1: Болтун-Туман (заливает водой)", "Приспешник 2: Паникёр-Сирена (кричит «Срочно!» без фактов)"]
  },
  {
    id: "ECHO_CHAMELEON",
    boss: "🪞 ЭХО-ХАМЕЛЕОН [ПОХИТИТЕЛЬ АРГУМЕНТОВ]",
    tier: "БОСС-ЗЕРКАЛО",
    color: "#10b981",
    mechanic: "Копирует твой стиль и возвращает твои же слова с искажённым смыслом.",
    counter: "Смена оптики ума и неожиданное согласие через Щит «Туман».",
    minions: ["Приспешник 1: Пересмешник (искажает интонацию)", "Приспешник 2: Крючкотвор (цепляется к одному слову)"]
  }
];

function openMaskTreeModal() {
  const box = document.getElementById('mask-tree-content');
  box.innerHTML = '';
  maskHierarchyTree.forEach(node => {
    const card = document.createElement('div');
    card.style.cssText = `background:#12111c;border:1px solid ${node.color};padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;`;
    card.innerHTML = `
      <div>
        <div style="font-size:10px;font-weight:900;color:${node.color};letter-spacing:0.6px;">${node.tier}</div>
        <div style="font-size:14.5px;font-weight:900;color:#fff;margin:3px 0 6px 0;">${node.boss}</div>
        <div style="font-size:12px;color:#e2e8f0;line-height:1.45;margin-bottom:6px;"><b>Механика:</b> ${node.mechanic}</div>
        <div style="font-size:11.5px;color:#6ee7b7;margin-bottom:8px;"><b>Контр-приём:</b> ${node.counter}</div>
        <div style="background:#0a0910;border-left:3px solid ${node.color};padding:6px 8px;font-size:11px;color:#cbd5e1;">
          <b>Ветка приспешников:</b><br>• ${node.minions[0]}<br>• ${node.minions[1]}
        </div>
      </div>
      <button onclick="document.getElementById('mask-tree-modal').style.display='none';summonCustomArchetypeBoss('${node.id}')" style="width:100%;padding:9px;background:#991b1b;border:1px solid #ef4444;color:#fff;font-weight:900;cursor:pointer;font-size:11.5px;">⚔️ ВЫЗВАТЬ НА АРЕНУ</button>
    `;
    box.appendChild(card);
  });
  document.getElementById('mask-tree-modal').style.display = 'flex';
}

let bipolarCorePhase = 0;

function summonCustomArchetypeBoss(bossId) {
  if (!gameStarted) {
    document.getElementById('start-screen').style.display = 'none';
    gameStarted = true;
    isPaused = false;
  }

  if (bossId === "BIPOLAR_2CORE") {
    bipolarCorePhase = 1;
    st.bossHp = 100;
    timeLeft = 45;
    curSc = {
      type: "bipolar_2core_boss",
      optic: "emp",
      blockTitle: "ДЕРЕВО БОССОВ // БИПОЛЯР [ЯДРО 1/2: МАНИЯ И ЭЙФОРИЯ]",
      name: "ВСПЫШКА ОБОЖАНИЯ И АВАНТЮРЫ",
      boss: "🎭 БИПОЛЯР [ЯДРО 1: ЭЙФОРИЯ]",
      story: "АКТИВНО ЯДРО №1 (ЭЙФОРИЯ): Противник сияет восторгом, называет тебя гением и тянет в рискованную сделку без проверки фактов. Не поддайся на лесть!",
      quote: "«Ты единственный, кто меня понимает! Мы с тобой перевернём мир — просто вложись прямо сейчас, не думая о мелочах!»",
      best: [2, 3],
      briefing: "БИПОЛЯР (Ядро 1): Лесть и искусственный восторг призваны отключить твой расчёт. Охлади пыл вопросом «Как?» или Щитом «Туман».",
      example: "«Приятно слышать, но давай отделим эмоции от расчёта: как именно это будет работать на цифрах?»"
    };
  } else if (bossId === "META_CARDINAL") {
    curSc = {
      type: "standard", optic: "inv",
      blockTitle: "ДЕРЕВО БОССОВ // МЕТА-КАРДИНАЛ",
      name: "ДВОЙНАЯ СВЯЗКА (ДАМБЛ-БАЙНД)",
      boss: "🕸️ МЕТА-КАРДИНАЛ [ТКАЧ ДВОЙНЫХ СВЯЗОК]",
      story: "Мета-Кардинал ставит капкан: если ты согласишься — признаешь слабость; если откажешься — он выставит тебя агрессором. Сломай саму рамку вопроса!",
      quote: "«Если ты промолчишь — значит, ты согласен, что виноват. А если начнёшь спорить — докажешь, что у тебя сдают нервы!»",
      best: [1, 2],
      briefing: "МЕТА-КАРДИНАЛ: Выйди на мета-уровень — назови вслух саму ловушку, которую он расставил.",
      example: "«Интересная попытка сделать любой мой ответ проигрышным. Зачем тебе ставить условие именно так?»"
    };
  } else if (bossId === "CHRONO_EATER") {
    curSc = {
      type: "standard", optic: "calc",
      blockTitle: "ДЕРЕВО БОССОВ // ХРОНО-ПОЖИРАТЕЛЬ",
      name: "ВОР ВРЕМЕНИ И КОНЦЕНТРАЦИИ",
      boss: "⏳ ХРОНО-ПОЖИРАТЕЛЬ [ВОР ВРЕМЕНИ]",
      story: "Субъект заваливает тебя потоком пустых оправданий и старых обид, пытаясь сжечь твоё время и внимание.",
      quote: "«Понимаешь, ещё три года назад в четверг пошёл дождь, и тогда мой знакомый сказал, что вообще-то всё неоднозначно...»",
      best: [2],
      briefing: "ХРОНО-ПОЖИРАТЕЛЬ: Останови поток воды одним точным вопросом, возвращающим к сути.",
      example: "«Я услышал предысторию. Как это отвечает на наш главный вопрос здесь и сейчас?»"
    };
  } else {
    curSc = {
      type: "standard", optic: "emp",
      blockTitle: "ДЕРЕВО БОССОВ // ЭХО-ХАМЕЛЕОН",
      name: "ПЕРЕВЁРТЫШ АРГУМЕНТОВ",
      boss: "🪞 ЭХО-ХАМЕЛЕОН [ПОХИТИТЕЛЬ АРГУМЕНТОВ]",
      story: "Хамелеон перехватывает твою логику и возвращает её тебе с ядовитой подменой смысла.",
      quote: "«Ага, значит по твоей же логике выходит, что ты сам себе противоречишь!»",
      best: [3],
      briefing: "ЭХО-ХАМЕЛЕОН: Погаси перевёртыш мягким Щитом «Туман», не втягиваясь в доказывание.",
      example: "«Возможно, со стороны это действительно кажется противоречием. Тем не менее моя позиция остаётся прежней.»"
    };
  }

  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerText = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = `<span style="color:#fbbf24;font-weight:bold;">⚔️ БОСС ИЗ ДЕРЕВА МАСОК ВЫЗВАН НА АРЕНУ!</span>`;
  updateUI();
}

// Переключение Биполяра с Ядра 1 (Эйфория) на Ядро 2 (Бездна/Вина)
const prevHitBipolar = triggerHit;
triggerHit = function(isGood, msg) {
  if (curSc && curSc.type === "bipolar_2core_boss") {
    if (isGood && bipolarCorePhase === 1) {
      bipolarCorePhase = 2;
      st.bossHp = 50;
      timeLeft = 40;
      curSc.blockTitle = "ДЕРЕВО БОССОВ // БИПОЛЯР [ЯДРО 2/2: БЕЗДНА И ВИНА]";
      curSc.name = "РЕЗКИЙ СБРОС В МРАК И ОБВИНЕНИЯ";
      curSc.boss = "🎭 БИПОЛЯР [ЯДРО 2: БЕЗДНА]";
      curSc.story = "⚠️ ПЕРЕКЛЮЧЕНИЕ ЯДРА! Восторг мгновенно сменился ледяной злостью и давлением на чувство вины: Биполяр пытается сломать тебя контрастом!";
      curSc.quote = "«Я так и знал, что ты бездушный эгоист! Зря я вообще тебе верил, теперь всё разрушено из-за тебя!»";
      curSc.best = [2, 3];
      document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
      document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
      document.getElementById('situation-story').innerText = curSc.story;
      document.getElementById('boss-direct-speech').innerHTML = `<span style="color:#ef4444;">${curSc.quote}</span>`;
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#e879f9;font-weight:900;">🎭 ЯДРО 1 ПРОБИТО! БИПОЛЯР ПЕРЕКЛЮЧИЛСЯ В ЯДРО №2 (БЕЗДНА) — НЕ ПОДДАЙСЯ НА ЧУВСТВО ВИНЫ!</span>';
      updateUI();
      return;
    } else if (isGood && bipolarCorePhase === 2) {
      bipolarCorePhase = 0;
      st.bossHp = 0;
      const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 500;
      localStorage.setItem('singularity_iq_bonus', curSIQ);
      saveSt(); updateUI();
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#10b981;font-weight:900;">🏆 ОБА ЯДРА БИПОЛЯРА ОБЕЗВРЕЖЕНЫ! +500 S-IQ • Ты удержал баланс между Эйфорией и Бездной!</span>';
      setTimeout(() => loadNextScene(), 2500);
      return;
    }
  }
  prevHitBipolar(isGood, msg);
};
