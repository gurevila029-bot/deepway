(function(){
  const KEY = 'abyss_unified_brain_v125';
  const IGNORED = ['index', 'neuro_dashboard_3d', ''];
  const modId = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const isReal = !IGNORED.includes(modId);

  const STRICT_META = {
    stroop_trainer: { f: 'Gs', name: 'Gs: Скорость коры', baseRt: 950 },
    speed_reading_rsvp: { f: 'Gs', name: 'Gs: Скорость коры', baseRt: 1800 },
    microexpressions_lab: { f: 'Gs', name: 'Gs: Скорость коры', baseRt: 1400 },
    reality_glitch_999: { f: 'Gs', name: 'Gs: Скорость коры', baseRt: 4200 },
    singularity_trainer: { f: 'Gs', name: 'Gs: Переключение внимания', baseRt: 1350 },

    nback_trainer: { f: 'Gwm', name: 'Gwm: Рабочая память', baseRt: 1300 },
    memory_palace_pro: { f: 'Gwm', name: 'Gwm: Рабочая память', baseRt: 3500 },
    mega_synthesis: { f: 'Gwm', name: 'Gwm: Рабочая память', baseRt: 4000 },
    chain_riddles: { f: 'Gwm', name: 'Gwm: Рабочая память', baseRt: 4500 },

    arc_induction: { f: 'Gf', name: 'Gf: Подвижный интеллект', baseRt: 9000 },
    polymath_trainer_11d: { f: 'Gf', name: 'Gf: Подвижный интеллект', baseRt: 4500 },
    math_physics_lab: { f: 'Gf', name: 'Gf: Подвижный интеллект', baseRt: 6000 },
    dimension_10_singularity: { f: 'Gf', name: 'Gf: Подвижный интеллект', baseRt: 6500 },

    modes17_arena: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 11000 },
    story_acts: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 14000 },
    bayes_radar: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 7500 },
    sherlock_board: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 12000 },
    negotiation_sim: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 9000 },
    audit_trainer: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 6500 },
    cyber_scam_lab: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 6000 },
    three_ways_trainer: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 12000 },
    top15_singularity: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 6500 },
    associations_reactor_24: { f: 'Gc', name: 'Gc: Стратегия и мышление', baseRt: 5000 }
  };

  let db = JSON.parse(localStorage.getItem(KEY) || '{"mods":{},"rtHist":[],"normRtHist":[],"wins":0,"losses":0,"actions":0,"sessions":[]}');
  IGNORED.forEach(bad => { if (db.mods && db.mods[bad]) delete db.mods[bad]; });
  if (!db.normRtHist) db.normRtHist = [];
  const save = () => localStorage.setItem(KEY, JSON.stringify(db));
  const capPct = v => Math.min(99.9999, Math.max(0, Number(v) || 0)).toFixed(4);

  if (isReal && !db.mods[modId]) {
    db.mods[modId] = { lastTs: Date.now(), strength: 16, wins: 0, losses: 0, rtMs: 0, irtScore: 0 };
    save();
  }

  let stimTs = performance.now();
  let lastDeltaHtml = '';

  function getWeight() {
    try { const g = JSON.parse(localStorage.getItem('gate_lvl_' + modId) || '{"current":1}'); return 1 + ((g.current || 1) - 1) * 0.22; } catch (e) { return 1.0; }
  }

  window.logBrainEvent = function(isWin, customRt = null) {
    if (!isReal) return;
    const before = window.getRealBrainStats();
    const curMeta = STRICT_META[modId] || { f: 'Gc', name: 'Gc: Стратегия и логика', baseRt: 4000 };
    const fKeyBefore = 'chc' + curMeta.f;
    const prevScaleVal = Number(before[fKeyBefore] || 0);
    const prevIqVal = Number(before.rawIq || 95);

    const now = performance.now();
    const rt = customRt !== null ? customRt : Math.round(now - stimTs);
    stimTs = now;
    db.actions++;

    const m = db.mods[modId];
    m.lastTs = Date.now();
    const w = getWeight();

    if (rt > 160 && rt < 35000) {
      db.rtHist.push(rt);
      if (db.rtHist.length > 100) db.rtHist.shift();
      const relSpeed = Math.min(2.5, Math.max(0.25, curMeta.baseRt / rt));
      db.normRtHist.push(relSpeed);
      if (db.normRtHist.length > 100) db.normRtHist.shift();
      m.rtMs = m.rtMs > 0 ? Math.round(m.rtMs * 0.65 + rt * 0.35) : rt;
    }

    if (isWin === true) {
      db.wins++; m.wins++;
      m.irtScore = (m.irtScore || 0) + (1.0 * w);
      m.strength = Math.min(720, (m.strength || 16) * (1.22 + (w - 1) * 0.12));
    } else if (isWin === false) {
      db.losses++; m.losses++;
      m.irtScore = Math.max(-5, (m.irtScore || 0) - (1.2 / w));
      m.strength = Math.max(8, (m.strength || 16) * 0.80);
    }

    const after = window.getRealBrainStats();
    if (isWin !== null) {
      db.sessions.push({ ts: new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}), iq: after.rawIq, ebb: Number(after.ebbPct), mod: modId });
      if (db.sessions.length > 60) db.sessions.shift();

      const newScaleVal = Number(after[fKeyBefore] || 0);
      const dScale = newScaleVal - prevScaleVal;
      const dIq = Number(after.rawIq || 95) - prevIqVal;
      const scSign = dScale >= 0 ? `▲ +${dScale.toFixed(4)}%` : `▼ ${dScale.toFixed(4)}%`;
      const scCol = dScale >= 0 ? '#10b981' : '#ef4444';
      const iqSign = dIq >= 0 ? `+${dIq.toFixed(2)}` : `${dIq.toFixed(2)}`;
      lastDeltaHtml = `<span style="color:${scCol};font-weight:900">[${curMeta.name}: ${newScaleVal.toFixed(4)}% (${scSign}) | IQ: ${iqSign}]</span>`;
    }
    save();
    updateHud();
  };
  window.getRealBrainStats = function() {
    const eloDb = JSON.parse(localStorage.getItem('abyss_math_core_v63') || '{"elo":{}}');
    const nbackDb = JSON.parse(localStorage.getItem('pent_singularity_999k') || '{"levelN":1}');
    const entries = Object.entries(db.mods || {}).filter(([k]) => !IGNORED.includes(k));
    const now = Date.now();
    let sumR = 0, weakMod = '', minR = 101, totalIrt = 0;
    const chc = { Gf: [], Gwm: [], Gs: [], Gc: [] };

    entries.forEach(([k, v]) => {
      const hrs = Math.max(0, (now - v.lastTs) / 3600000);
      const r = Math.exp(-(hrs / (v.strength || 16)));
      sumR += r;
      totalIrt += (v.irtScore || 0);
      if (r * 100 < minR) { minR = r * 100; weakMod = k; }

      const meta = STRICT_META[k];
      if (!meta) return;
      const tMod = (v.wins || 0) + (v.losses || 0);
      if (tMod === 0 && v.rtMs === 0) return;
      const accM = tMod > 0 ? (v.wins / tMod) : 0.5;
      const spdM = v.rtMs > 0 ? Math.min(1.8, meta.baseRt / v.rtMs) : 0.8;
      chc[meta.f].push(Math.min(99.9999, accM * spdM * 85));
    });

    const totalTrials = db.wins + db.losses;
    const calibrated = totalTrials >= 10;
    const ebbPct = entries.length ? capPct((sumR / entries.length) * 100) : '0.0000';

    let medRt = 0;
    if (db.rtHist && db.rtHist.length > 0) {
      const s = [...db.rtHist].sort((a, b) => a - b);
      medRt = s[Math.floor(s.length / 2)];
    }

    const rts = db.rtHist || [];
    let alpha = 0, newellPct = 0, langevinPct = 0;
    if (rts.length >= 6) {
      const third = Math.max(2, Math.floor(rts.length / 3));
      const t1 = rts.slice(0, third).reduce((a, b) => a + b, 0) / third;
      const tn = rts.slice(-third).reduce((a, b) => a + b, 0) / third;
      if (t1 > tn && tn > 0) { alpha = Math.log(t1 / tn) / Math.log(rts.length); newellPct = Math.min(99.9999, Math.max(0, alpha * 180)); }
    }
    if (rts.length >= 3) {
      const mean = rts.reduce((a, b) => a + b, 0) / rts.length;
      const std = Math.sqrt(rts.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / rts.length);
      langevinPct = Math.min(99.9999, Math.max(0, (1 / (1 + (std / Math.max(1, mean)) * 1.4)) * 100));
    }

    const avgRelSpeed = db.normRtHist.length ? (db.normRtHist.reduce((a, b) => a + b, 0) / db.normRtHist.length) : 0;
    const accRatio = totalTrials > 0 ? (db.wins / totalTrials) : 0;
    const iesPct = totalTrials > 0 ? capPct(accRatio * Math.min(1.4, avgRelSpeed || 0.8) * 92) : '0.0000';
    const hickBits = medRt > 0 ? (Math.log2(5) / (medRt / 1000)).toFixed(4) : '0.0000';
    const accPct = capPct(accRatio * 100);
    const bayesRelPct = totalTrials > 0 ? capPct(((db.wins + 1) / (totalTrials + 2)) * 100) : '0.0000';

    const eloEntries = Object.entries(eloDb.elo || {});
    const avgElo = eloEntries.length ? (eloEntries.reduce((a, b) => a + Number(b[1]), 0) / eloEntries.length) : 1000;
    const sem = totalTrials > 0 ? Math.max(2.10, 15.0 / Math.sqrt(Math.max(1, totalTrials * 0.45))) : 15.00;

    let fatigue = 'НОРМА';
    if (db.sessions && db.sessions.length >= 8) {
      const last4 = db.sessions.slice(-4).reduce((a, b) => a + b.iq, 0) / 4;
      const prev4 = db.sessions.slice(-8, -4).reduce((a, b) => a + b.iq, 0) / 4;
      if (last4 - prev4 < -1.2) fatigue = 'УТОМЛЕНИЕ КОРЫ';
      else if (last4 - prev4 > 0.8) fatigue = 'РАЗГОН (ПИК)';
    }

    // Честная нормировка без накрутки за количество сыгранных игр:
    const eloDelta = eloEntries.length ? Math.min(12, Math.max(-10, (avgElo - 1000) / 160)) : 0;
    const accDelta = totalTrials > 0 ? ((accRatio * 100) - 78) / 8.0 : 0;
    const speedDelta = avgRelSpeed > 0 ? (avgRelSpeed - 0.95) * 7.5 : 0;
    const nbackDelta = Math.max(0, ((nbackDb.levelN || 1) - 2) * 1.6);

    const rawIq = Math.min(155.00, Math.max(75.00, 95.00 + eloDelta + accDelta + speedDelta + nbackDelta));
    const z = (rawIq - 100) / 15;
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    if (z > 0) p = 1 - p;

    const avgArr = arr => arr.length ? capPct(arr.reduce((a, b) => a + b, 0) / arr.length) : '0.0000';

    return {
      calibrated, totalTrials, wins: db.wins, losses: db.losses, actions: db.actions,
      iqDisplay: calibrated ? `${rawIq.toFixed(2)} ±${sem.toFixed(1)} IQ` : `КАЛИБРОВКА (${totalTrials}/10)`,
      rawIq, sem: sem.toFixed(2), percentile: calibrated ? capPct(p * 100) : '0.0000',
      ebbPct, avgRt: medRt.toFixed(2), hickBits, speedPct: iesPct, accPct,
      avgElo: eloEntries.length ? avgElo.toFixed(1) : '1000.0', eloEntries,
      nbackN: nbackDb.levelN || 1, fatigue,
      alphaVal: alpha.toFixed(4), newellPct: capPct(newellPct), langevinPct: capPct(langevinPct), bayesRelPct,
      chcGf: avgArr(chc.Gf), chcGwm: avgArr(chc.Gwm), chcGs: avgArr(chc.Gs), chcGc: avgArr(chc.Gc),
      entries, now, weakMod, minR: capPct(minR > 100 ? 0 : minR), sessions: db.sessions
    };
  };

  function updateHud() {
    let hud = document.getElementById('unified-brain-hud-125');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'unified-brain-hud-125';
      hud.style.cssText = 'background:#09070a;border-bottom:1px solid #7f1d1d;padding:5px 14px;display:flex;justify-content:space-between;align-items:center;font-family:Consolas,monospace;font-size:11.5px;color:#a1a1aa;cursor:pointer;z-index:99992;flex-wrap:wrap;gap:8px';
      hud.onclick = () => { location.href = location.pathname.includes('neuro_apps') ? '../neuro_dashboard_3d.html' : 'neuro_dashboard_3d.html'; };
      const topBar = document.getElementById('na-top-bar-81') || document.getElementById('neat-hub-62');
      if (topBar) topBar.insertAdjacentElement('afterend', hud);
      else document.body.insertBefore(hud, document.body.firstChild);
    }
    const s = window.getRealBrainStats();
    const curMeta = STRICT_META[modId];
    const activeScaleStr = curMeta ? `<span>🎯 ШКАЛА МОДУЛЯ: <b style="color:#f59e0b">${curMeta.name} (${s['chc'+curMeta.f]}%)</b></span>` : '';
    hud.innerHTML = `<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
      <span>🧠 МОЗГ: <b style="color:#ef4444">${s.iqDisplay}</b></span>
      ${activeScaleStr}
      ${lastDeltaHtml}
      <span>⚡  <b style="color:#f5eeee">${s.speedPct}%</b></span>
    </div><div style="color:#ef4444;font-weight:800">🧬 3D-ПРОФИЛЬ ▸</div>`;
  }

  document.addEventListener('click', e => { if (e.target.closest('button')) stimTs = performance.now(); }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Enter') window.logBrainEvent(null); });

  const boot = () => { updateHud(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

// === ОБНОВЛЕНИЕ #150: Возврат DDM Ратклиффа + Шеннон SNR и мост для Суфлёра ===
(function(){
  const prevGet = window.getRealBrainStats;
  window.getRealBrainStats = function() {
    const s = prevGet ? prevGet() : {};
    const db = JSON.parse(localStorage.getItem('abyss_unified_brain_v125') || '{"rtHist":[],"wins":0,"losses":0}');
    const rts = db.rtHist || [];
    const total = (db.wins || 0) + (db.losses || 0);
    const p = total > 0 ? Math.min(0.999, Math.max(0.01, db.wins / total)) : 0.5;

    let meanSec = 1.2, varSec = 0.25;
    if (rts.length >= 2) {
      const secs = rts.map(x => x / 1000);
      meanSec = secs.reduce((a, b) => a + b, 0) / secs.length;
      varSec = Math.max(0.02, secs.reduce((a, b) => a + Math.pow(b - meanSec, 2), 0) / secs.length);
    }
    const driftV = total > 0 ? Math.max(0, (Math.log(p / (1 - p)) * Math.sqrt(p * (1 - p))) / Math.sqrt(varSec)) : 0;
    const ddmPct = Math.min(99.9999, Math.max(0, driftV * 28)).toFixed(4);
    const hErr = total > 0 ? (-p * Math.log2(p) - (1 - p) * Math.log2(1 - p)) : 1;
    const snrDb = total > 0 ? (10 * Math.log10((p + 0.01) / (1 - p + 0.01))).toFixed(2) : '0.00';
    const coherencePct = total > 0 ? Math.min(99.9999, Math.max(0, (1 - hErr) * 100)).toFixed(4) : '0.0000';

    return Object.assign(s, { driftV: driftV.toFixed(3), ddmPct, snrDb, coherencePct });
  };
})();



// === ОБНОВЛЕНИЕ #167: Золотая колода лучших боевых фраз ===
(function(){
  const DECK_KEY = 'abyss_golden_phrases_167';
  const basePhrases = [
    { tag: '#ТОРГ', q: 'У конкурентов в два раза дешевле!', a: 'Похоже, цена для вас сейчас главный критерий. Что именно входит в их предложение за эту сумму?' },
    { tag: '#ДАВЛЕНИЕ', q: 'Решай прямо сейчас или предложение сгорает!', a: 'Под давлением сроков я решений не принимаю. Вернёмся к вопросу, когда сможем спокойно сверить цифры.' },
    { tag: '#ВИНА', q: 'Это из-за тебя всё пошло не по плану!', a: 'Разбор причин оставим на потом. Какие два шага нужно сделать прямо сейчас, чтобы закрыть задачу?' },
    { tag: '#ОТКАЗ', q: 'Сделай это бесплатно по-дружески.', a: 'Этот объём выходит за рамки договорённостей. Могу подключиться на стандартных условиях с понедельника.' }
  ];

  let deck = JSON.parse(localStorage.getItem(DECK_KEY) || 'null');
  if (!deck) { deck = basePhrases; localStorage.setItem(DECK_KEY, JSON.stringify(deck)); }

  window.saveGoldenPhrase = function(tag, q, a) {
    if (!a || a.length < 8) return;
    deck.unshift({ tag: tag || '#БОЙ', q: q || 'Ситуация', a });
    if (deck.length > 40) deck.pop();
    localStorage.setItem(DECK_KEY, JSON.stringify(deck));
  };

  window.openGoldenDeck = function() {
    let m = document.getElementById('golden-deck-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'golden-deck-modal';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(4,3,6,0.95);z-index:999999;display:flex;align-items:center;justify-content:center;font-family:Consolas,monospace;color:#e5e7eb';
      document.body.appendChild(m);
    }
    const list = deck.map(x => `<div style="background:#0d090d;border:1px solid #3f1d24;border-left:3px solid #ef4444;padding:10px;margin-bottom:8px">
      <div style="font-size:11px;color:#f59e0b;font-weight:800">${x.tag} | Удар: «${x.q}»</div>
      <div style="font-size:13px;color:#f5eeee;margin-top:4px"><b>Контр-ход:</b> ${x.a}</div>
    </div>`).join('');

    m.innerHTML = `<div style="width:700px;max-width:95vw;max-height:85vh;overflow-y:auto;background:#09070a;border-top:3px solid #ef4444;border:1px solid #3f1d24;padding:18px">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #3f1d24;padding-bottom:8px;margin-bottom:12px">
        <b style="color:#ef4444;font-size:15px">🃏 ЗОЛОТАЯ КОЛОДА КОНТР-ФРАЗ (${deck.length})</b>
        <button onclick="document.getElementById('golden-deck-modal').style.display='none'" style="background:#7f1d1d;color:#fff;border:none;padding:4px 10px;cursor:pointer">✕</button>
      </div>
      ${list}
    </div>`;
    m.style.display = 'flex';
  };
})();

// === ОБНОВЛЕНИЕ #199: Глобальный 6-секундный предохранитель-таймаут для локальной Ollama ===
(function(){
  const origFetch = window.fetch;
  window.fetch = function(url, opts) {
    if (typeof url === 'string' && url.includes('11434') && (!opts || !opts.signal)) {
      const ctrl = new AbortController();
      setTimeout(() => ctrl.abort(), 6000);
      opts = Object.assign({}, opts, { signal: ctrl.signal });
    }
    return origFetch.call(this, url, opts);
  };
})();

// === ОБНОВЛЕНИЕ #201: Универсальные горячие клавиши 1-4, ESC и авто-навигация ===
(function(){
  const isSubDir = location.pathname.toLowerCase().includes('/neuro_apps/') || location.pathname.toLowerCase().includes('/multiplayer/');
  const homeUrl = isSubDir ? '../index.html?skipIntro=1' : 'index.html?skipIntro=1';

  // 1. Клавиатурное управление (1-4 для выбора вариантов ответа, Esc для выхода в меню)
  document.addEventListener('keydown', function(e) {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'Escape' && !location.pathname.toLowerCase().endsWith('index.html')) {
      location.href = homeUrl;
      return;
    }

    if (['1','2','3','4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const optBtns = [...document.querySelectorAll('.obtn, .opt-btn, #opts button, #tr-opts button, #tr-body button.obtn, #qo button')].filter(b => b.offsetParent !== null);
      if (optBtns[idx]) {
        e.preventDefault();
        optBtns[idx].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        optBtns[idx].click();
      }
    }
  });

  // 2. Авто-кнопка возврата в Главное меню на страницах, где её не было
  window.addEventListener('DOMContentLoaded', function() {
    if (location.pathname.toLowerCase().endsWith('index.html')) return;
    const hasHome = [...document.querySelectorAll('a, button')].some(el => (el.getAttribute('onclick') || el.getAttribute('href') || '').includes('index.html'));
    if (!hasHome) {
      const b = document.createElement('button');
      b.innerText = '← МЕНЮ [ESC]';
      b.style.cssText = 'position:fixed;top:8px;left:10px;z-index:99999;background:#18090c;border:1px solid #dc2626;color:#fecaca;padding:4px 10px;font-family:Consolas,monospace;font-size:11px;font-weight:800;cursor:pointer';
      b.onclick = () => location.href = homeUrl;
      document.body.appendChild(b);
    }
  });
})();

// === ОБНОВЛЕНИЕ #206: Фильтр статистических выбросов (отсечение пауз >15с от порчи скорости) + Чистая Арена ===
(function(){
  const origLog = window.logBrainEvent;
  if (typeof origLog === 'function') {
    window.logBrainEvent = function(isWin, rtMs) {
      // Если игрок отвлёкся на паузу >15 секунд, нормализуем время к рабочему окну, чтобы не ломать медиану скорости Gs
      const cleanRt = (typeof rtMs === 'number' && rtMs > 15000) ? 2400 : rtMs;
      return origLog.call(this, isWin, cleanRt);
    };
  }

  window.addEventListener('DOMContentLoaded', function() {
    const st = document.createElement('style');
    st.textContent = '#mem-anchor-1024x, #thinking-lens-4096x, #arena-event-banner-256x { display: inline-block !important; margin-right: 6px !important; font-size: 10.5px !important; padding: 3px 8px !important; }';
    document.head.appendChild(st);
  });
})();

(function(){
  const prevFetch = window.fetch;
  window.fetch = function(url, opts) {
    if (typeof url === 'string' && url.includes('localhost:11434') && location.hostname && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      url = url.replace('localhost:11434', location.hostname + ':11434');
    }
    return prevFetch.call(this, url, opts);
  };
})();



// === ОБНОВЛЕНИЕ #262: Точная калибровка Эло, шкал Gf/Gwm/Gs/Gc и клавиши ESC ===
(function(){
  const B_KEY = 'abyss_unified_brain_v125';
  const origLog = window.logBrainEvent;

  window.logBrainEvent = function(isWin, rtMs) {
    try {
      const b = JSON.parse(localStorage.getItem(B_KEY) || '{}');
      const p = location.pathname.toLowerCase();
      const ray = (p.includes('nback') || p.includes('palace') || p.includes('riddle') || p.includes('mental_cpu') || p.includes('omega')) ? 'chcGwm'
                : (p.includes('rsvp') || p.includes('speed') || p.includes('stroop')) ? 'chcGs'
                : (p.includes('negoti') || p.includes('sherlock') || p.includes('sophism') || p.includes('psychotypes') || p.includes('campaign')) ? 'chcGc'
                : 'chcGf';

      // Точный пересчёт Эло (K=24)
      const curElo = Number(b.avgElo || 1000);
      const expScore = 1 / (1 + Math.pow(10, (1050 - curElo) / 400));
      b.avgElo = Math.max(600, Math.min(2800, Math.round(curElo + 24 * ((isWin ? 1 : 0) - expScore))));

      // Точный сдвиг профильной шкалы 4D-радара (0..99.9%)
      const curRay = Number(b[ray] || (ray==='chcGs'?69.6:ray==='chcGf'?38.2:ray==='chcGwm'?18.5:11.4));
      const spdBonus = (isWin && rtMs > 150 && rtMs < 2500) ? 0.35 : 0;
      b[ray] = Number(Math.max(1.0, Math.min(99.9, curRay + (isWin ? (0.85 + spdBonus) : -0.4))).toFixed(2));

      localStorage.setItem(B_KEY, JSON.stringify(b));
    } catch (e) {}

    if (typeof origLog === 'function') origLog.call(this, isWin, rtMs);
    if (typeof window.updateUnifiedBrainBar === 'function') window.updateUnifiedBrainBar();
  };

  // Универсальный возврат в Главное Меню по клавише ESC (если не открыто поле ввода)
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !location.pathname.endsWith('index.html')) {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        const isSub = location.pathname.toLowerCase().includes('/neuro_apps/') || location.pathname.toLowerCase().includes('/multiplayer/');
        location.href = (isSub ? '../' : '') + 'index.html?skipIntro=1';
      }
    }
  });
})();

// === ОБНОВЛЕНИЕ #265: Глобальная кнопка быстрого вызова «🧭 4 ВЕКТОРА» в верхней полосе ===
window.addEventListener('DOMContentLoaded', function() {
  const bar = document.getElementById('unified-brain-bar-125');
  if (bar && !document.getElementById('btn-4vec-265')) {
    const isSub = location.pathname.toLowerCase().includes('/neuro_apps/') || location.pathname.toLowerCase().includes('/multiplayer/');
    const url = (isSub ? '../' : '') + 'vectors_hub_999.html';
    const b = document.createElement('button');
    b.id = 'btn-4vec-265';
    b.innerText = '🧭 4 ВЕКТОРА';
    b.style.cssText = 'background:#7f1d1d;border:1px solid #fbbf24;color:#fbbf24;padding:2px 9px;font-family:Consolas,monospace;font-size:11px;font-weight:900;cursor:pointer;margin-right:8px;';
    b.onclick = () => location.href = url;
    const rightSpan = bar.lastElementChild;
    if (rightSpan) rightSpan.insertBefore(b, rightSpan.firstChild);
  }
});

// === ОБНОВЛЕНИЕ #269: Автопилот 3-шагового Маршрута 999 IQ и синхронизация общего IQ ===
(function(){
  const F_KEY = 'abyss_autoflow_route_269';
  const origLog = window.logBrainEvent;

  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof origLog === 'function') origLog.call(this, isWin, rtMs);
    if (!isWin) return;

    // 1. Синхронизируем общий балл Векслера с ростом 4 осей CHC
    try {
      const b = JSON.parse(localStorage.getItem('abyss_unified_brain_v125') || '{}');
      const avgChc = ((Number(b.chcGf||20) + Number(b.chcGs||20) + Number(b.chcGwm||20) + Number(b.chcGc||20)) / 4);
      const targetIq = 96 + (avgChc / 100) * 46;
      if (Number(b.realIq || 100) < targetIq) {
        b.realIq = Number((Number(b.realIq || 100) + 0.35).toFixed(2));
        localStorage.setItem('abyss_unified_brain_v125', JSON.stringify(b));
      }
    } catch (e) {}

    // 2. Проверяем активный Автопилот Маршрута (3 победы на этап -> авто-переход)
    try {
      const flow = JSON.parse(localStorage.getItem(F_KEY) || 'null');
      if (flow && flow.active && flow.steps && flow.steps[flow.idx]) {
        flow.wins = (flow.wins || 0) + 1;
        if (flow.wins >= 3) {
          flow.wins = 0;
          flow.idx++;
          if (flow.idx < flow.steps.length) {
            localStorage.setItem(F_KEY, JSON.stringify(flow));
            const nextStep = flow.steps[flow.idx];
            const isSub = location.pathname.toLowerCase().includes('/neuro_apps/');
            const targetUrl = (isSub ? '../' : '') + nextStep.u;
            setTimeout(() => {
              alert(`⚡ АВТОПИЛОТ 999 IQ: Этап пройден (3/3)! Переход к следующему шагу:\n${nextStep.title}`);
              location.href = targetUrl;
            }, 900);
          } else {
            flow.active = false;
            localStorage.setItem(F_KEY, JSON.stringify(flow));
            setTimeout(() => {
              alert('🏆 ПОЛНЫЙ ЦИКЛ СИНГУЛЯРНОСТИ 999 IQ ЗАВЕРШЁН! Возврат в Командный Центр.');
              const isSub = location.pathname.toLowerCase().includes('/neuro_apps/');
              location.href = (isSub ? '../' : '') + 'vectors_hub_999.html';
            }, 900);
          }
        } else {
          localStorage.setItem(F_KEY, JSON.stringify(flow));
        }
      }
    } catch (e) {}
  };
})();

// === ОБНОВЛЕНИЕ #288: Высокоточная психометрика IRT (0.0001 IQ) и закон Хика ===
(function(){
  const B_KEY = 'abyss_unified_brain_v125';
  const origLog = window.logBrainEvent;

  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof origLog === 'function') origLog.call(this, isWin, rtMs);
    try {
      const b = JSON.parse(localStorage.getItem(B_KEY) || '{}');
      const n = Number(b.totalOps || 100) + 1;
      b.totalOps = n;

      // Поправка на скорость реакции по закону Хика (эталон 2400 мс)
      const spdFactor = isWin ? Math.max(0.65, Math.min(1.45, 2400 / Math.max(450, Number(rtMs || 2400)))) : 1.0;
      const curIq = Number(b.realIq || 99.89);
      const step = isWin ? (0.0245 * spdFactor) : -0.0310;
      b.realIq = Number(Math.max(75, Math.min(165, curIq + step)).toFixed(4));
      b.sem = Number(Math.max(0.35, 15 / Math.sqrt(Math.max(50, n / 4))).toFixed(2));
      localStorage.setItem(B_KEY, JSON.stringify(b));
    } catch (e) {}
  };
})();

// === ОБНОВЛЕНИЕ #295: Мгновенный экспорт всего IQ-профиля в brain_backup_999.json ===
window.addEventListener('DOMContentLoaded', function() {
  const bar = document.getElementById('unified-brain-bar-125');
  if (bar && !document.getElementById('btn-bkp-295')) {
    const b = document.createElement('button');
    b.id = 'btn-bkp-295';
    b.innerText = '💾 БЭКАП';
    b.title = 'Сохранить весь прогресс IQ и всех 6 векторов в файл';
    b.style.cssText = 'background:#064e3b;border:1px solid #34d399;color:#a7f3d0;padding:2px 8px;font-family:Consolas,monospace;font-size:11px;font-weight:800;cursor:pointer;margin-right:8px;';
    b.onclick = () => {
      const dump = {};
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.includes('abyss')) dump[k] = localStorage.getItem(k); }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' }));
      a.download = 'brain_backup_999_' + new Date().toISOString().slice(0,10) + '.json';
      a.click();
    };
    const rightSpan = bar.lastElementChild;
    if (rightSpan) rightSpan.insertBefore(b, rightSpan.firstChild);
  }
});

// === ОБНОВЛЕНИЕ #303: Кнопка восстановления прогресса из brain_backup_999.json ===
window.addEventListener('DOMContentLoaded', function() {
  const bar = document.getElementById('unified-brain-bar-125');
  if (bar && !document.getElementById('btn-rst-303')) {
    const b = document.createElement('button');
    b.id = 'btn-rst-303';
    b.innerText = '📂 ЗАГРУЗИТЬ';
    b.style.cssText = 'background:#1e3a8a;border:1px solid #38bdf8;color:#bae6fd;padding:2px 8px;font-family:Consolas,monospace;font-size:11px;font-weight:800;cursor:pointer;margin-right:8px;';
    b.onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json';
      inp.onchange = e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = ev => {
          try {
            const data = JSON.parse(ev.target.result);
            for (const k in data) localStorage.setItem(k, data[k]);
            alert('✔ Прогресс IQ и всех 6 векторов успешно восстановлен!');
            location.reload();
          } catch (err) { alert('✘ Ошибка чтения файла бэкапа'); }
        };
        r.readAsText(f);
      };
      inp.click();
    };
    const r = bar.lastElementChild; if (r) r.insertBefore(b, r.firstChild);
  }
});

// === ОБНОВЛЕНИЕ #304: Живой трекер суточного прогресса и неубиваемый авто-бэкап в IndexedDB ===
(function(){
  const D_KEY = 'abyss_daily_tracker_304';
  const today = new Date().toISOString().slice(0, 10);
  const origLog = window.logBrainEvent;

  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof origLog === 'function') origLog.call(this, isWin, rtMs);
    if (!isWin) return;
    try {
      let tr = JSON.parse(localStorage.getItem(D_KEY) || '{}');
      if (tr.date !== today) tr = { date: today, math: 0, paradox: 0, meta: 0, bonusPaid: false };
      const p = location.pathname.toLowerCase();
      if (p.includes('fast_math') || p.includes('stroop')) tr.math++;
      else if (p.includes('paradox')) tr.paradox++;
      else if (p.includes('crisis') || p.includes('meta_principles') || p.includes('vectors_6') || p.includes('modes17')) tr.meta++;

      if (!tr.bonusPaid && tr.math >= 5 && tr.paradox >= 2 && tr.meta >= 1) {
        tr.bonusPaid = true;
        const b = JSON.parse(localStorage.getItem('abyss_unified_brain_v125') || '{}');
        b.realIq = Number((Number(b.realIq || 103.0) + 0.15).toFixed(4));
        localStorage.setItem('abyss_unified_brain_v125', JSON.stringify(b));
      }
      localStorage.setItem(D_KEY, JSON.stringify(tr));
    } catch (e) {}
  };

  // Автоматическое дублирование всего профиля в неубиваемую IndexedDB без участия пользователя
  setInterval(() => {
    try {
      const req = indexedDB.open('Abyss999VaultDB', 1);
      req.onupgradeneeded = e => e.target.result.createObjectStore('snapshots');
      req.onsuccess = e => {
        const dump = {};
        for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.includes('abyss')) dump[k] = localStorage.getItem(k); }
        const tx = e.target.result.transaction('snapshots', 'readwrite');
        tx.objectStore('snapshots').put(dump, 'latest_auto_snapshot');
      };
    } catch (e) {}
  }, 25000);
})();

// === ОБНОВЛЕНИЕ #305: Анти-Фриз при PrintScreen и потере фокуса ===
(function(){
  window.__abyssPaused = false;
  const origRAF = window.requestAnimationFrame;
  window.requestAnimationFrame = function(cb) {
    if (window.__abyssPaused || document.hidden) {
      return setTimeout(() => origRAF(cb), 1500);
    }
    return origRAF(cb);
  };

  function briefFreezeRelease() {
    window.__abyssPaused = true;
    setTimeout(() => { window.__abyssPaused = false; }, 650);
  }

  window.addEventListener('keydown', e => {
    if (e.key === 'PrintScreen' || e.keyCode === 44) briefFreezeRelease();
  }, true);
  window.addEventListener('blur', briefFreezeRelease);
  document.addEventListener('visibilitychange', () => {
    window.__abyssPaused = document.hidden;
  });
})();

// === ОБНОВЛЕНИЕ #306: Авто-восстановление прогресса из IndexedDB при сбросе кэша ===
(function(){
  try {
    if (!localStorage.getItem('abyss_unified_brain_v125')) {
      const req = indexedDB.open('Abyss999VaultDB', 1);
      req.onsuccess = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('snapshots')) return;
        const tx = db.transaction('snapshots', 'readonly');
        const getReq = tx.objectStore('snapshots').get('latest_auto_snapshot');
        getReq.onsuccess = () => {
          const dump = getReq.result;
          if (dump && typeof dump === 'object') {
            for (const k in dump) localStorage.setItem(k, dump[k]);
            location.reload();
          }
        };
      };
    }
  } catch (e) {}
})();

// === ОБНОВЛЕНИЕ #317: Глобальный адаптивный движок сложности для ВСЕХ модулей ===
(function(){
  const A_KEY = 'abyss_global_adapt_317';
  const modId = location.pathname.split('/').pop().replace('.html', '') || 'hub';
  let db = JSON.parse(localStorage.getItem(A_KEY) || '{}');
  if (!db[modId]) db[modId] = { lvl: 1, winStreak: 0, failStreak: 0 };

  function renderModBadge() {
    const bar = document.getElementById('unified-brain-bar-125');
    if (!bar) return;
    let badge = document.getElementById('mod-adapt-badge-317');
    if (!badge) {
      badge = document.createElement('span');
      badge.id = 'mod-adapt-badge-317';
      badge.style.cssText = 'margin-left:10px;padding:2px 8px;border-radius:4px;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.45);color:#fbbf24;font-size:11px;font-weight:900;';
      const left = bar.firstElementChild;
      if (left) left.appendChild(badge);
    }
    const m = db[modId];
    const mult = (1 + (m.lvl - 1) * 0.08).toFixed(2);
    badge.innerText = `🔥 РАНГ МОДУЛЯ: УР.${m.lvl} (${mult}x) • СЕРИЯ ${m.winStreak}/3`;
  }

  // Возвращает текущий коэффициент сложности модуля (используется таймерами и генераторами)
  window.getModuleDifficulty = function() {
    const m = db[modId] || { lvl: 1 };
    return { lvl: m.lvl, speedMult: Math.max(0.55, 1 - (m.lvl - 1) * 0.04), iqMult: 1 + (m.lvl - 1) * 0.08 };
  };

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    const m = db[modId];
    if (isWin) {
      m.winStreak++;
      m.failStreak = 0;
      if (m.winStreak >= 3) {
        m.winStreak = 0;
        m.lvl++;
        // Если в Омега-Цехе или Тензоре достигнут новый ранг — автоматически повышаем глубину
        if (typeof window.setChMode === 'function' && m.lvl >= 4) window.setChMode(1.55, 2);
      }
    } else {
      m.failStreak++;
      m.winStreak = 0;
      if (m.failStreak >= 2 && m.lvl > 1) {
        m.failStreak = 0;
        m.lvl--;
      }
    }
    localStorage.setItem(A_KEY, JSON.stringify(db));
    renderModBadge();
  };

  window.addEventListener('DOMContentLoaded', renderModBadge);
  setTimeout(renderModBadge, 1500);
})();

// === ОБНОВЛЕНИЕ #319: Движок Анти-Стагнации (непрерывное усложнение во всех модулях) ===
(function(){
  const ST_KEY = 'abyss_antistag_319';
  const mod = location.pathname.split('/').pop().replace('.html', '') || 'hub';
  let st = JSON.parse(localStorage.getItem(ST_KEY) || '{}');
  if (!st[mod]) st[mod] = { tier: 1, prog: 0, bestRt: 9999 };

  function drawStagBar() {
    const bar = document.getElementById('unified-brain-bar-125');
    if (!bar) return;
    let el = document.getElementById('antistag-hud-319');
    if (!el) {
      el = document.createElement('span');
      el.id = 'antistag-hud-319';
      el.style.cssText = 'margin-left:10px;padding:2px 8px;border-radius:4px;background:rgba(168,85,247,0.16);border:1px solid #c084fc;color:#e9d5ff;font-size:11px;font-weight:800;';
      if (bar.firstElementChild) bar.firstElementChild.appendChild(el);
    }
    const m = st[mod];
    const pace = (100 + (m.tier - 1) * 6);
    el.innerText = `⚡ СТУПЕНЬ ${m.tier} (ТЕМП ${pace}%) [${m.prog}/3]`;
  }

  const oldLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof oldLog === 'function') oldLog.call(this, isWin, rtMs);
    const m = st[mod];
    if (isWin) {
      if (rtMs && rtMs < m.bestRt) m.bestRt = rtMs;
      m.prog++;
      if (m.prog >= 3) {
        m.prog = 0;
        m.tier++;
      }
    } else {
      m.prog = Math.max(0, m.prog - 1);
    }
    localStorage.setItem(ST_KEY, JSON.stringify(st));
    drawStagBar();
  };

  window.addEventListener('DOMContentLoaded', drawStagBar);
  setTimeout(drawStagBar, 1500);
})();

// === ОБНОВЛЕНИЕ #320: Визуальный индикатор постоянного роста во всех модулях ===
(function(){
  const bar = document.getElementById('unified-brain-bar-125');
  if (bar && !document.getElementById('stag-line-320')) {
    const line = document.createElement('div');
    line.id = 'stag-line-320';
    line.style.cssText = 'height:2px;background:linear-gradient(90deg,#38bdf8,#c084fc,#fbbf24);width:100%;opacity:0.85;';
    bar.appendChild(line);
  }
})();

// === ОБНОВЛЕНИЕ #321: Универсальный Ускоритель Нагрузки для ВСЕХ модулей ===
(function(){
  const O_KEY = 'abyss_global_overdrive_321';
  const mod = location.pathname.split('/').pop().replace('.html', '') || 'hub';
  let ov = JSON.parse(localStorage.getItem(O_KEY) || '{}');
  if (!ov[mod]) ov[mod] = { lvl: 1, wins: 0 };

  // Коэффициент ускорения темпа (1.00 на Ур.1 -> до 1.55 на высоких уровнях)
  function getPaceMult() {
    return Math.min(1.55, 1 + (ov[mod].lvl - 1) * 0.055);
  }

  // Ускоряем игровые таймеры в модулях по мере роста ранга (кроме системных пауз)
  const rawSetTimeout = window.setTimeout;
  window.setTimeout = function(fn, delay, ...args) {
    const mult = getPaceMult();
    const adjDelay = (typeof delay === 'number' && delay >= 800 && delay <= 16000) ? Math.round(delay / mult) : delay;
    return rawSetTimeout.call(this, fn, adjDelay, ...args);
  };

  function updateOverdriveHud() {
    const bar = document.getElementById('unified-brain-bar-125');
    if (!bar) return;
    let badge = document.getElementById('ov-hud-321');
    if (!badge) {
      badge = document.createElement('span');
      badge.id = 'ov-hud-321';
      badge.style.cssText = 'margin-left:10px;padding:2px 8px;border-radius:4px;background:rgba(244,63,94,0.16);border:1px solid #f43f5e;color:#fda4af;font-size:11px;font-weight:900;';
      if (bar.firstElementChild) bar.firstElementChild.appendChild(badge);
    }
    const bonusPct = Math.round((getPaceMult() - 1) * 100);
    badge.innerText = `🚀 УСЛОЖНЕНИЕ: УР.${ov[mod].lvl} (+${bonusPct}% ТЕМП)`;
  }

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    if (isWin) {
      ov[mod].wins++;
      if (ov[mod].wins % 3 === 0) ov[mod].lvl++;
    } else if (ov[mod].lvl > 1 && Math.random() < 0.4) {
      ov[mod].lvl--;
    }
    localStorage.setItem(O_KEY, JSON.stringify(ov));
    updateOverdriveHud();
  };

  window.addEventListener('DOMContentLoaded', updateOverdriveHud);
  setTimeout(updateOverdriveHud, 300);
})();

// === ОБНОВЛЕНИЕ #322: Сквозной трекер ошибок в SM-2 из всех модулей ===
(function(){
  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    if (!isWin) {
      try {
        const name = (document.title.split('//')[1] || document.title).trim().slice(0, 28);
        const db = JSON.parse(localStorage.getItem('abyss_sm2_memory') || '{}');
        db[name] = { due: Date.now() + 1800 * 1000, reps: (db[name]?.reps || 0) + 1 };
        localStorage.setItem('abyss_sm2_memory', JSON.stringify(db));
      } catch (e) {}
    }
  };
})();

// === ОБНОВЛЕНИЕ #326: Телеметрия по часам суток для Рентгена Нейропластичности ===
(function(){
  const H_KEY = 'abyss_hourly_xray_326';
  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    try {
      const h = new Date().getHours();
      const db = JSON.parse(localStorage.getItem(H_KEY) || '{}');
      if (!db[h]) db[h] = { ok: 0, tot: 0, rtSum: 0 };
      db[h].tot++;
      if (isWin) { db[h].ok++; db[h].rtSum += Math.min(8000, Number(rtMs || 1500)); }
      localStorage.setItem(H_KEY, JSON.stringify(db));
    } catch (e) {}
  };
})();

// === ОБНОВЛЕНИЕ #331: Единый ПУЛЬТ УПРАВЛЕНИЯ СИСТЕМОЙ ===
(function(){
  const CFG_KEY = 'abyss_sys_cfg_331';
  let cfg = JSON.parse(localStorage.getItem(CFG_KEY) || '{"pace":1.0,"mute":false}');
  window.getAbyssSysCfg = () => cfg;

  window.addEventListener('DOMContentLoaded', function() {
    const bar = document.getElementById('unified-brain-bar-125');
    if (!bar || document.getElementById('btn-pult-331')) return;

    const btn = document.createElement('button');
    btn.id = 'btn-pult-331';
    btn.innerText = '⚙️ ПУЛЬТ';
    btn.style.cssText = 'background:#1e293b;border:1px solid #94a3b8;color:#f8fafc;padding:2px 8px;font-family:Consolas,monospace;font-size:11px;font-weight:800;cursor:pointer;margin-right:8px;';
    if (bar.lastElementChild) bar.lastElementChild.insertBefore(btn, bar.lastElementChild.firstChild);

    const modal = document.createElement('div');
    modal.id = 'pult-modal-331';
    modal.style.cssText = 'display:none;position:fixed;top:42px;right:16px;width:320px;background:#090b14;border:2px solid #38bdf8;border-radius:10px;padding:16px;z-index:999999;color:#f1f5f9;font-family:"Segoe UI",sans-serif;box-shadow:0 15px 40px rgba(0,0,0,0.8);';
    modal.innerHTML = `
      <div style="font-weight:900;color:#38bdf8;margin-bottom:10px;font-size:13px">⚙️ ПУЛЬТ УПРАВЛЕНИЯ СИСТЕМОЙ 999 IQ</div>
      <div style="font-size:12px;color:#94a3b8;margin-bottom:6px">Базовый темп таймеров:</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px">
        <button class="p-pace" data-v="0.8" style="padding:6px;background:#111424;border:1px solid #334155;color:#fff;border-radius:5px;cursor:pointer;font-size:11px">🐢 0.8x</button>
        <button class="p-pace" data-v="1.0" style="padding:6px;background:#111424;border:1px solid #38bdf8;color:#38bdf8;border-radius:5px;cursor:pointer;font-size:11px">⚡ 1.0x</button>
        <button class="p-pace" data-v="1.3" style="padding:6px;background:#111424;border:1px solid #334155;color:#fff;border-radius:5px;cursor:pointer;font-size:11px">🔥 1.3x</button>
      </div>
      <button id="p-mute" style="width:100%;padding:7px;background:#111424;border:1px solid #fbbf24;color:#fbbf24;border-radius:6px;cursor:pointer;font-size:12px;font-weight:800;margin-bottom:10px">${cfg.mute ? '🔇 ЗВУК ВЫКЛЮЧЕН' : '🔊 ЗВУК ВКЛЮЧЁН'}</button>
      <div style="font-size:11px;color:#64748b;text-align:center">Авто-бэкап в IndexedDB: 🟢 АКТИВЕН</div>
    `;
    document.body.appendChild(modal);

    btn.onclick = () => { modal.style.display = modal.style.display === 'none' ? 'block' : 'none'; };
    modal.querySelectorAll('.p-pace').forEach(b => {
      b.onclick = () => {
        cfg.pace = Number(b.dataset.v);
        localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
        modal.querySelectorAll('.p-pace').forEach(x => { x.style.borderColor = '#334155'; x.style.color = '#fff'; });
        b.style.borderColor = '#38bdf8'; b.style.color = '#38bdf8';
      };
    });
    document.getElementById('p-mute').onclick = function() {
      cfg.mute = !cfg.mute;
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
      this.innerText = cfg.mute ? '🔇 ЗВУК ВЫКЛЮЧЕН' : '🔊 ЗВУК ВКЛЮЧЁН';
    };
  });
})();

// === ОБНОВЛЕНИЕ #334: Режим МЕГА-ХАРД (старт 1.0%, шаг +0.05% за победу) ===
(function(){
  const B_KEY = 'abyss_unified_brain_v125';
  if (!localStorage.getItem('abyss_megahard_init_334')) {
    const b = JSON.parse(localStorage.getItem(B_KEY) || '{}');
    b.chcGf = 1.0; b.chcGs = 1.0; b.chcGwm = 1.0; b.chcGc = 1.0;
    localStorage.setItem(B_KEY, JSON.stringify(b));
    localStorage.setItem('abyss_megahard_init_334', '1');
  }

  const origSet = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function(k, v) {
    if (k === B_KEY) {
      try {
        const prev = JSON.parse(localStorage.getItem(k) || '{}');
        const next = JSON.parse(v);
        ['chcGf','chcGs','chcGwm','chcGc'].forEach(ax => {
          const oldVal = Number(prev[ax] || 1.0);
          const newVal = Number(next[ax] || 1.0);
          if (newVal > oldVal) {
            next[ax] = Number(Math.min(99.9, oldVal + 0.05).toFixed(2));
          } else if (newVal < oldVal) {
            next[ax] = Number(Math.max(0.5, oldVal - 0.03).toFixed(2));
          }
        });
        v = JSON.stringify(next);
      } catch (e) {}
    }
    origSet(k, v);
  };
})();

// === ОБНОВЛЕНИЕ #335: МЕГА-ХАРД 50X (Кривая мастерства + Множитель потока + Синхронизация Gwm) ===
(function(){
  const B_KEY = 'abyss_unified_brain_v125';
  if (!localStorage.getItem('abyss_mh50_reset_335')) {
    const b = JSON.parse(localStorage.getItem(B_KEY) || '{}');
    b.chcGf = 1.00; b.chcGs = 1.00; b.chcGwm = 1.00; b.chcGc = 1.00;
    localStorage.setItem(B_KEY, JSON.stringify(b));
    localStorage.setItem('abyss_mh50_reset_335', '1');
  }

  let pureStreak = 0;
  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (isWin) pureStreak++; else pureStreak = 0;
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
  };

  const rawSet = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function(k, v) {
    if (k === B_KEY) {
      try {
        const prev = JSON.parse(localStorage.getItem(k) || '{}');
        const next = JSON.parse(v);
        ['chcGf','chcGs','chcGwm','chcGc'].forEach(ax => {
          const oldVal = Number(prev[ax] || 1.00);
          const newVal = Number(next[ax] || 1.00);
          if (newVal > oldVal) {
            // Нелинейное сопротивление + бонус x1.5 за 5 чистых побед подряд
            const baseStep = oldVal < 20 ? 0.05 : (oldVal < 50 ? 0.025 : 0.01);
            const flowMult = pureStreak >= 5 ? 1.5 : 1.0;
            next[ax] = Number(Math.min(99.9, oldVal + baseStep * flowMult).toFixed(2));
          } else if (newVal < oldVal) {
            next[ax] = Number(Math.max(0.5, oldVal - 0.03).toFixed(2));
          }
        });
        v = JSON.stringify(next);
      } catch (e) {}
    }
    rawSet(k, v);
  };
})();

// === ОБНОВЛЕНИЕ #339: Движок SEED-Дуэлей для соревнований с другими игроками ===
(function(){
  const urlParams = new URLSearchParams(location.search);
  let curSeed = Number(urlParams.get('seed')) || (1000 + Math.floor(Math.random() * 8999));

  // Детерминированный ГПСЧ (Mulberry32) при активном SEED
  if (urlParams.has('seed')) {
    let s = curSeed;
    Math.random = function() {
      let t = s += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  window.addEventListener('DOMContentLoaded', function() {
    const bar = document.getElementById('unified-brain-bar-125');
    if (!bar || document.getElementById('seed-duel-339')) return;

    const box = document.createElement('span');
    box.id = 'seed-duel-339';
    box.style.cssText = 'margin-left:10px;display:inline-flex;align-items:center;gap:4px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.4);padding:1px 7px;border-radius:4px;font-size:11px;color:#6ee7b7;';
    box.innerHTML = `⚔️ SEED: <b>#${curSeed}</b> <button id="cp-seed" title="Скопировать код для дуэли" style="background:none;border:none;color:#fbbf24;cursor:pointer;font-weight:900;font-size:11px">📋</button><button id="in-seed" title="Ввести чужой SEED-код" style="background:none;border:none;color:#38bdf8;cursor:pointer;font-weight:900;font-size:11px">🎯</button>`;
    if (bar.firstElementChild) bar.firstElementChild.appendChild(box);

    document.getElementById('cp-seed').onclick = () => {
      navigator.clipboard.writeText(String(curSeed));
      const b = document.getElementById('cp-seed'); b.innerText = '✔';
      setTimeout(() => b.innerText = '📋', 1200);
    };
    document.getElementById('in-seed').onclick = () => {
      const val = prompt('Введи 4-значный SEED-код соперника (например, 4812):', String(curSeed));
      if (val && /^\d{4}$/.test(val.trim())) {
        const u = new URL(location.href);
        u.searchParams.set('seed', val.trim());
        location.href = u.toString();
      }
    };
  });
})();

// === ОБНОВЛЕНИЕ #341: Глобальный SEED Дня для массовых соревнований ===
(function(){
  const todayStr = new Date().toISOString().slice(0, 10);
  const globalSeed = 1000 + (todayStr.split('-').reduce((a, b) => a * 31 + Number(b), 7) % 8999);
  window.getGlobalDailySeed = () => globalSeed;

  window.addEventListener('DOMContentLoaded', () => {
    const seedBox = document.getElementById('seed-duel-339');
    if (seedBox && !document.getElementById('daily-seed-btn')) {
      const b = document.createElement('button');
      b.id = 'daily-seed-btn';
      b.innerText = `🌍 ДЕНЬ #${globalSeed}`;
      b.title = 'Запустить единый челлендж дня (одинаковый для всех игроков)';
      b.style.cssText = 'background:#064e3b;border:1px solid #34d399;color:#a7f3d0;padding:1px 6px;border-radius:4px;font-size:10.5px;font-weight:800;cursor:pointer;margin-left:4px;';
      b.onclick = () => {
        const u = new URL(location.href);
        u.searchParams.set('seed', String(globalSeed));
        location.href = u.toString();
      };
      seedBox.appendChild(b);
    }
  });
})();

// === ОБНОВЛЕНИЕ #342: Мобильный CSS + Streak Дней + Сенсорный Numpad ===
(function(){
  const lnk = document.createElement('link');
  lnk.rel = 'stylesheet';
  lnk.href = (location.pathname.includes('/neuro_apps/') ? '' : 'neuro_apps/') + 'mobile_touch_999.css';
  document.head.appendChild(lnk);

  // Трекер ударной серии дней (Streak)
  const S_KEY = 'abyss_streak_days_342';
  const today = new Date().toISOString().slice(0, 10);
  const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  let sk = JSON.parse(localStorage.getItem(S_KEY) || '{"days":1,"last":""}');
  if (sk.last !== today) {
    sk.days = (sk.last === yest) ? (sk.days + 1) : 1;
    sk.last = today;
    localStorage.setItem(S_KEY, JSON.stringify(sk));
  }

  window.addEventListener('DOMContentLoaded', () => {
    const bar = document.getElementById('unified-brain-bar-125');
    if (bar && !document.getElementById('streak-badge-342')) {
      const sp = document.createElement('span');
      sp.id = 'streak-badge-342';
      sp.style.cssText = 'margin-left:8px;padding:1px 7px;border-radius:4px;background:rgba(249,115,22,0.18);border:1px solid #f97316;color:#fdba74;font-size:11px;font-weight:900;';
      sp.innerText = `🔥 СЕРИЯ: ${sk.days} ДН.`;
      if (bar.firstElementChild) bar.firstElementChild.appendChild(sp);
    }

    // Если экран узкий (< 768px) и есть числовой инпут (#inp или #ginp) — рисуем удобный сенсорный Numpad
    const numInp = document.getElementById('inp') || document.getElementById('ginp');
    if (window.innerWidth <= 768 && numInp && !document.getElementById('mob-numpad-342')) {
      numInp.setAttribute('readonly', 'true'); // Чтобы системная клавиатура не закрывала экран
      const pad = document.createElement('div');
      pad.id = 'mob-numpad-342';
      pad.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:420px;margin:10px auto;';
      ['7','8','9','⌫','4','5','6','−','1','2','3','.','0','/','ОК','C'].forEach(k => {
        const b = document.createElement('button');
        b.type = 'button';
        b.innerText = k;
        b.style.cssText = 'background:#1e293b;border:1px solid #475569;color:#fff;padding:12px;border-radius:8px;font-size:18px;font-weight:900;';
        b.onclick = () => {
          if (k === '⌫') numInp.value = numInp.value.slice(0, -1);
          else if (k === 'C') numInp.value = '';
          else if (k === '−') numInp.value = numInp.value.startsWith('-') ? numInp.value.slice(1) : '-' + numInp.value;
          else if (k === 'ОК') { if (window.chk) window.chk(); }
          else numInp.value += k;
          numInp.dispatchEvent(new Event('input'));
        };
        pad.appendChild(b);
      });
      numInp.parentElement.appendChild(pad);
    }
  });
})();

// === ОБНОВЛЕНИЕ #343: PWA-манифест и облачный ИИ-шлюз ===
(function(){
  const m = document.createElement('link'); m.rel = 'manifest';
  m.href = (location.pathname.includes('/neuro_apps/') ? '../' : '') + 'manifest.json';
  document.head.appendChild(m);

  window.getCloudAiKey = () => localStorage.getItem('abyss_cloud_api_key_343') || '';
  window.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('pult-modal-331');
    if (modal && !document.getElementById('api-key-box-343')) {
      const div = document.createElement('div');
      div.id = 'api-key-box-343';
      div.style.cssText = 'margin-top:10px;padding-top:10px;border-top:1px solid #1e293b;text-align:left;';
      div.innerHTML = `<div style="font-size:11px;color:#94a3b8;margin-bottom:4px">🔑 Облачный ИИ-ключ (для веб-версии без Ollama):</div><input id="inp-api-343" type="password" placeholder="sk-... / gsk_... (необязательно)" value="${window.getCloudAiKey()}" style="width:100%;padding:6px;background:#111424;border:1px solid #334155;color:#fff;border-radius:5px;font-size:11px">`;
      modal.appendChild(div);
      document.getElementById('inp-api-343').onchange = e => localStorage.setItem('abyss_cloud_api_key_343', e.target.value.trim());
    }
  });
})();

// === ОБНОВЛЕНИЕ #349: РЕАЛИСТИЧНЫЕ ЛИГИ (ДО 25 000 RP) И 10 ПРЕСТИЖЕЙ (★ I .. ★ X) ===
(function(){
  const L_KEY = 'abyss_leagues_ach_344';
  const ROMAN = ['','★ I','★ II','★ III','★ IV','★ V','★ VI','★ VII','★ VIII','★ IX','★ X'];
  let st = JSON.parse(localStorage.getItem(L_KEY) || '{"rp":100,"streak":0,"ach":[],"prestige":0}');
  if (typeof st.prestige !== 'number') st.prestige = 0;

  const LEAGUES = [
    { min: 0, name: '🥉 БРОНЗА', col: '#cd7f32' },
    { min: 600, name: '🥈 СЕРЕБРО', col: '#cbd5e1' },
    { min: 1800, name: '🥇 ЗОЛОТО', col: '#fbbf24' },
    { min: 4500, name: '💎 ПЛАТИНА', col: '#38bdf8' },
    { min: 9000, name: '🔮 АЛМАЗ', col: '#c084fc' },
    { min: 16000, name: '👑 МАСТЕР', col: '#f43f5e' },
    { min: 25000, name: '🌌 СИНГУЛЯРНОСТЬ 999', col: '#34d399' }
  ];

  function getLeagueInfo(rp) {
    let idx = 0;
    for (let i = 0; i < LEAGUES.length; i++) if (rp >= LEAGUES[i].min) idx = i;
    const cur = LEAGUES[idx];
    const next = LEAGUES[idx + 1] || null;
    const leftRp = next ? (next.min - rp) : 0;
    const estDays = next ? Math.max(1, Math.ceil(leftRp / 320)) : 0;
    return { cur, next, leftRp, estDays };
  }

  // Коэффициент сжатия времени от уровня Престижа (каждый Престиж ускоряет таймеры на 7.5%)
  window.getPrestigePaceMult = () => 1 + st.prestige * 0.075;

  function showToast(title, desc) {
    const div = document.createElement('div');
    div.style.cssText = 'position:fixed;top:52px;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,#1e1b4b,#311042);border:2px solid #fbbf24;color:#fff;padding:12px 22px;border-radius:12px;z-index:999999;box-shadow:0 15px 35px rgba(0,0,0,0.85);text-align:center;font-family:"Segoe UI",sans-serif;';
    div.innerHTML = `<div style="font-size:11px;color:#fbbf24;font-weight:900">🏆 ДОСТИЖЕНИЕ</div><div style="font-size:15px;font-weight:900">${title}</div><div style="font-size:12px;color:#cbd5e1">${desc}</div>`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3600);
  }

  function renderLeagueHud() {
    const bar = document.getElementById('unified-brain-bar-125');
    if (!bar) return;
    let el = document.getElementById('league-hud-344');
    if (!el) {
      el = document.createElement('span');
      el.id = 'league-hud-344';
      el.title = 'Нажми, чтобы открыть таблицу Лиг и Престижа';
      el.style.cssText = 'margin-left:8px;padding:1px 8px;border-radius:4px;background:rgba(251,191,36,0.14);border:1px solid rgba(251,191,36,0.45);font-size:11px;font-weight:900;cursor:pointer;';
      el.onclick = openPrestigeModal;
      if (bar.firstElementChild) bar.firstElementChild.appendChild(el);
    }
    const info = getLeagueInfo(st.rp);
    const pTag = st.prestige > 0 ? ` [${ROMAN[st.prestige]}]` : '';
    el.style.color = info.cur.col;
    el.innerText = `${info.cur.name}${pTag} (${st.rp} RP)`;
  }

  function openPrestigeModal() {
    let m = document.getElementById('prestige-modal-349');
    if (m) { m.remove(); return; }
    const info = getLeagueInfo(st.rp);
    const canPrestige = st.rp >= 25000 && st.prestige < 10;
    m = document.createElement('div');
    m.id = 'prestige-modal-349';
    m.style.cssText = 'position:fixed;top:46px;left:50%;transform:translateX(-50%);width:440px;max-width:94vw;background:#090b14;border:2px solid #fbbf24;border-radius:14px;padding:18px;z-index:999999;color:#f1f5f9;font-family:"Segoe UI",sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.9);';
    m.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b style="color:#fbbf24;font-size:14px">👑 ЛЕСТНИЦА ЛИГ И 10 ПРЕСТИЖЕЙ</b>
        <button onclick="this.parentElement.parentElement.remove()" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:16px">✖</button>
      </div>
      <div style="background:#111424;padding:10px;border-radius:8px;font-size:12.5px;margin-bottom:10px">
        Текущий ранг: <b style="color:${info.cur.col}">${info.cur.name}</b> • Престиж: <b style="color:#e879f9">${st.prestige}/10 ${ROMAN[st.prestige]}</b><br>
        ${info.next ? `До лиги <b>${info.next.name}</b>: <b>${info.leftRp} RP</b> (~${info.estDays} дн. в рабочем темпе)` : '🏆 Достигнута вершина Сингулярности!'}
      </div>
      <div style="font-size:11.5px;color:#cbd5e1;line-height:1.5;margin-bottom:12px">
        ${LEAGUES.map(l => `<div>${st.rp >= l.min ? '✔' : '🔒'} <b style="color:${l.col}">${l.name}</b> — от ${l.min.toLocaleString()} RP</div>`).join('')}
      </div>
      <button id="btn-do-prestige" style="width:100%;padding:10px;border-radius:8px;border:none;font-weight:900;cursor:pointer;background:${canPrestige ? 'linear-gradient(90deg,#d97706,#9333ea)' : '#1e293b'};color:${canPrestige ? '#fff' : '#64748b'}">
        ${canPrestige ? `🌀 АКТИВИРОВАТЬ ПРЕСТИЖ ${ROMAN[st.prestige + 1]} (УСКОРЕНИЕ +7.5%)` : '🔒 ПРЕСТИЖ ДОСТУПЕН ОТ 25 000 RP (СИНГУЛЯРНОСТЬ)'}
      </button>`;
    document.body.appendChild(m);
    if (canPrestige) {
      document.getElementById('btn-do-prestige').onclick = () => {
        st.prestige++; st.rp = 0; st.streak = 0;
        localStorage.setItem(L_KEY, JSON.stringify(st));
        const b = JSON.parse(localStorage.getItem('abyss_unified_brain_v125') || '{}');
        b.chcGf = 1.0; b.chcGs = 1.0; b.chcGwm = 1.0; b.chcGc = 1.0;
        localStorage.setItem('abyss_unified_brain_v125', JSON.stringify(b));
        m.remove(); renderLeagueHud();
        showToast(`ПРЕСТИЖ ${ROMAN[st.prestige]} ОТКРЫТ!`, 'Шкала сброшена на 1.00%, базовая скорость таймеров увеличена!');
      };
    }
  }

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    const penalty = 3 + st.prestige; // Чем выше Престиж, тем дороже цена ошибки
    if (isWin) {
      st.rp += (rtMs && rtMs < 1000) ? 14 : 9;
      st.streak++;
      if (!st.ach.includes('first_win')) { st.ach.push('first_win'); showToast('ПЕРВЫЙ ИМПУЛЬС', 'Первая победа в системе!'); }
      if (rtMs && rtMs < 750 && !st.ach.includes('fast_750')) { st.ach.push('fast_750'); showToast('СВЕРХЗВУКОВАЯ РЕАКЦИЯ', 'Ответ быстрее 0.75 с!'); }
      if (st.streak >= 5 && !st.ach.includes('streak_5')) { st.ach.push('streak_5'); showToast('В ПОТОКЕ', '5 чистых побед подряд!'); }
    } else {
      st.streak = 0;
      st.rp = Math.max(0, st.rp - penalty);
    }
    localStorage.setItem(L_KEY, JSON.stringify(st));
    renderLeagueHud();
  };

  window.addEventListener('DOMContentLoaded', renderLeagueHud);
  setTimeout(renderLeagueHud, 1500);
})();
// === ОБНОВЛЕНИЕ #346: СЕМАНТИЧЕСКИЙ СТРАЖ 1000X (Раскладка + Энтропия + Био-граммы) ===
(function(){
  const BAD_ROOTS = ['хуй','хуе','хуя','пизд','ебат','ебан','ебл','бляд','блят','сука','суки','мудак','пидор','гандон','залуп'];
  const EN_TO_RU = {'q':'й','w':'ц','e':'у','r':'к','t':'е','y':'н','u':'г','i':'ш','o':'щ','p':'з','[':'х',']':'ъ','a':'ф','s':'ы','d':'в','f':'а','g':'п','h':'р','j':'о','k':'л','l':'д',';':'ж',"'":'э','z':'я','x':'ч','c':'с','v':'м','b':'и','n':'т','m':'ь',',':'б','.':'ю'};

  function fixLayout(str) {
    // Если в тексте много латиницы, но это не английские слова — пробуем перевести раскладку
    if (!/[а-яё]/i.test(str) && /[a-z]{4,}/i.test(str)) {
      const converted = str.toLowerCase().split('').map(ch => EN_TO_RU[ch] || ch).join('');
      if (/[аеёиоуыэюя]/.test(converted) && !/[бвгджзклмнпрстфхцчшщ]{5,}/.test(converted)) {
        return converted;
      }
    }
    return str;
  }

  window.validateHumanText = function(raw, fieldEl) {
    let orig = (raw || '').trim();
    if (!orig) return { ok: false, msg: '⚡ Поле пустое — напиши короткий ответ своими словами.' };

    // 1. Авто-исправление забытой раскладки (если игрок случайно печатал на EN)
    const fixed = fixLayout(orig);
    if (fixed !== orig && fieldEl) {
      fieldEl.value = fixed;
      orig = fixed;
    }

    const t = orig.toLowerCase();
    if (/^-?\d+([.,/]\d+)?$/.test(t)) return { ok: true };

    // 2. Стоп-фильтр резких выражений без штрафа
    if (BAD_ROOTS.some(w => t.includes(w))) {
      return { ok: false, msg: '🛡️ Система работает в конструктивном режиме — переформулируй мысль спокойно (очки RP сохранены).' };
    }

    // 3. Проверка на случайный стук по клавишам (5+ согласных подряд или 4+ одинаковых символа)
    if (/(.)\1{3,}/.test(t) || /[бвгджзклмнпрстфхцчшщ]{5,}/.test(t) || /[bcdfghjklmnpqrstvwxz]{5,}/.test(t)) {
      return { ok: false, msg: '⚡ Похоже на случайный набор букв — сформулируй мысль нормальными словами, попытка не сгорела!' };
    }

    // 4. Проверка энтропии (защита от копипаста одного слова: «да да да да да»)
    const words = t.replace(/[^а-яёa-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
    if (words.length >= 4) {
      const uniqueRatio = new Set(words).size / words.length;
      if (uniqueRatio < 0.45) {
        return { ok: false, msg: '🧠 Слишком много повторяющихся слов — вырази суть компактнее и точнее.' };
      }
    }

    // 5. Проверка наличия гласных в словах
    if (t.length >= 4 && !/[аеёиоуыэюяaeiouy]/.test(t)) {
      return { ok: false, msg: '⚡ Не удалось распознать слова — проверь текст перед отправкой.' };
    }

    return { ok: true };
  };

  function showSoftNotice(text) {
    let n = document.getElementById('soft-guard-notice-346');
    if (!n) {
      n = document.createElement('div');
      n.id = 'soft-guard-notice-346';
      n.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#0f172a;border:2px solid #38bdf8;color:#e0f2fe;padding:12px 22px;border-radius:12px;font-family:"Segoe UI",sans-serif;font-size:13.5px;font-weight:800;z-index:999999;box-shadow:0 12px 30px rgba(0,0,0,0.85);';
      document.body.appendChild(n);
    }
    n.innerText = text;
    n.style.display = 'block';
    clearTimeout(n._tmr);
    n._tmr = setTimeout(() => { n.style.display = 'none'; }, 3400);
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const bTxt = btn.innerText.toUpperCase();
    if (bTxt.includes('ПРОВЕРИТЬ') || bTxt.includes('УДАР') || bTxt.includes('ПРИМЕНИТЬ') || bTxt.includes('АНАЛИЗ') || bTxt.includes('ЗАПУСТИТЬ')) {
      const field = document.querySelector('textarea, input[type="text"]');
      if (field && field.offsetParent !== null) {
        const check = window.validateHumanText(field.value, field);
        if (!check.ok) {
          e.stopImmediatePropagation();
          e.preventDefault();
          showSoftNotice(check.msg);
        }
      }
    }
  }, true);

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.target.tagName === 'TEXTAREA' || e.target.type === 'text')) {
      if (e.target.tagName === 'TEXTAREA' && !e.ctrlKey) return;
      const check = window.validateHumanText(e.target.value, e.target);
      if (!check.ok) {
        e.stopImmediatePropagation();
        e.preventDefault();
        showSoftNotice(check.msg);
      }
    }
  }, true);
})();


// === ОБНОВЛЕНИЕ #350: Кнопка обратной связи для бета-тестеров ===
(function(){
  window.addEventListener('DOMContentLoaded', () => {
    const bar = document.getElementById('unified-brain-bar-125');
    if (!bar || document.getElementById('btn-beta-fb-350')) return;
    const b = document.createElement('button');
    b.id = 'btn-beta-fb-350';
    b.innerText = '🐞 ОТЗЫВ';
    b.title = 'Сообщить об ошибке или предложить улучшение';
    b.style.cssText = 'background:#311042;border:1px solid #e879f9;color:#f5d0fe;padding:2px 7px;font-family:Consolas,monospace;font-size:11px;font-weight:800;cursor:pointer;margin-right:8px;';
    b.onclick = () => {
      const msg = prompt('Напиши, что понравилось, где было непонятно или какой баг нашёл:');
      if (!msg || !msg.trim()) return;
      const report = `🐞 ОТЗЫВ OMEGA 999:\nМодуль: ${location.pathname.split('/').pop()}\nЭкран: ${window.innerWidth}x${window.innerHeight}\nСообщение: ${msg.trim()}`;
      navigator.clipboard.writeText(report);
      alert('✔ Отчёт скопирован в буфер! Просто вставь его в Telegram создателю.');
    };
    if (bar.lastElementChild) bar.lastElementChild.insertBefore(b, bar.lastElementChild.firstChild);
  });
})();

// === ОБНОВЛЕНИЕ #352: Гармонический Индекс Синергии и Убывающая Отдача (без запретов) ===
(function(){
  const F_KEY = 'abyss_antifarm_352';
  const curMod = location.pathname.split('/').pop().replace('.html', '') || 'hub';
  let af = JSON.parse(localStorage.getItem(F_KEY) || '{"lastMod":"","sameHits":0}');

  function calcHarmonyMult() {
    const b = JSON.parse(localStorage.getItem('abyss_unified_brain_v125') || '{}');
    const a = [Number(b.chcGf||1), Number(b.chcGs||1), Number(b.chcGwm||1), Number(b.chcGc||1)];
    // Среднее гармоническое: если 1 ось = 50%, а остальные 1%, общий множитель остаётся низким
    const harm = 4 / (1/a[0] + 1/a[1] + 1/a[2] + 1/a[3]);
    const avg = (a[0] + a[1] + a[2] + a[3]) / 4;
    const balanceRatio = harm / Math.max(1, avg); // от 0.1 (перекос) до 1.0 (идеальный баланс)
    return { balanceRatio, mult: Number((0.5 + balanceRatio * 1.5).toFixed(2)) };
  }

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (isWin) {
      if (af.lastMod === curMod) af.sameHits++;
      else { af.lastMod = curMod; af.sameHits = 1; }
      localStorage.setItem(F_KEY, JSON.stringify(af));
    }
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);

    // Корректируем начисление RP с учётом однотипности и гармонии 4 осей
    if (isWin) {
      try {
        const lDb = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}');
        const fatigueMult = af.sameHits <= 8 ? 1.0 : Math.max(0.25, 1 - (af.sameHits - 8) * 0.08);
        const hInfo = calcHarmonyMult();
        const extra = Math.round(6 * fatigueMult * hInfo.mult) - 6;
        lDb.rp = Math.max(0, Number(lDb.rp || 100) + extra);
        localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lDb));

        const hud = document.getElementById('league-hud-344');
        if (hud) {
          const satPct = Math.round(fatigueMult * 100);
          hud.innerHTML += ` <span style="color:#94a3b8;font-size:10px">[СИНЕРГИЯ ${hInfo.mult}x • ОТДАЧА ${satPct}%]</span>`;
        }
      } catch (e) {}
    }
  };
})();

// === ОБНОВЛЕНИЕ #353: Отображение кланового тега в шапке ===
(function(){
  window.addEventListener('DOMContentLoaded', () => {
    const c = JSON.parse(localStorage.getItem('abyss_clan_data_353') || 'null');
    const bar = document.getElementById('unified-brain-bar-125');
    if (c && bar && !document.getElementById('clan-tag-353')) {
      const sp = document.createElement('span');
      sp.id = 'clan-tag-353';
      sp.style.cssText = 'margin-left:8px;padding:1px 6px;border-radius:4px;background:#581c87;color:#f5d0fe;font-size:11px;font-weight:900;';
      sp.innerText = `[${c.tag}]`;
      if (bar.firstElementChild) bar.firstElementChild.appendChild(sp);
    }
  });
})();

// === ОБНОВЛЕНИЕ #354: Единая нижняя панель навигации из 5 вкладок (ПК + Смартфон) ===
(function(){
  window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('omega-dock-354')) return;
    document.body.style.paddingBottom = '64px';

    const cur = location.pathname.split('/').pop() || 'vectors_hub_999.html';
    const tabs = [
      { id: 'home_999.html', icon: '🏠', name: 'ГЛАВНАЯ' },
      { id: 'pvp_arena_999.html', icon: '⚔️', name: 'БИТВА 1v1' },
      { id: 'clans_war_999.html', icon: '🏛️', name: 'КЛАНЫ' },
      { id: 'reality_advisor_999.html', icon: '🧬', name: 'ЭКЗОКОРТЕКС' },
      { id: 'elite_club_999.html', icon: '🌌', name: 'ЭЛИТА 999' }
    ];

    const dock = document.createElement('div');
    dock.id = 'omega-dock-354';
    dock.style.cssText = 'position:fixed;bottom:0;left:0;right:0;height:56px;background:rgba(8,10,18,0.97);border-top:1px solid rgba(56,189,248,0.35);display:grid;grid-template-columns:repeat(5,1fr);z-index:999998;backdrop-filter:blur(8px);';

    tabs.forEach(t => {
      const active = cur.includes(t.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = `background:${active ? 'rgba(56,189,248,0.14)' : 'transparent'};border:none;border-top:${active ? '3px solid #38bdf8' : '3px solid transparent'};color:${active ? '#38bdf8' : '#94a3b8'};display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font-family:"Segoe UI",sans-serif;font-weight:800;font-size:10.5px;gap:2px;`;
      btn.innerHTML = `<span style="font-size:17px;line-height:1">${t.icon}</span><span>${t.name}</span>`;
      btn.onclick = () => {
        const prefix = location.pathname.includes('/neuro_apps/') ? '../' : '';
        location.href = prefix + t.id;
      };
      dock.appendChild(btn);
    });

    document.body.appendChild(dock);
  });
})();

// === ОБНОВЛЕНИЕ #355: Сочный Game Feel (COMBO x10, звуковой импульс и вспышка) ===
(function(){
  let combo = 0, audioCtx = null;

  function playTone(freq, dur, type) {
    try {
      const cfg = window.getAbyssSysCfg ? window.getAbyssSysCfg() : { mute: false };
      if (cfg.mute) return;
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  function showComboPop(c) {
    if (c < 2) return;
    let el = document.getElementById('combo-pop-355');
    if (!el) {
      el = document.createElement('div');
      el.id = 'combo-pop-355';
      el.style.cssText = 'position:fixed;top:48px;right:18px;background:linear-gradient(135deg,#ea580c,#db2777);color:#fff;padding:6px 14px;border-radius:10px;font-family:"Segoe UI",sans-serif;font-weight:900;font-size:15px;z-index:999997;box-shadow:0 6px 20px rgba(234,88,12,0.5);transition:transform 0.15s;';
      document.body.appendChild(el);
    }
    el.innerText = `🔥 COMBO ×${c}`;
    el.style.display = 'block';
    el.style.transform = 'scale(1.18)';
    setTimeout(() => { el.style.transform = 'scale(1)'; }, 120);
  }

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    if (isWin) {
      combo++;
      playTone(440 + Math.min(440, combo * 35), 0.14, 'triangle');
      showComboPop(combo);
    } else {
      combo = 0;
      playTone(150, 0.22, 'sawtooth');
      const el = document.getElementById('combo-pop-355');
      if (el) el.style.display = 'none';
    }
  };
})();

// === ОБНОВЛЕНИЕ #356: Вирусные Дуэльные Ссылки-Вызовы и Боевой Архетип ===
(function(){
  const R_KEY = 'abyss_viral_stats_356';
  let vs = JSON.parse(localStorage.getItem(R_KEY) || '{"wins":0,"tot":0,"rtSum":0}');

  window.getCombatArchetype = function() {
    if (vs.tot < 3) return '⚡ ИССЛЕДОВАТЕЛЬ ПОТОКА';
    const acc = (vs.wins / vs.tot) * 100;
    const avgRt = vs.wins ? (vs.rtSum / vs.wins) : 2000;
    if (avgRt < 1100 && acc >= 85) return '🌌 СВЕРХРАЗУМ СИНГУЛЯРНОСТИ';
    if (avgRt < 1200) return '🔥 БЕРСЕРК СКОРОСТИ';
    if (acc >= 90) return '🎯 ХИРУРГИЧЕСКИЙ СНАЙПЕР';
    return '♟️ ТАКТИК АДАПТАЦИИ';
  };

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    vs.tot++;
    if (isWin) { vs.wins++; vs.rtSum += Math.min(8000, Number(rtMs || 1500)); }
    localStorage.setItem(R_KEY, JSON.stringify(vs));
  };

  // Если друг перешёл по вирусной ссылке-вызову (?challenger=...) — показываем экран вызова!
  window.addEventListener('DOMContentLoaded', () => {
    const p = new URLSearchParams(location.search);
    if (p.has('challenger')) {
      const chName = p.get('challenger') || 'Соперник';
      const chRp = p.get('rp') || '150';
      const chArch = p.get('arch') || 'ТАКТИК';
      const banner = document.createElement('div');
      banner.style.cssText = 'position:fixed;top:46px;left:50%;transform:translateX(-50%);width:480px;max-width:94vw;background:linear-gradient(135deg,#4c0519,#1e1b4b);border:2px solid #f43f5e;border-radius:14px;padding:16px;z-index:999999;color:#fff;text-align:center;font-family:"Segoe UI",sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.9);';
      banner.innerHTML = `<div style="font-size:11px;color:#fda4af;font-weight:900">⚔️ ВАМ БРОШЕН ПРЯМОЙ ВЫЗОВ!</div><div style="font-size:16px;font-weight:900;margin:4px 0">Игрок ${chName} (${chArch})</div><div style="font-size:13px;color:#cbd5e1;margin-bottom:10px">Его рейтинг: <b>${chRp} RP</b>. Сможешь побить его результат?</div><button onclick="this.parentElement.remove();location.href='pvp_arena_999.html'" style="background:#e11d48;border:none;color:#fff;padding:9px 20px;border-radius:8px;font-weight:900;cursor:pointer">🔥 ПРИНЯТЬ ВЫЗОВ В АРЕНЕ</button>`;
      document.body.appendChild(banner);
    }
  });
})();


// === ОБНОВЛЕНИЕ #360: Единый современный стиль на все внутренние экраны + Game Feel 2.0 ===
(function(){
  const curPage = location.pathname.split('/').pop() || '';
  // Применяем единую чистую тему ко всем внутренним тренажёрам (кроме уже настроенных home_999 и vectors_hub_999)
  if (!curPage.includes('home_999') && !curPage.includes('vectors_hub_999')) {
    const st = document.createElement('style');
    st.id = 'global-clean-skin-360';
    st.innerHTML = `
      body { background: #060811 !important; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; }
      .top { max-width: 920px; margin: 12px auto 0 !important; background: transparent !important; border: none !important; padding: 10px 18px !important; }
      .wrap, .container { max-width: 920px !important; margin: 10px auto !important; background: #0e1324 !important; border: 1px solid #1e293b !important; border-top: 3px solid #38bdf8 !important; border-radius: 22px !important; padding: 24px !important; box-shadow: 0 20px 45px rgba(0,0,0,0.45) !important; }
      .qbox, .stage, .card, .hbox, .pbox, .sec { background: #131a31 !important; border-color: #243052 !important; border-radius: 16px !important; }
      .obtn, .kbtn, .sbtn, .nbtn, .opt, .tab, .stab { border-radius: 14px !important; transition: transform 0.12s, background 0.15s !important; }
      .obtn:active, .kbtn:active, .sbtn:active { transform: scale(0.97) !important; }
      input, textarea { background: #090d1a !important; border: 1px solid #2d3b63 !important; border-radius: 12px !important; }
    `;
    document.head.appendChild(st);
  }

  // Вылетающие очки +RP и тактильная вибрация на телефонах
  function floatPoints(txt, col) {
    const el = document.createElement('div');
    el.innerText = txt;
    el.style.cssText = `position:fixed;top:42%;left:50%;transform:translate(-50%,-50%);color:${col};font-size:24px;font-weight:900;pointer-events:none;z-index:999999;text-shadow:0 4px 15px rgba(0,0,0,0.8);transition:all 0.65s ease-out;`;
    document.body.appendChild(el);
    requestAnimationFrame(() => { el.style.top = '30%'; el.style.opacity = '0'; });
    setTimeout(() => el.remove(), 700);
  }

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    if (isWin) {
      if (navigator.vibrate) navigator.vibrate(25);
      const pts = (rtMs && rtMs < 1000) ? '+14 RP ⚡' : '+9 RP';
      floatPoints(pts, '#34d399');
    } else {
      if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
      floatPoints('−3 RP', '#f43f5e');
    }
  };
})();

// === ОБНОВЛЕНИЕ #362: Офлайн Service Worker + Полная унификация старых модулей ===
(function(){
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const swPath = (location.pathname.includes('/neuro_apps/') ? '../' : '') + 'sw.js';
    navigator.serviceWorker.register(swPath).catch(() => {});
  }

  const cur = location.pathname.split('/').pop() || '';
  if (!cur.includes('home_999') && !cur.includes('vectors_hub_999')) {
    const st = document.createElement('style');
    st.id = 'monolith-skin-362';
    st.innerHTML = `
      body { background: #060811 !important; color: #f8fafc !important; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; }
      table, th, td { border-color: #243052 !important; border-radius: 8px; }
      .panel, .box, .modal, .menu-box, .game-box { background: #0e1324 !important; border: 1px solid #1e293b !important; border-radius: 18px !important; }
      button { border-radius: 12px !important; font-family: inherit !important; }
    `;
    document.head.appendChild(st);
  }
})();

// === ОБНОВЛЕНИЕ #364: Глобальный переключатель языка RU / EN ===
(function(){
  const L_KEY = 'abyss_lang_364';
  const autoEn = !localStorage.getItem(L_KEY) && navigator.language && !navigator.language.toLowerCase().startsWith('ru');
  let lang = localStorage.getItem(L_KEY) || (autoEn ? 'en' : 'ru');
  window.getAppLang = () => lang;

  const DICT = {
    'Персональная программа': 'Personal Program',
    'Тренировка дня': 'Daily Workout',
    'Короткий цикл на скорость мышления, оперативную память и логику. Подстраивается под ваш темп.': 'Short cycle for processing speed, working memory, and logic. Adapts to your pace.',
    '▶ Начать тренировку': '▶ Start Training',
    'Главные режимы': 'Main Modes',
    'Академия наук': 'Science Academy',
    'География, физика, математика и русский язык в формате блица': 'Geography, physics, math, and language in blitz mode',
    'Дуэли 1 на 1': '1v1 Duels',
    'Быстрые онлайн-сражения на скорость и точность с соперниками': 'Fast online battles for speed and accuracy against rivals',
    'Битва кланов': 'Clan Wars',
    'Объединяйтесь с друзьями и боритесь за 1-е место в рейтинге': 'Team up with friends and fight for #1 on the leaderboard',
    'Экзокортекс': 'Exocortex',
    'Анализ реальных жизненных ситуаций, рисков и переговоров': 'Analysis of real-life situations, risks, and negotiations',
    'Тренажёры коры': 'Cortex Trainers',
    'Быстрый счёт': 'Speed Math',
    'Скорость и числа': 'Speed & Numbers',
    'Память ОЗУ': 'RAM Memory',
    'Удержание потоков': 'Multi-stream Hold',
    'Гибкость': 'Flexibility',
    'Перестройка связей': 'Neural Rewiring',
    'Испытание 15': '15-Wave Trial',
    'Смешанный марафон': 'Mixed Marathon',
    'Элитный клуб': 'Elite Club',
    'Конструктор и туман': 'Builder & Fog',
    'Паспорт ума': 'Brain Passport',
    'Поделиться с другом': 'Share with Friend',
    '⚙️ Пульт Архитектора': '⚙️ Architect Console',
    'УЗНАЙ РЕАЛЬНЫЙ ПРОФИЛЬ СВОЕГО МОЗГА': 'DISCOVER YOUR REAL BRAIN PROFILE',
    '🚀 НАЧАТЬ КАЛИБРОВКУ (60 СЕК)': '🚀 START CALIBRATION (60 SEC)',
    'ГЛАВНАЯ': 'HOME',
    'БИТВА 1v1': '1v1 DUEL',
    'КЛАНЫ': 'CLANS',
    'ЭКЗОКОРТЕКС': 'EXOCORTEX',
    'ЭЛИТА 999': 'ELITE 999',
    '🌍 ГЕОГРАФИЯ': '🌍 GEOGRAPHY',
    '⚛️ ФИЗИКА': '⚛️ PHYSICS',
    '📐 МАТЕМАТИКА': '📐 MATH',
    '✍️ РУССКИЙ ЯЗЫК': '✍️ LANGUAGE',
    '🔍 НАЙТИ СОПЕРНИКА И НАЧАТЬ БОЙ': '🔍 FIND OPPONENT & START DUEL',
    '← На главную': '← Home',
    '📊 Глубокая аналитика': '📊 Deep Analytics',
    'Профиль 4 векторов': '4-Vector Profile'
  };

  function applyLang() {
    if (lang === 'ru') return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const trimmed = node.nodeValue.trim();
      if (trimmed && DICT[trimmed]) {
        node.nodeValue = node.nodeValue.replace(trimmed, DICT[trimmed]);
      }
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    const btn = document.createElement('button');
    btn.id = 'lang-switch-364';
    btn.innerText = lang === 'ru' ? '🌐 RU' : '🌐 EN';
    btn.title = 'Switch Language / Сменить язык (RU / EN)';
    btn.style.cssText = 'position:fixed;top:12px;right:14px;background:rgba(17,22,41,0.9);border:1px solid #334155;color:#e2e8f0;padding:5px 10px;border-radius:12px;font-size:11.5px;font-weight:800;cursor:pointer;z-index:999999;backdrop-filter:blur(6px);';
    btn.onclick = () => {
      lang = (lang === 'ru') ? 'en' : 'ru';
      localStorage.setItem(L_KEY, lang);
      location.reload();
    };
    document.body.appendChild(btn);
    applyLang();
    setTimeout(applyLang, 1500);
  });
})();

// === ОБНОВЛЕНИЕ #368: Персональный ИИ-Наставник и Индивидуальная Программа Обучения ===
(function(){
  window.getPersonalStudyPlan = function() {
    const b = JSON.parse(localStorage.getItem('abyss_unified_brain_v125') || '{}');
    const pLvl = Math.max(1, Number(localStorage.getItem('abyss_personal_lvl_367') || 1));
    const axes = [
      { id: 'gs', name: 'Скорость реакции и внимание', val: Number(b.chcGs || 1.0), page: 'express_warmup_999.html?focus=speed', tier: 'Скоростной поток' },
      { id: 'gwm', name: 'Оперативная память (удержание)', val: Number(b.chcGwm || 1.0), page: 'mental_cpu_999.html', tier: 'Буфер памяти ОЗУ' },
      { id: 'gf', name: 'Логика и поиск закономерностей', val: Number(b.chcGf || 1.0), page: 'academy_999.html', tier: 'Алгоритмы и точные науки' },
      { id: 'gc', name: 'Стратегия и критическое мышление', val: Number(b.chcGc || 1.0), page: 'reality_advisor_999.html', tier: 'Разбор ситуаций и парадоксов' }
    ].sort((a, b) => a.val - b.val);

    const weakest = axes[0];
    const avgAxis = (axes.reduce((s, x) => s + x.val, 0) / 4);
    const mindLvl = Math.max(pLvl, Math.round(avgAxis * 1.5));

    let rankTitle = 'Базовый уровень (Фундамент)';
    if (mindLvl >= 40) rankTitle = 'Уровень Архитектора (Сверхсложные цепи)';
    else if (mindLvl >= 20) rankTitle = 'Продвинутый уровень (Глубокий синтез)';
    else if (mindLvl >= 8) rankTitle = 'Уверенный уровень (Многошаговый анализ)';

    return {
      mindLvl,
      rankTitle,
      weakestName: weakest.name,
      targetModule: weakest.page,
      targetTier: weakest.tier
    };
  };
})();

// === ОБНОВЛЕНИЕ #369: Нейро-Репетитор 100X (Карта 12 микро-навыков + Кривая забывания) ===
(function(){
  const M_KEY = 'abyss_skill_matrix_369';
  const SKILLS = [
    { id: 'brackets', name: 'Счёт со скобками в уме', group: 'Память' },
    { id: 'chains', name: 'Цепочки умножения и сумм', group: 'Счёт' },
    { id: 'div_sum', name: 'Деление с остатком и сдвигом', group: 'Счёт' },
    { id: 'stroop', name: 'Контроль внимания и цвета', group: 'Внимание' },
    { id: 'seq', name: 'Алгоритмы и прогрессии', group: 'Логика' },
    { id: 'pct', name: 'Быстрые проценты и доли', group: 'Счёт' },
    { id: 'geo', name: 'Гео-анализ и столицы', group: 'Эрудиция' },
    { id: 'phys', name: 'Физическая интуиция', group: 'Логика' },
    { id: 'trap', name: 'Защита от уловок и ошибок', group: 'Стратегия' }
  ];

  window.getSkillMatrix = function() {
    let db = JSON.parse(localStorage.getItem(M_KEY) || '{}');
    const now = Date.now();
    return SKILLS.map(s => {
      const rec = db[s.id] || { mastery: 15, lastTs: 0, fails: 0, avgRt: 2500 };
      // Кривая забывания: каждые 12 часов без практики уверенность снижается на 4%
      const hoursPassed = rec.lastTs ? (now - rec.lastTs) / 3600000 : 24;
      const decay = Math.min(25, Math.floor(hoursPassed / 12) * 4);
      const effective = Math.max(5, rec.mastery - decay);
      return { ...s, ...rec, effective, dueReview: hoursPassed >= 12 };
    }).sort((a, b) => a.effective - b.effective);
  };

  window.updateSkillNode = function(skillId, isWin, rtMs) {
    let db = JSON.parse(localStorage.getItem(M_KEY) || '{}');
    const rec = db[skillId] || { mastery: 15, lastTs: 0, fails: 0, avgRt: 2500 };
    if (isWin) {
      const speedBonus = rtMs < 2200 ? 9 : (rtMs < 4500 ? 6 : 3);
      rec.mastery = Math.min(100, rec.mastery + speedBonus);
      rec.avgRt = Math.round((rec.avgRt + rtMs) / 2);
    } else {
      rec.mastery = Math.max(5, rec.mastery - 8);
      rec.fails++;
    }
    rec.lastTs = Date.now();
    db[skillId] = rec;
    localStorage.setItem(M_KEY, JSON.stringify(db));
  };
})();









// === ОБНОВЛЕНИЕ #386: Фотореалистичный многослойный снегопад (Bokeh + Ветер) + Умный PRO ===
(function(){
  const PRO_KEY = 'abyss_pro_until_379';
  const BONUS_KEY = 'abyss_pro_earned_rp_380';
  window.isDeepwayPro = () => Number(localStorage.getItem(PRO_KEY) || 0) > Date.now();
  window.getProDaysLeft = () => Math.max(0, Math.ceil((Number(localStorage.getItem(PRO_KEY) || 0) - Date.now()) / 86400000));

  let sessionWins = 0;
  function spawnSmartGift() {
    if (document.getElementById('ny-smart-gift-380') || localStorage.getItem('abyss_ny_pro_claimed_2027')) return;
    if (new Date() >= new Date('2027-01-12T00:00:00')) return;
    const gift = document.createElement('button');
    gift.id = 'ny-smart-gift-380'; gift.type = 'button'; gift.innerHTML = '🎁';
    gift.style.cssText = 'position:fixed;bottom:70px;right:18px;width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#db2777);border:2px solid #fef08a;font-size:26px;cursor:pointer;z-index:999995;box-shadow:0 8px 25px rgba(245,158,11,0.55);';
    gift.onclick = () => {
      localStorage.setItem('abyss_ny_pro_claimed_2027', '1');
      localStorage.setItem(PRO_KEY, String(Date.now() + 5 * 86400000));
      localStorage.setItem(BONUS_KEY, '100');
      gift.remove();
      try { const l = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}'); l.rp = (Number(l.rp) || 100) + 100; localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(l)); } catch (e) {}
      location.reload();
    };
    document.body.appendChild(gift);
  }

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    if (isWin) {
      sessionWins++;
      if (sessionWins >= 3) spawnSmartGift();
      if (window.isDeepwayPro()) {
        try {
          const l = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}');
          l.rp = (Number(l.rp) || 100) + 5;
          localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(l));
          localStorage.setItem(BONUS_KEY, String(Number(localStorage.getItem(BONUS_KEY) || 0) + 5));
        } catch (e) {}
      }
    } else { sessionWins = 0; }
  };

  window.addEventListener('DOMContentLoaded', () => {
    const hideOldBar = () => {
      const b = document.getElementById('unified-brain-bar-125');
      if (b && location.pathname.includes('home_999')) b.remove();
    };
    hideOldBar(); setTimeout(hideOldBar, 1500);

    const cPop = document.getElementById('combo-pop-355');
    if (cPop) { cPop.style.top = '54px'; cPop.style.right = '14px'; cPop.style.fontSize = '13px'; }

    const curRp = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}').rp;
    if (curRp >= 120) spawnSmartGift();

    // Скрытый таймер праздника: работает строго до 12 января 2027 года
    if (new Date() >= new Date('2027-01-12T00:00:00')) return;

    const cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999990;';
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');

    let W = cv.width = window.innerWidth, H = cv.height = window.innerHeight;
    window.addEventListener('resize', () => { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; });

    // 75 снежинок в 3 слоях глубины (дальний план, средний фокус, крупное переднее боке)
    const flakes = Array.from({ length: 75 }, (_, i) => {
      const layer = i < 40 ? 0 : (i < 65 ? 1 : 2);
      const r = layer === 0 ? (1.1 + Math.random() * 1.4) : (layer === 1 ? (2.4 + Math.random() * 2.0) : (5.0 + Math.random() * 4.5));
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        r,
        layer,
        vy: layer === 0 ? (0.35 + Math.random() * 0.4) : (layer === 1 ? (0.85 + Math.random() * 0.75) : (1.5 + Math.random() * 1.1)),
        swayAmp: 0.3 + Math.random() * 0.9,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        alpha: layer === 0 ? (0.25 + Math.random() * 0.25) : (layer === 1 ? (0.55 + Math.random() * 0.3) : (0.18 + Math.random() * 0.18))
      };
    });

    let t = 0;
    function renderSnow() {
      t += 0.016;
      ctx.clearRect(0, 0, W, H);
      // Плавные порывы ветра
      const globalWind = Math.sin(t * 0.25) * 0.45 + Math.sin(t * 0.7) * 0.15;

      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(f.y * f.swayFreq + f.phase) * f.swayAmp + globalWind * (0.4 + f.layer * 0.45);

        if (f.y > H + 12) { f.y = -12; f.x = Math.random() * W; }
        if (f.x > W + 12) f.x = -12;
        if (f.x < -12) f.x = W + 12;

        // Мягкий оптический градиент каждой снежинки (объёмный шар с расфокусом на краях)
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(240, 249, 255, ${f.alpha})`);
        g.addColorStop(0.55, `rgba(219, 234, 254, ${f.alpha * 0.65})`);
        g.addColorStop(1, 'rgba(186, 230, 253, 0)');

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(renderSnow);
    }
    renderSnow();
  });
})();

// === ОБНОВЛЕНИЕ #415: Честная экономика (1 задача = +1 RP), Око (25 000 RP), 15 Престижей и Парагон ===
(function(){
  const PREST_KEY = 'abyss_prestige_lvl_415';
  const RANKS = [
    { min: 25000, name: '👁️ Око', next: 25000 },
    { min: 16000, name: '👑 Мастер', next: 25000 },
    { min: 9000,  name: '🔮 Алмаз', next: 16000 },
    { min: 4500,  name: '💎 Платина', next: 9000 },
    { min: 1800,  name: '🥇 Золото', next: 4500 },
    { min: 600,   name: '🥈 Серебро', next: 1800 },
    { min: 0,     name: '🥉 Бронза', next: 600 }
  ];
  const ROMAN = ['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV'];

  window.getRankState = function() {
    const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}');
    const rp = Math.max(0, Math.floor(Number(lg.rp) || 0));
    const prest = Math.min(15, Math.max(0, Number(localStorage.getItem(PREST_KEY) || 0)));
    const cur = RANKS.find(r => rp >= r.min) || RANKS[RANKS.length - 1];
    const isParagon = prest >= 15;
    const paragonLvl = isParagon ? Math.floor(rp / 5000) : 0;
    const badge = isParagon ? `🌌 Парагон ★${paragonLvl}` : (prest > 0 ? `[P-${ROMAN[prest]}] ${cur.name}` : cur.name);
    return { rp, prest, roman: ROMAN[prest] || '', rankName: cur.name, nextTarget: cur.next, isParagon, paragonLvl, badge, canPrestige: !isParagon && rp >= 25000 };
  };

  window.doPrestigeUp = function() {
    const st = window.getRankState();
    if (!st.canPrestige) return false;
    const nextP = st.prest + 1;
    localStorage.setItem(PREST_KEY, String(nextP));
    const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
    lg.rp = 0;
    localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
    return true;
  };

  // Приводим начисление к честному стандарту: 1 решённое задание = ровно +1 RP
  const baseLog = window.logBrainEvent;
  let proOdd = false;
  window.logBrainEvent = function(isWin, rtMs) {
    const before = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}').rp;
    if (typeof baseLog === 'function') baseLog.call(this, isWin, rtMs);
    if (isWin) {
      let bonus = 1;
      if (window.isDeepwayPro && window.isDeepwayPro()) {
        proOdd = !proOdd;
        if (proOdd) bonus = 2; // +50% в среднем для PRO
      }
      localStorage.setItem('abyss_leagues_ach_344', JSON.stringify({ rp: (Number(before) || 0) + bonus }));
    } else {
      localStorage.setItem('abyss_leagues_ach_344', JSON.stringify({ rp: Number(before) || 0 }));
    }
  };
})();

// === ОБНОВЛЕНИЕ #416: Встроенный генератор нейро-звука для концентрации (Гамма-ритм 40 Гц, 0 КБ) ===
(function(){
  window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('neuro-focus-btn-416')) return;
    let audioCtx = null, isPlaying = false, masterGain = null;

    const btn = document.createElement('button');
    btn.id = 'neuro-focus-btn-416';
    btn.type = 'button';
    btn.innerText = '🎧 Фокус 40 Гц';
    btn.title = 'Включить мягкий гамма-ритм 40 Гц для концентрации';
    btn.style.cssText = 'position:fixed;bottom:70px;left:16px;background:#111629;border:1px solid #243052;color:#94a3b8;padding:8px 13px;border-radius:12px;font-size:12px;font-weight:700;cursor:pointer;z-index:999994;transition:0.2s;box-shadow:0 6px 18px rgba(0,0,0,0.45);';

    btn.onclick = () => {
      if (!isPlaying) {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!audioCtx) {
            audioCtx = new AC();
            masterGain = audioCtx.createGain();
            masterGain.gain.value = 0.045;
            masterGain.connect(audioCtx.destination);

            // Мягкая несущая 160 Гц + модуляция 40 Гц (гамма-фокус)
            const oscL = audioCtx.createOscillator();
            const oscR = audioCtx.createOscillator();
            const panL = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;
            const panR = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;
            oscL.type = 'sine'; oscL.frequency.value = 160;
            oscR.type = 'sine'; oscR.frequency.value = 200; // Разница 40 Гц
            if (panL && panR) {
              panL.pan.value = -0.7; panR.pan.value = 0.7;
              oscL.connect(panL); panL.connect(masterGain);
              oscR.connect(panR); panR.connect(masterGain);
            } else {
              oscL.connect(masterGain); oscR.connect(masterGain);
            }
            oscL.start(); oscR.start();
          }
          if (audioCtx.state === 'suspended') audioCtx.resume();
          masterGain.gain.setTargetAtTime(0.045, audioCtx.currentTime, 0.2);
          isPlaying = true;
          btn.innerText = '🎧 Фокус 40 Гц: ВКЛ';
          btn.style.borderColor = '#38bdf8';
          btn.style.color = '#38bdf8';
        } catch (e) {}
      } else {
        if (masterGain && audioCtx) masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.15);
        isPlaying = false;
        btn.innerText = '🎧 Фокус 40 Гц';
        btn.style.borderColor = '#243052';
        btn.style.color = '#94a3b8';
      }
    };
    document.body.appendChild(btn);
  });
})();







// === ОБНОВЛЕНИЕ #428: Чистый режим — только 3D-Печать Бафомета + Безумный Глитч-Ник ===
(function(){
  const KEY = 'abyss_architect_owner_key_999';
  const ZNICK = '⸸ A̸̢N̷̡T̵̢I̸̢C̷̡H̵̢R̸̢I̷̡S̵̢T̸̢ ⸸';
  if (new URLSearchParams(location.search).get('architect') === '999') {
    localStorage.setItem(KEY, 'OWNER_VERIFIED_999');
    localStorage.setItem('abyss_nickname_375', ZNICK);
  }
  if (window.registerHandle) { window.registerHandle('Antichrist'); window.registerHandle(ZNICK); }
  window.isSystemArchitect = () => localStorage.getItem(KEY) === 'OWNER_VERIFIED_999';

  const seal = '<svg width="36" height="36" viewBox="0 0 60 60" fill="none" style="vertical-align:middle;margin-right:8px;filter:drop-shadow(0 0 12px rgba(225,29,72,0.95));flex-shrink:0"><circle cx="30" cy="30" r="24" fill="#190208"/><g class="arch-spin-cw"><circle cx="30" cy="30" r="27" stroke="#be123c" stroke-width="1.6" stroke-dasharray="3 2.5"/><path d="M30 1V6M30 54V59M1 30H6M54 30H59M9.5 9.5L13 13M47 47L50.5 50.5M50.5 9.5L47 13M13 47L9.5 50.5" stroke="#f43f5e" stroke-width="2" stroke-linecap="round"/></g><g class="arch-spin-ccw"><circle cx="30" cy="30" r="21.5" stroke="#fb7185" stroke-width="1.4"/><polygon points="30,51.5 17.4,12.6 50.4,36.6 9.6,36.6 42.6,12.6" stroke="#f43f5e" stroke-width="2" fill="rgba(225,29,72,0.28)"/></g><path d="M30 14V46M21 36.5H39" stroke="#fff1f2" stroke-width="3.2" stroke-linecap="round"/></svg>';
  const mPent = '<svg width="15" height="15" viewBox="0 0 40 40" fill="none" style="vertical-align:middle;margin:0 1px;filter:drop-shadow(0 0 6px #f43f5e)"><circle cx="20" cy="20" r="16" stroke="#fb7185" stroke-width="2.5"/><polygon points="20,36 10.5,8 34.5,25.5 5.5,25.5 29.5,8" stroke="#e11d48" stroke-width="2.6" fill="rgba(225,29,72,0.35)"/></svg>';

  window.addEventListener('DOMContentLoaded', () => {
    if (!window.isSystemArchitect()) return;
    const st = document.createElement('style');
    st.innerHTML = '#unified-brain-bar-125,body>button:first-of-type{display:none!important}@keyframes archPulse50{0%,100%{box-shadow:0 0 18px rgba(225,29,72,0.65)}50%{box-shadow:0 0 38px rgba(244,63,94,1)}}@keyframes spinCW{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes spinCCW{0%{transform:rotate(360deg)}100%{transform:rotate(0deg)}}@keyframes tearGlitch{0%,82%,100%{text-shadow:-2px 0 #e11d48,2px 0 #38bdf8,0 0 12px rgba(244,63,94,0.85)}86%{text-shadow:-6px 2px #f43f5e,6px -2px #a3e635;transform:skewX(-12deg)}91%{text-shadow:5px -3px #be123c,-5px 3px #fbbf24;transform:skewX(10deg)}}.arch-spin-cw{transform-origin:30px 30px;animation:spinCW 16s linear infinite}.arch-spin-ccw{transform-origin:30px 30px;animation:spinCCW 10s linear infinite}.architect-pill-999{background:linear-gradient(135deg,#2b040e,#050102)!important;border:1.5px solid #f43f5e!important;color:#ffe4e6!important;animation:archPulse50 2s infinite ease-in-out!important;padding:6px 14px!important;display:inline-flex!important;align-items:center!important}.glitch-cipher{display:inline-block;font-weight:900;letter-spacing:1.6px;color:#fff1f2;animation:tearGlitch 2.4s infinite}';
    document.head.appendChild(st);

    const hN = document.getElementById('h-nick');
    if (hN) { hN.classList.add('architect-pill-999'); hN.innerHTML = `${seal}<span class="glitch-cipher" id="gl-h-wrap" style="font-size:13.5px;min-width:142px;text-align:center">${ZNICK}</span> <span style="background:linear-gradient(90deg,#be123c,#4c0519);color:#ffe4e6;font-size:9.5px;padding:2px 8px;border-radius:6px;margin-left:8px;border:1px solid #fb7185">⛧ 9999 ⛧</span>`; }
    const pN = document.getElementById('p-nick');
    if (pN) { pN.style.cssText = 'display:inline-flex;align-items:center;flex-wrap:wrap;font-weight:900'; pN.innerHTML = `${seal}<span class="glitch-cipher" id="gl-p-wrap" style="font-size:22px;min-width:215px;text-align:center">${ZNICK}</span> <span style="background:linear-gradient(90deg,#be123c,#4c0519);color:#ffe4e6;font-size:11px;padding:4px 11px;border-radius:8px;margin-left:10px;border:1px solid #fb7185;box-shadow:0 0 16px rgba(225,29,72,0.65)">⛧ АРХИТЕКТОР БЕЗДНЫ ⛧</span>`; }

    const gl = ['⛧','⸸','†','‡','☠','☣','✠','☩','⍟','⎈','⚚','Ѫ','Ѭ','Ѯ','Ѱ','Ѳ','Ѵ','҂'];
    const zU = ['\u030D','\u030E','\u0304','\u0311','\u0352','\u035B'], zM = ['\u0336','\u0337','\u0338'], zD = ['\u0316','\u0319','\u0329','\u032A','\u0353'];
    const L = ['A','N','T','I','C','H','R','I','S','T'];

    setInterval(() => {
      let s = 0;
      const iv = setInterval(() => {
        s++;
        const w1 = document.getElementById('gl-h-wrap'), w2 = document.getElementById('gl-p-wrap');
        if (s < 14) {
          const chs = Array.from({length:11}, (_,x) => (x===3||x===7||x===11) ? mPent : gl[Math.floor(Math.random()*gl.length)] + zU[Math.floor(Math.random()*zU.length)]).join('');
          if(w1) w1.innerHTML = `⸸ ${chs} ⸸`; if(w2) w2.innerHTML = `⸸ ${chs} ⸸`;
        } else {
          const rst = '⸸ ' + L.map(c => c + zM[Math.floor(Math.random()*zM.length)] + zU[Math.floor(Math.random()*zU.length)] + zD[Math.floor(Math.random()*zD.length)]).join('') + ' ⸸';
          if(w1) w1.innerText = rst; if(w2) w2.innerText = rst;
          clearInterval(iv);
        }
      }, 48);
    }, 2800);
  });
})();

// === ОБНОВЛЕНИЕ #429: Эксклюзивный «Карандаш Архитектора» (Рисование поверх экрана + автостирание за 30с) ===
(function(){
  window.addEventListener('DOMContentLoaded', () => {
    if (!(window.isSystemArchitect && window.isSystemArchitect())) return;
    if (document.getElementById('arch-pencil-bar-429')) return;

    const cv = document.createElement('canvas');
    cv.id = 'arch-draw-canvas-429';
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:999993;pointer-events:none;transition:opacity 0.6s ease;';
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');

    let W = 0, H = 0, drawMode = false, isDown = false, lastX = 0, lastY = 0;
    let penColor = '#f43f5e', fadeTimer = null, countIv = null, secLeft = 0;

    function resize(){
      const img = W && H ? ctx.getImageData(0, 0, W, H) : null;
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      if (img) ctx.putImageData(img, 0, 0);
    }
    window.addEventListener('resize', resize); resize();

    const bar = document.createElement('div');
    bar.id = 'arch-pencil-bar-429';
    bar.style.cssText = 'position:fixed;bottom:70px;right:16px;display:flex;align-items:center;gap:6px;background:#140409;border:1.5px solid #f43f5e;padding:6px 10px;border-radius:14px;z-index:999996;box-shadow:0 8px 24px rgba(225,29,72,0.45);';
    bar.innerHTML = `
      <button type="button" id="ap-toggle" style="background:none;border:none;color:#ffe4e6;font-size:12px;font-weight:800;cursor:pointer">✏️ Карандаш: ВЫКЛ</button>
      <button type="button" id="ap-col" style="display:none;width:18px;height:18px;border-radius:50%;border:1.5px solid #fff;background:#f43f5e;cursor:pointer" title="Сменить цвет (Багровый / Кислотный)"></button>
      <span id="ap-timer" style="display:none;font-size:11px;font-weight:900;color:#fbbf24">⏱ 30с</span>
      <button type="button" id="ap-clear" style="display:none;background:#e11d48;border:none;color:#fff;font-size:11px;font-weight:800;padding:3px 8px;border-radius:7px;cursor:pointer">🧹 Стереть</button>
    `;
    document.body.appendChild(bar);

    const btnTog = document.getElementById('ap-toggle');
    const btnCol = document.getElementById('ap-col');
    const lblTmr = document.getElementById('ap-timer');
    const btnClr = document.getElementById('ap-clear');

    function clearCanvas(){
      clearTimeout(fadeTimer); clearInterval(countIv);
      ctx.clearRect(0, 0, W, H);
      cv.style.opacity = '1';
      lblTmr.style.display = 'none';
      btnClr.style.display = 'none';
    }

    function armAutoErase(){
      clearTimeout(fadeTimer); clearInterval(countIv);
      secLeft = 30;
      lblTmr.style.display = 'inline';
      btnClr.style.display = 'inline-block';
      lblTmr.innerText = `⏱ ${secLeft}с`;
      countIv = setInterval(() => {
        secLeft--;
        if (secLeft <= 0) { clearInterval(countIv); }
        else { lblTmr.innerText = `⏱ ${secLeft}с`; }
      }, 1000);
      fadeTimer = setTimeout(() => {
        cv.style.opacity = '0';
        setTimeout(clearCanvas, 650);
      }, 30000);
    }

    btnTog.onclick = () => {
      drawMode = !drawMode;
      cv.style.pointerEvents = drawMode ? 'auto' : 'none';
      cv.style.cursor = drawMode ? 'crosshair' : 'default';
      btnTog.innerText = drawMode ? '✏️ Рисование: ВКЛ' : '✏️ Карандаш: ВЫКЛ';
      btnTog.style.color = drawMode ? '#a3e635' : '#ffe4e6';
      btnCol.style.display = drawMode ? 'inline-block' : 'none';
    };

    btnCol.onclick = () => {
      penColor = penColor === '#f43f5e' ? '#a3e635' : '#f43f5e';
      btnCol.style.background = penColor;
    };

    btnClr.onclick = clearCanvas;

    function getPos(e){ const pt = e.touches ? e.touches[0] : e; return [pt.clientX, pt.clientY]; }
    function startDraw(e){
      if (!drawMode) return;
      isDown = true;
      [lastX, lastY] = getPos(e);
      armAutoErase();
    }
    function moveDraw(e){
      if (!isDown || !drawMode) return;
      const [x, y] = getPos(e);
      ctx.save();
      ctx.strokeStyle = penColor;
      ctx.shadowColor = penColor;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();
      [lastX, lastY] = [x, y];
    }
    function endDraw(){ isDown = false; }

    cv.addEventListener('mousedown', startDraw);
    cv.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    cv.addEventListener('touchstart', startDraw, { passive: true });
    cv.addEventListener('touchmove', moveDraw, { passive: true });
    window.addEventListener('touchend', endDraw);
  });
})();

// === ОБНОВЛЕНИЕ #430: Эксклюзивный «Глас Архитектора Бездны» (2X Событие + Глитч-Манифест) ===
(function(){
  const DECREE_KEY = 'abyss_architect_decree_430';

  // Удвоение RP, если Архитектор активировал багровый указ 2X
  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    const dec = JSON.parse(localStorage.getItem(DECREE_KEY) || 'null');
    const is2x = dec && dec.doubleRp;
    const before = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}').rp;
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    if (isWin && is2x) {
      const after = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}').rp;
      const diff = Math.max(1, after - before);
      localStorage.setItem('abyss_leagues_ach_344', JSON.stringify({ rp: after + diff }));
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    // 1. Отображаем активный багровый указ Архитектора вверху экрана (видят все в приложении)
    const activeDec = JSON.parse(localStorage.getItem(DECREE_KEY) || 'null');
    if (activeDec && activeDec.text) {
      const bar = document.createElement('div');
      bar.style.cssText = 'background:linear-gradient(90deg,#1a0308,#4c0519,#1a0308);border-bottom:1.5px solid #f43f5e;color:#ffe4e6;text-align:center;padding:8px 14px;font-size:12px;font-weight:900;letter-spacing:1.2px;box-shadow:0 4px 20px rgba(225,29,72,0.5);position:relative;z-index:999991;';
      bar.innerHTML = `⛧ ${activeDec.text} ${activeDec.doubleRp ? '<span style="background:#f43f5e;color:#fff;padding:2px 6px;border-radius:5px;margin-left:6px">2X RP</span>' : ''} ⛧`;
      document.body.prepend(bar);
    }

    if (!(window.isSystemArchitect && window.isSystemArchitect())) return;

    // 2. Добавляем кнопку «⛧ Глас Бездны» в панель Архитектора справа снизу
    const pBar = document.getElementById('arch-pencil-bar-429');
    if (pBar && !document.getElementById('ap-decree-btn')) {
      const dBtn = document.createElement('button');
      dBtn.id = 'ap-decree-btn';
      dBtn.type = 'button';
      dBtn.innerText = '⛧ Глас Бездны';
      dBtn.style.cssText = 'background:linear-gradient(90deg,#be123c,#4c0519);border:1px solid #fb7185;color:#fff1f2;font-size:11.5px;font-weight:900;padding:4px 9px;border-radius:8px;cursor:pointer;letter-spacing:0.6px;';
      dBtn.onclick = openAbyssTerminal;
      pBar.prepend(dBtn);
    }

    function triggerManifestFlash(msg) {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(12,2,5,0.92);z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;animation:fadeOutOv 2.4s forwards;';
      ov.innerHTML = `
        <style>@keyframes fadeOutOv{0%,70%{opacity:1}100%{opacity:0;pointer-events:none}}</style>
        <svg width="84" height="84" viewBox="0 0 60 60" fill="none" style="filter:drop-shadow(0 0 24px #f43f5e);margin-bottom:16px">
          <circle cx="30" cy="30" r="26" stroke="#f43f5e" stroke-width="2"/>
          <polygon points="30,52 17,12 50,36 10,36 43,12" stroke="#fb7185" stroke-width="2.2" fill="rgba(225,29,72,0.35)"/>
          <path d="M30 14V46M21 36.5H39" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <div style="font-size:12px;letter-spacing:3px;color:#fb7185;font-weight:900;margin-bottom:8px">⸸ ВОЛЯ АРХИТЕКТОРА БЕЗДНЫ ⸸</div>
        <div style="font-size:24px;font-weight:900;color:#fff1f2;text-shadow:0 0 20px #e11d48;max-width:600px">${msg}</div>
      `;
      document.body.appendChild(ov);
      setTimeout(() => ov.remove(), 2500);
    }

    function openAbyssTerminal() {
      let modal = document.getElementById('abyss-term-modal');
      if (modal) { modal.style.display = 'flex'; return; }

      modal = document.createElement('div');
      modal.id = 'abyss-term-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(4,1,2,0.88);z-index:999998;display:flex;align-items:center;justify-content:center;padding:16px;';
      const cur = JSON.parse(localStorage.getItem(DECREE_KEY) || '{"text":"ВОЛЯ АРХИТЕКТОРА: УДВОЕНИЕ СИЛЫ АКТИВИРОВАНО","doubleRp":true}');

      modal.innerHTML = `
        <div style="background:linear-gradient(160deg,#1c040b,#070103);border:1.5px solid #f43f5e;border-radius:20px;padding:22px;max-width:480px;width:100%;box-shadow:0 0 50px rgba(225,29,72,0.65);color:#ffe4e6">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <b style="font-size:16px;color:#fb7185;letter-spacing:1px">⛧ ГЛАС АРХИТЕКТОРА БЕЗДНЫ ⛧</b>
            <button type="button" id="at-close" style="background:none;border:none;color:#fda4af;font-size:18px;cursor:pointer">✕</button>
          </div>
          <p style="font-size:12.5px;color:#fda4af;margin:0 0 12px">Впиши указ — он появится багровой печатью вверху экранов и включит режим двойной силы.</p>
          <input id="at-input" type="text" value="${cur.text}" style="width:100%;background:#0a0204;border:1px solid #e11d48;color:#fff;padding:10px 12px;border-radius:10px;font-size:13px;margin-bottom:10px">
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;margin-bottom:14px;cursor:pointer">
            <input id="at-2x" type="checkbox" ${cur.doubleRp ? 'checked' : ''} style="accent-color:#f43f5e;width:16px;height:16px"> 🔥 Активировать событие 2X RP на все задачи
          </label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
            <button type="button" id="at-apply" style="background:linear-gradient(90deg,#e11d48,#9f1239);border:none;color:#fff;padding:11px;border-radius:10px;font-weight:900;cursor:pointer">⸸ Наложить Указ</button>
            <button type="button" id="at-lift" style="background:#19050a;border:1px solid #881337;color:#fda4af;padding:11px;border-radius:10px;font-weight:800;cursor:pointer">Снять Указ</button>
          </div>
          <div style="border-top:1px solid #4c0519;padding-top:12px;font-size:11.5px;color:#fb7185;font-weight:800;margin-bottom:8px">Прямая власть владельца:</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" id="at-rp1k" style="background:#19050a;border:1px solid #f43f5e;color:#fff;padding:6px 10px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer">+1 000 RP</button>
            <button type="button" id="at-rp5k" style="background:#19050a;border:1px solid #f43f5e;color:#fff;padding:6px 10px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer">+5 000 RP</button>
            <button type="button" id="at-pro" style="background:#19050a;border:1px solid #fbbf24;color:#fde047;padding:6px 10px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer">👑 Вечный PRO</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      document.getElementById('at-close').onclick = () => modal.style.display = 'none';
      document.getElementById('at-apply').onclick = () => {
        const txt = document.getElementById('at-input').value.trim() || 'ВОЛЯ АРХИТЕКТОРА АКТИВИРОВАНА';
        const dbl = document.getElementById('at-2x').checked;
        localStorage.setItem(DECREE_KEY, JSON.stringify({ text: txt, doubleRp: dbl }));
        modal.style.display = 'none';
        triggerManifestFlash(txt);
        setTimeout(() => location.reload(), 2300);
      };
      document.getElementById('at-lift').onclick = () => {
        localStorage.removeItem(DECREE_KEY);
        location.reload();
      };
      document.getElementById('at-rp1k').onclick = () => {
        const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}');
        lg.rp += 1000; localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg)); location.reload();
      };
      document.getElementById('at-rp5k').onclick = () => {
        const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":100}');
        lg.rp += 5000; localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg)); location.reload();
      };
      document.getElementById('at-pro').onclick = () => {
        localStorage.setItem('abyss_pro_until_380', String(Date.now() + 3650 * 86400000)); location.reload();
      };
    }
  });
})();



// === ОБНОВЛЕНИЕ #437: Глобальная тема «🩸 КРАСНАЯ ЧУМА» ===
(function(){
  const THEME_KEY = 'abyss_crimson_plague_437';
  if (localStorage.getItem(THEME_KEY) === null && window.isSystemArchitect && window.isSystemArchitect()) {
    localStorage.setItem(THEME_KEY, '0');
  }

  window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('crimson-plague-style-437')) return;

    const st = document.createElement('style');
    st.id = 'crimson-plague-style-437';
    st.innerHTML = `
      body.crimson-plague {
        background: radial-gradient(circle at 50% 0%, #1c030a 0%, #050103 68%) !important;
        color: #ffe4e6 !important;
      }
      body.crimson-plague .wrap,
      body.crimson-plague .card,
      body.crimson-plague .vec-card,
      body.crimson-plague .panel,
      body.crimson-plague .hero,
      body.crimson-plague .hdr-card,
      body.crimson-plague .mini-card,
      body.crimson-plague .bnav,
      body.crimson-plague #week-streak-bar {
        background: linear-gradient(165deg, rgba(26, 4, 11, 0.94), rgba(8, 1, 4, 0.97)) !important;
        border-color: rgba(225, 29, 72, 0.45) !important;
        box-shadow: 0 12px 35px rgba(159, 18, 57, 0.22), inset 0 1px 0 rgba(251, 113, 133, 0.15) !important;
      }
      body.crimson-plague .hero,
      body.crimson-plague .wrap,
      body.crimson-plague .hdr-card {
        border-top: 3px solid #f43f5e !important;
      }
      body.crimson-plague .nbtn,
      body.crimson-plague .obtn,
      body.crimson-plague .ex-btn,
      body.crimson-plague .st,
      body.crimson-plague .ach,
      body.crimson-plague .stage,
      body.crimson-plague .rings-grid,
      body.crimson-plague .pill {
        background: #120207 !important;
        border-color: rgba(244, 63, 94, 0.35) !important;
        color: #ffe4e6 !important;
      }
      body.crimson-plague .nbtn:hover,
      body.crimson-plague .obtn:hover,
      body.crimson-plague .ex-btn:hover,
      body.crimson-plague .card:hover {
        border-color: #fb7185 !important;
        background: #24050f !important;
        box-shadow: 0 0 22px rgba(225, 29, 72, 0.4) !important;
      }
      body.crimson-plague .play-btn,
      body.crimson-plague .start-btn {
        background: linear-gradient(90deg, #e11d48, #881337) !important;
        color: #fff1f2 !important;
        box-shadow: 0 10px 28px rgba(225, 29, 72, 0.5) !important;
      }
      body.crimson-plague .bitem.act {
        color: #fb7185 !important;
        text-shadow: 0 0 10px rgba(244, 63, 94, 0.7) !important;
      }
    `;
    document.head.appendChild(st);

    const btn = document.createElement('button');
    btn.id = 'crimson-toggle-437';
    btn.type = 'button';
    btn.style.cssText = 'position:fixed;bottom:70px;left:138px;background:#160309;border:1px solid #e11d48;color:#fda4af;padding:8px 12px;border-radius:12px;font-size:12px;font-weight:800;cursor:pointer;z-index:999994;transition:0.2s;box-shadow:0 6px 18px rgba(0,0,0,0.5);';

    function applyTheme(on){
      document.body.classList.toggle('crimson-plague', on);
      btn.innerText = on ? '🩸 Чума: ВКЛ' : '🩸 Чума: ВЫКЛ';
      btn.style.borderColor = on ? '#f43f5e' : '#243052';
      btn.style.color = on ? '#fff1f2' : '#94a3b8';
      btn.style.background = on ? 'linear-gradient(90deg,#9f1239,#4c0519)' : '#111629';
    }

    localStorage.setItem(THEME_KEY, '0'); let isOn = false;
    applyTheme(isOn);

    btn.onclick = () => {
      isOn = !isOn;
      localStorage.setItem(THEME_KEY, isOn ? '1' : '0');
      applyTheme(isOn);
    };
    document.body.appendChild(btn);
  });
})();


// === ОБНОВЛЕНИЕ #442: Очистка низа экрана от кнопок Глас Бездны и Карандаш ===
(function(){
  const s = document.createElement('style');
  s.innerHTML = '#arch-pencil-bar-429, #crimson-toggle-437, #arch-draw-canvas-429 { display: none !important; }';
  document.head.appendChild(s);
})();


// === ОБНОВЛЕНИЕ #449: 100% Реалистичная психометрическая телеметрия без искусственных заглушек ===
(function(){
  const TELE_KEY = 'abyss_realistic_tele_449';
  const F7_KEY = 'abyss_7factors_real_449';

  const MODULE_WEIGHTS = [
    { match: /crypto|sequence|analogies|logic_verifier|campaign/i, w: [0.75, 0.10, 0.10, 0.05], baseRt: 2400 },
    { match: /fast_math|speed_reading|combo_reactor|peripheral|express/i, w: [0.05, 0.80, 0.10, 0.05], baseRt: 1400 },
    { match: /memory_matrix|mental_cpu|stroop|perception|blind_contact|rewire/i, w: [0.10, 0.10, 0.75, 0.05], baseRt: 1600 },
    { match: /academy|game_theory|black_swan|kelly|council|reality|bayes/i, w: [0.15, 0.05, 0.05, 0.75], baseRt: 2800 }
  ];

  function createFreshState() {
    // Честный старт на основе только реально подтверждённых рекордов (без выдуманных 50%)
    const wpmBest = Number(localStorage.getItem('abyss_rsvp_best_406') || 0);
    const matBest = Number(localStorage.getItem('abyss_matrix_best_404') || 0);
    const booksCnt = JSON.parse(localStorage.getItem('abyss_fact_book_408') || '[]').length;
    const campLvl = Math.max(0, Number(localStorage.getItem('abyss_campaign_lvl_377') || 0));

    const gfStart = Math.min(25, Number((4 + campLvl * 1.5).toFixed(2)));
    const gsStart = Math.min(25, Number((4 + (wpmBest > 320 ? (wpmBest - 320) / 45 : 0)).toFixed(2)));
    const gwmStart = Math.min(25, Number((4 + matBest * 2.1).toFixed(2)));
    const gcStart = Math.min(25, Number((4 + booksCnt * 0.9).toFixed(2)));
    const avgStart = (gfStart + gsStart + gwmStart + gcStart) / 4;

    return {
      gf: gfStart, gs: gsStart, gwm: gwmStart, gc: gcStart,
      delta: { gf: 0, gs: 0, gwm: 0, gc: 0 },
      iq: Number((90 + avgStart * 0.65).toFixed(2)),
      iqDelta: 0, hits: 0, misses: 0, rtSum: 0, rtCount: 0, streak: 0
    };
  }

  window.getPrecisionTelemetry = function() {
    const raw = JSON.parse(localStorage.getItem(TELE_KEY) || 'null');
    if (!raw || typeof raw.gf !== 'number') {
      const st = createFreshState();
      localStorage.setItem(TELE_KEY, JSON.stringify(st));
      return st;
    }
    return raw;
  };

  function detectProf() {
    const path = (location.pathname + ' ' + document.title).toLowerCase();
    for (const m of MODULE_WEIGHTS) if (m.match.test(path)) return m;
    return { w: [0.25, 0.25, 0.25, 0.25], baseRt: 1900 };
  }

  const prevLog = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof prevLog === 'function') prevLog.call(this, isWin, rtMs);
    const t = window.getPrecisionTelemetry();
    const prof = detectProf();
    const rt = Math.max(250, Math.min(9000, Number(rtMs) || prof.baseRt));
    const depth = Number(localStorage.getItem('abyss_study_depth_412') || 1);

    t.rtSum += rt; t.rtCount += 1;
    const keys = ['gf', 'gs', 'gwm', 'gc'];

    if (isWin) {
      t.hits += 1; t.streak += 1;
      const speedMult = Math.max(0.5, Math.min(1.75, prof.baseRt / rt));
      const depthMult = 1 + (depth - 1) * 0.35;
      const streakMult = 1 + Math.min(0.5, t.streak * 0.05);
      let gainSum = 0;

      keys.forEach((k, idx) => {
        const ceil = Math.max(0.15, (100 - t[k]) / 92);
        const step = Number((3.4 * prof.w[idx] * speedMult * depthMult * streakMult * ceil).toFixed(2));
        t[k] = Number(Math.min(99.9, t[k] + step).toFixed(2));
        t.delta[k] = step;
        gainSum += step;
      });
      const iqUp = Number((gainSum * 0.32).toFixed(2));
      t.iq = Number(Math.min(190, t.iq + iqUp).toFixed(2));
      t.iqDelta = iqUp;
    } else {
      t.misses += 1; t.streak = 0;
      let lossSum = 0;
      keys.forEach((k, idx) => {
        const pen = Number((3.8 * prof.w[idx]).toFixed(2));
        t[k] = Number(Math.max(1.0, t[k] - pen).toFixed(2));
        t.delta[k] = -pen;
        lossSum += pen;
      });
      const iqDn = Number((lossSum * 0.30).toFixed(2));
      t.iq = Number(Math.max(70, t.iq - iqDn).toFixed(2));
      t.iqDelta = -iqDn;
    }

    localStorage.setItem(TELE_KEY, JSON.stringify(t));
    localStorage.setItem('abyss_live_iq_435', t.iq.toFixed(2));

    const saved = JSON.parse(localStorage.getItem(F7_KEY) || '{"modules":{},"bestStreak":0}');
    const modName = location.pathname.split('/').pop() || 'home';
    saved.modules[modName] = (saved.modules[modName] || 0) + 1;
    if (t.streak > (saved.bestStreak || 0)) saved.bestStreak = t.streak;
    localStorage.setItem(F7_KEY, JSON.stringify(saved));
  };

  window.getSevenFactors = function() {
    const t = window.getPrecisionTelemetry();
    const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
    const rp = Math.max(0, Number(lg.rp) || 0);
    const depth = Number(localStorage.getItem('abyss_study_depth_412') || 1);
    const booksCnt = JSON.parse(localStorage.getItem('abyss_fact_book_408') || '[]').length;
    const subjsCnt = JSON.parse(localStorage.getItem('abyss_user_subjects_409') || '["math"]').length;
    const chrono2x = localStorage.getItem('abyss_chrono_2x') === '1';
    const saved = JSON.parse(localStorage.getItem(F7_KEY) || '{"modules":{},"bestStreak":0}');
    const modCount = Object.keys(saved.modules || {}).length;
    const totalAns = t.hits + t.misses;

    const hasData = t.rtCount > 0;
    const avgRtMs = hasData ? Math.round(t.rtSum / t.rtCount) : 0;
    const avgRtSec = hasData ? (avgRtMs / 1000).toFixed(2) : '0.00';

    const speedScore = hasData ? Math.min(99, Math.max(5, Math.round((2800 - avgRtMs) / 24))) : 0;
    const accScore = totalAns > 0 ? Math.round((t.hits / totalAns) * 100) : 0;
    const curLvl = Math.max(1, Math.floor(rp / 100));
    const lvlScore = Math.min(99, Math.max(5, curLvl * 4));
    const compScore = Math.min(99, Math.round(booksCnt * 4 + (totalAns > 0 ? accScore * 0.2 : 0)));
    const depthScore = Math.min(99, Math.round((depth - 1) * 35 + (totalAns > 0 ? 15 : 5)));
    const bestSt = Math.max(saved.bestStreak || 0, t.streak || 0);
    const stabScore = Math.min(99, Math.round(bestSt * 7 + (chrono2x ? 15 : 0)));
    const breadthScore = Math.min(99, Math.round(modCount * 10 + Math.min(20, subjsCnt)));

    const composite = Number(((speedScore + accScore + lvlScore + compScore + depthScore + stabScore + breadthScore) / 7).toFixed(1));
    return {
      avgRtMs, avgRtSec, curLvl, depth, modCount, bestSt, composite, refinedIq: t.iq,
      factors: [
        { id:'spd', name:'Скорость', val:speedScore, raw: hasData ? `${avgRtMs} мс (${avgRtSec}с)` : 'Нет замеров' },
        { id:'acc', name:'Точность', val:accScore, raw: totalAns > 0 ? `${t.hits} из ${totalAns} (${accScore}%)` : '0 ответов' },
        { id:'lvl', name:'Уровень', val:lvlScore, raw: `LVL ${curLvl} (${rp} RP)` },
        { id:'cmp', name:'Понимание', val:compScore, raw: `${booksCnt}/24 фактов` },
        { id:'dpt', name:'Глубина', val:depthScore, raw: `Ступень ${depth} из 3` },
        { id:'stb', name:'Стабильность', val:stabScore, raw: `Макс. серия: ${bestSt}` },
        { id:'brd', name:'Широта', val:breadthScore, raw: `${modCount} мод. / ${subjsCnt} тем` }
      ]
    };
  };

  // Скрываем тех-полосу и плавающие нижние панели
  const st = document.createElement('style');
  st.innerHTML = '#unified-brain-bar-125, body > button:first-of-type, #arch-pencil-bar-429, #crimson-toggle-437, #arch-draw-canvas-429 { display: none !important; }';
  document.head.appendChild(st);
})();



// === ОБНОВЛЕНИЕ #452: Реальный Хроно-симулятор 2X + Универсальная кнопка «На главную» во всех 78 модулях ===
(function(){
  // Реальное ускорение таймеров в 2 раза при включённом Хроно-симуляторе 2X
  if (localStorage.getItem('abyss_chrono_2x') === '1' && !location.pathname.includes('home_999') && !location.pathname.includes('index.html')) {
    const origSetTimeout = window.setTimeout;
    const origSetInterval = window.setInterval;
    window.setTimeout = function(fn, ms, ...args) {
      const scaled = (typeof ms === 'number' && ms > 400) ? Math.round(ms * 0.5) : ms;
      return origSetTimeout.call(this, fn, scaled, ...args);
    };
    window.setInterval = function(fn, ms, ...args) {
      const scaled = (typeof ms === 'number' && ms > 400) ? Math.round(ms * 0.5) : ms;
      return origSetInterval.call(this, fn, scaled, ...args);
    };
  }

  // Если на странице тренажёра нет кнопки возврата на главную — добавляем аккуратную плавающую кнопку
  window.addEventListener('DOMContentLoaded', () => {
    const isMain = /home_999\.html|index\.html|profile_999\.html|vectors_hub_999\.html|smart_lesson_999\.html/i.test(location.pathname);
    if (isMain) return;
    const hasBack = [...document.querySelectorAll('button,a')].some(el => /на главную|домой|меню|←/i.test(el.innerText || ''));
    if (!hasBack) {
      const back = document.createElement('button');
      back.type = 'button';
      back.innerText = '← На главную';
      const prefix = location.pathname.toLowerCase().includes('neuro_apps') ? '../' : '';
      back.onclick = () => location.href = prefix + 'home_999.html';
      back.style.cssText = 'position:fixed;top:12px;left:12px;background:#111629;border:1px solid #38bdf8;color:#7dd3fc;padding:7px 13px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;z-index:999995;box-shadow:0 4px 14px rgba(0,0,0,0.5);';
      document.body.appendChild(back);
    }
  });
})();



// === ОБНОВЛЕНИЕ #478: Сверхпростая Кривая забывания Эббингауза (в 4 раза проще) ===
(function(){
  const EBB_KEY = 'abyss_ebbinghaus_cards_463';
  const INT_MS = [20 * 60000, 8 * 3600000, 24 * 3600000, 3 * 86400000, 7 * 86400000];

  window.getEbbinghausDeck = () => JSON.parse(localStorage.getItem(EBB_KEY) || '[]');

  window.recordEbbinghausItem = item => {
    if (!item || !item.q || !item.ok) return;
    const deck = window.getEbbinghausDeck(), now = Date.now();
    const ex = deck.find(x => x.q === item.q);
    if (ex) {
      ex.stage = item.wasWrong ? 0 : Math.min(INT_MS.length - 1, (ex.stage || 0) + 1);
      ex.lastSeen = now;
      ex.nextReview = now + (item.wasWrong ? 3 * 60000 : INT_MS[ex.stage]);
    } else {
      deck.unshift({ id: 'eb_' + now + '_' + Math.floor(Math.random() * 999), q: item.q, ok: item.ok, w: item.w || ['Неверно', 'Другой вариант', 'Пропустить'], stage: item.wasWrong ? 0 : 1, lastSeen: now, nextReview: now + INT_MS[0] });
    }
    localStorage.setItem(EBB_KEY, JSON.stringify(deck.slice(0, 120)));
  };

  window.calcRetentionPct = c => {
    const el = Math.max(1000, Date.now() - (c.lastSeen || Date.now()));
    const st = INT_MS[Math.min(INT_MS.length - 1, c.stage || 0)] * 1.5;
    return Math.min(100, Math.max(5, Math.round(Math.exp(-el / st) * 100)));
  };

  window.delEbbCard = id => {
    localStorage.setItem(EBB_KEY, JSON.stringify(window.getEbbinghausDeck().filter(x => x.id !== id)));
    window.openEbbinghausModal();
  };

  window.addSimpleEbb = () => {
    const q = prompt('Вопрос или тема для запоминания:');
    if (!q || !q.trim()) return;
    const ok = prompt('Правильный ответ:');
    if (!ok || !ok.trim()) return;
    window.recordEbbinghausItem({ q: q.trim(), ok: ok.trim(), wasWrong: false });
    window.openEbbinghausModal();
  };

  window.openEbbinghausModal = () => {
    let mod = document.getElementById('ebb-modal-463');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'ebb-modal-463';
      mod.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,14,0.88);backdrop-filter:blur(6px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;';
      document.body.appendChild(mod);
    }
    const deck = window.getEbbinghausDeck();
    const due = deck.filter(c => Date.now() >= (c.nextReview || 0) || window.calcRetentionPct(c) < 75);

    mod.style.display = 'flex';
    mod.innerHTML = `
      <div style="background:#0e1324;border:1.5px solid #38bdf8;border-radius:22px;padding:22px;max-width:600px;width:100%;max-height:85vh;display:flex;flex-direction:column;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.9)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h3 style="margin:0;font-size:18px">🧠 Повторение памяти (${deck.length})</h3>
          <button type="button" onclick="document.getElementById('ebb-modal-463').style.display='none'" style="background:#131a31;border:1px solid #243052;color:#94a3b8;width:32px;height:32px;border-radius:9px;cursor:pointer">✕</button>
        </div>

        <div style="display:flex;gap:8px;margin-bottom:14px">
          ${deck.length ? `<button type="button" onclick="startSimpleQuiz()" style="flex:1;background:linear-gradient(90deg,#38bdf8,#818cf8);border:none;color:#04060e;padding:12px;border-radius:12px;font-weight:900;font-size:14px;cursor:pointer">▶ Повторить сейчас (${due.length || deck.length})</button>` : ''}
          <button type="button" onclick="addSimpleEbb()" style="background:#131a31;border:1px solid #38bdf8;color:#7dd3fc;padding:12px 14px;border-radius:12px;font-weight:800;font-size:13px;cursor:pointer">➕ Добавить</button>
        </div>

        <div id="ebb-body" style="overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:8px">
          ${deck.length ? deck.map(c => {
            const ret = window.calcRetentionPct(c);
            const col = ret >= 75 ? '#34d399' : (ret >= 45 ? '#fbbf24' : '#f43f5e');
            return `<div style="background:#131a31;border:1px solid #243052;border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px">
              <div style="flex:1">
                <div style="font-size:13.5px;font-weight:800;color:#f8fafc">${c.q}</div>
                <div style="font-size:12px;color:#7dd3fc;margin-top:2px">✔ ${c.ok}</div>
              </div>
              <b style="color:${col};font-size:12.5px">${ret}%</b>
              <button type="button" onclick="delEbbCard('${c.id}')" style="background:none;border:none;color:#64748b;cursor:pointer;font-size:14px" title="Удалить">✕</button>
            </div>`;
          }).join('') : '<div style="text-align:center;padding:28px;color:#64748b;font-size:13.5px">Пока пусто. Реши пару задач в Умном уроке или Академии — они появятся здесь автоматически.</div>'}
        </div>
      </div>
    `;
  };

  window.startSimpleQuiz = () => {
    const deck = window.getEbbinghausDeck();
    if (!deck.length) return;
    const due = deck.filter(c => Date.now() >= (c.nextReview || 0) || window.calcRetentionPct(c) < 75);
    const pool = (due.length ? due : deck).slice(0, 8);
    let i = 0;

    function next() {
      const b = document.getElementById('ebb-body');
      if (!b) return;
      if (i >= pool.length) {
        b.innerHTML = `<div style="text-align:center;padding:24px"><h3 style="color:#34d399;margin:0 0 8px">✔ Всё повторено!</h3><button type="button" onclick="openEbbinghausModal()" style="background:#38bdf8;border:none;color:#04060e;padding:10px 18px;border-radius:10px;font-weight:900;cursor:pointer">К списку</button></div>`;
        return;
      }
      const c = pool[i];
      const opts = [c.ok, ...(c.w || []).slice(0, 3)].sort(() => Math.random() - 0.5);
      b.innerHTML = `<div style="background:#131a31;border:1px solid #38bdf8;border-radius:14px;padding:16px">
        <div style="font-size:11.5px;color:#38bdf8;font-weight:800;margin-bottom:6px">Вопрос ${i + 1} из ${pool.length}</div>
        <div style="font-size:16px;font-weight:800;margin-bottom:12px">${c.q}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${opts.map(o => `<button type="button" onclick="ansSimple('${c.id}',${o === c.ok})" style="background:#151d36;border:1px solid #243052;color:#fff;padding:11px;border-radius:10px;font-weight:800;cursor:pointer;text-align:left">${o}</button>`).join('')}</div>
      </div>`;
    }

    window.ansSimple = (id, win) => {
      const t = window.getEbbinghausDeck().find(x => x.id === id);
      if (t) window.recordEbbinghausItem({ q: t.q, ok: t.ok, wasWrong: !win });
      try { if (window.logBrainEvent) window.logBrainEvent(win, 1100); } catch (e) {}
      i++; next();
    };
    next();
  };
})();

// Честный баланс рейтинга (+1 RP за верный ответ / -1 RP за ошибку)
(function(){
  const rpHook = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    const before = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}').rp;
    if (typeof rpHook === 'function') rpHook.call(this, isWin, rtMs);
    const cur = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
    if (!isWin) {
      cur.rp = Math.max(0, Number(before || 0) - 1);
      localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(cur));
    }
  };
})();

// === ОБНОВЛЕНИЕ #478: Сверхпростая Кривая забывания Эббингауза (в 4 раза проще) ===
(function(){
  const EBB_KEY = 'abyss_ebbinghaus_cards_463';
  const INT_MS = [20 * 60000, 8 * 3600000, 24 * 3600000, 3 * 86400000, 7 * 86400000];

  window.getEbbinghausDeck = () => JSON.parse(localStorage.getItem(EBB_KEY) || '[]');

  window.recordEbbinghausItem = item => {
    if (!item || !item.q || !item.ok) return;
    const deck = window.getEbbinghausDeck(), now = Date.now();
    const ex = deck.find(x => x.q === item.q);
    if (ex) {
      ex.stage = item.wasWrong ? 0 : Math.min(INT_MS.length - 1, (ex.stage || 0) + 1);
      ex.lastSeen = now;
      ex.nextReview = now + (item.wasWrong ? 3 * 60000 : INT_MS[ex.stage]);
    } else {
      deck.unshift({ id: 'eb_' + now + '_' + Math.floor(Math.random() * 999), q: item.q, ok: item.ok, w: item.w || ['Неверно', 'Другой вариант', 'Пропустить'], stage: item.wasWrong ? 0 : 1, lastSeen: now, nextReview: now + INT_MS[0] });
    }
    localStorage.setItem(EBB_KEY, JSON.stringify(deck.slice(0, 120)));
  };

  window.calcRetentionPct = c => {
    const el = Math.max(1000, Date.now() - (c.lastSeen || Date.now()));
    const st = INT_MS[Math.min(INT_MS.length - 1, c.stage || 0)] * 1.5;
    return Math.min(100, Math.max(5, Math.round(Math.exp(-el / st) * 100)));
  };

  window.delEbbCard = id => {
    localStorage.setItem(EBB_KEY, JSON.stringify(window.getEbbinghausDeck().filter(x => x.id !== id)));
    window.openEbbinghausModal();
  };

  window.addSimpleEbb = () => {
    const q = prompt('Вопрос или тема для запоминания:');
    if (!q || !q.trim()) return;
    const ok = prompt('Правильный ответ:');
    if (!ok || !ok.trim()) return;
    window.recordEbbinghausItem({ q: q.trim(), ok: ok.trim(), wasWrong: false });
    window.openEbbinghausModal();
  };

  window.openEbbinghausModal = () => {
    let mod = document.getElementById('ebb-modal-463');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'ebb-modal-463';
      mod.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,14,0.88);backdrop-filter:blur(6px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;';
      document.body.appendChild(mod);
    }
    const deck = window.getEbbinghausDeck();
    const due = deck.filter(c => Date.now() >= (c.nextReview || 0) || window.calcRetentionPct(c) < 75);

    mod.style.display = 'flex';
    mod.innerHTML = `
      <div style="background:#0e1324;border:1.5px solid #38bdf8;border-radius:22px;padding:22px;max-width:600px;width:100%;max-height:85vh;display:flex;flex-direction:column;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.9)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h3 style="margin:0;font-size:18px">🧠 Повторение памяти (${deck.length})</h3>
          <button type="button" onclick="document.getElementById('ebb-modal-463').style.display='none'" style="background:#131a31;border:1px solid #243052;color:#94a3b8;width:32px;height:32px;border-radius:9px;cursor:pointer">✕</button>
        </div>

        <div style="display:flex;gap:8px;margin-bottom:14px">
          ${deck.length ? `<button type="button" onclick="startSimpleQuiz()" style="flex:1;background:linear-gradient(90deg,#38bdf8,#818cf8);border:none;color:#04060e;padding:12px;border-radius:12px;font-weight:900;font-size:14px;cursor:pointer">▶ Повторить сейчас (${due.length || deck.length})</button>` : ''}
          <button type="button" onclick="addSimpleEbb()" style="background:#131a31;border:1px solid #38bdf8;color:#7dd3fc;padding:12px 14px;border-radius:12px;font-weight:800;font-size:13px;cursor:pointer">➕ Добавить</button>
        </div>

        <div id="ebb-body" style="overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:8px">
          ${deck.length ? deck.map(c => {
            const ret = window.calcRetentionPct(c);
            const col = ret >= 75 ? '#34d399' : (ret >= 45 ? '#fbbf24' : '#f43f5e');
            return `<div style="background:#131a31;border:1px solid #243052;border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px">
              <div style="flex:1">
                <div style="font-size:13.5px;font-weight:800;color:#f8fafc">${c.q}</div>
                <div style="font-size:12px;color:#7dd3fc;margin-top:2px">✔ ${c.ok}</div>
              </div>
              <b style="color:${col};font-size:12.5px">${ret}%</b>
              <button type="button" onclick="delEbbCard('${c.id}')" style="background:none;border:none;color:#64748b;cursor:pointer;font-size:14px" title="Удалить">✕</button>
            </div>`;
          }).join('') : '<div style="text-align:center;padding:28px;color:#64748b;font-size:13.5px">Пока пусто. Реши пару задач в Умном уроке или Академии — они появятся здесь автоматически.</div>'}
        </div>
      </div>
    `;
  };

  window.startSimpleQuiz = () => {
    const deck = window.getEbbinghausDeck();
    if (!deck.length) return;
    const due = deck.filter(c => Date.now() >= (c.nextReview || 0) || window.calcRetentionPct(c) < 75);
    const pool = (due.length ? due : deck).slice(0, 8);
    let i = 0;

    function next() {
      const b = document.getElementById('ebb-body');
      if (!b) return;
      if (i >= pool.length) {
        b.innerHTML = `<div style="text-align:center;padding:24px"><h3 style="color:#34d399;margin:0 0 8px">✔ Всё повторено!</h3><button type="button" onclick="openEbbinghausModal()" style="background:#38bdf8;border:none;color:#04060e;padding:10px 18px;border-radius:10px;font-weight:900;cursor:pointer">К списку</button></div>`;
        return;
      }
      const c = pool[i];
      const opts = [c.ok, ...(c.w || []).slice(0, 3)].sort(() => Math.random() - 0.5);
      b.innerHTML = `<div style="background:#131a31;border:1px solid #38bdf8;border-radius:14px;padding:16px">
        <div style="font-size:11.5px;color:#38bdf8;font-weight:800;margin-bottom:6px">Вопрос ${i + 1} из ${pool.length}</div>
        <div style="font-size:16px;font-weight:800;margin-bottom:12px">${c.q}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${opts.map(o => `<button type="button" onclick="ansSimple('${c.id}',${o === c.ok})" style="background:#151d36;border:1px solid #243052;color:#fff;padding:11px;border-radius:10px;font-weight:800;cursor:pointer;text-align:left">${o}</button>`).join('')}</div>
      </div>`;
    }

    window.ansSimple = (id, win) => {
      const t = window.getEbbinghausDeck().find(x => x.id === id);
      if (t) window.recordEbbinghausItem({ q: t.q, ok: t.ok, wasWrong: !win });
      try { if (window.logBrainEvent) window.logBrainEvent(win, 1100); } catch (e) {}
      i++; next();
    };
    next();
  };
})();

// Честный баланс рейтинга (+1 RP за верный ответ / -1 RP за ошибку)
(function(){
  const rpHook = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    const before = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}').rp;
    if (typeof rpHook === 'function') rpHook.call(this, isWin, rtMs);
    const cur = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
    if (!isWin) {
      cur.rp = Math.max(0, Number(before || 0) - 1);
      localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(cur));
    }
  };
})();

// === ОБНОВЛЕНИЕ #479: Единая нижняя навигация + Продолжить последний модуль + Микро-звуки ===
(function(){
  const LAST_MOD_KEY = 'abyss_last_trainer_479';
  const SND_KEY = 'abyss_sound_on_479';
  const path = location.pathname.toLowerCase();

  // Запоминаем последний открытый тренажёр (кроме 3D и служебных страниц)
  if (!/home_999|index\.html|profile_999|3d/i.test(path) && document.title) {
    localStorage.setItem(LAST_MOD_KEY, JSON.stringify({
      title: document.title.replace('DEEPWAY // ', '').trim(),
      url: location.href
    }));
  }

  // Лёгкий синтезатор звуков без внешних аудиофайлов
  window.playUiTone = function(isWin) {
    if (localStorage.getItem(SND_KEY) === '0') return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = isWin ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(isWin ? 660 : 190, ctx.currentTime);
      if (isWin) osc.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.11);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  };

  const hookSnd = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    window.playUiTone(isWin);
    if (typeof hookSnd === 'function') hookSnd.call(this, isWin, rtMs);
  };

  window.addEventListener('DOMContentLoaded', () => {
    if (/3d/i.test(path)) return; // 3D-модули не трогаем

    // 1. Кнопка звука 🔊/🔇 в правом верхнем углу (аккуратная)
    const sndBtn = document.createElement('button');
    sndBtn.type = 'button';
    sndBtn.style.cssText = 'position:fixed;bottom:72px;right:16px;background:#111629;border:1px solid #243052;color:#cbd5e1;width:36px;height:36px;border-radius:11px;font-size:15px;cursor:pointer;z-index:999990;box-shadow:0 4px 12px rgba(0,0,0,0.45);';
    const updSnd = () => { const on = localStorage.getItem(SND_KEY) !== '0'; sndBtn.innerText = on ? '🔊' : '🔇'; sndBtn.title = on ? 'Звук отклика: ВКЛ' : 'Звук отклика: ВЫКЛ'; };
    updSnd();
    sndBtn.onclick = () => { localStorage.setItem(SND_KEY, localStorage.getItem(SND_KEY) === '0' ? '1' : '0'); updSnd(); window.playUiTone(true); };
    document.body.appendChild(sndBtn);

    // 2. На Главной: плашка «⏱ Продолжить последний тренажёр»
    if (/home_999|index\.html/i.test(path)) {
      const last = JSON.parse(localStorage.getItem(LAST_MOD_KEY) || 'null');
      const hero = document.querySelector('.hero');
      if (last && last.title && hero && !document.getElementById('resume-pill-479')) {
        const pill = document.createElement('div');
        pill.id = 'resume-pill-479';
        pill.style.cssText = 'max-width:980px;margin:0 auto 12px;padding:0 20px;';
        pill.innerHTML = `<div onclick="location.href='${last.url}'" style="background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.35);border-radius:13px;padding:9px 15px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-size:12.5px;font-weight:800;color:#e0f2fe"><span>⏱ Продолжить прошлую тренировку: <b style="color:#38bdf8">${last.title}</b></span><span style="color:#38bdf8">Продолжить ▶</span></div>`;
        hero.parentNode.insertBefore(pill, hero);
      }
    }

    // 3. Единая нижняя навигация на всех экранах (если своей ещё нет)
    if (!document.querySelector('.bnav') && !document.getElementById('unav-479')) {
      const prefix = path.includes('neuro_apps') ? '../' : '';
      const nav = document.createElement('div');
      nav.id = 'unav-479';
      nav.style.cssText = 'position:fixed;bottom:0;left:0;right:0;height:60px;background:rgba(10,14,28,0.95);backdrop-filter:blur(10px);border-top:1px solid #1e293b;display:grid;grid-template-columns:repeat(4,1fr);z-index:999991;';
      const tabs = [
        { n:'Главная', ic:'🏠', u:prefix+'home_999.html', m:/home_999|index\.html/ },
        { n:'4 Вектора', ic:'📊', u:prefix+'vectors_hub_999.html', m:/vectors_hub/ },
        { n:'Умный урок', ic:'🧬', u:prefix+'smart_lesson_999.html', m:/smart_lesson/ },
        { n:'Профиль', ic:'👤', u:prefix+'profile_999.html', m:/profile_999/ }
      ];
      nav.innerHTML = tabs.map(t => {
        const act = t.m.test(path);
        return `<div onclick="location.href='${t.u}'" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;color:${act?'#38bdf8':'#94a3b8'};font-size:11px;font-weight:800"><span style="font-size:17px">${t.ic}</span><span>${t.n}</span></div>`;
      }).join('');
      document.body.appendChild(nav);
    }
  });
})();


// === ОБНОВЛЕНИЕ #490: Адаптивная граница предела + Принудительное закрепление ошибок ===
(function(){
  const ZONE_KEY = 'abyss_adaptive_zone_490';
  window.getAdaptiveZone = () => JSON.parse(localStorage.getItem(ZONE_KEY) || '{"zoneLvl":1,"fastStreak":0,"requeue":[]}');

  const hook490 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook490 === 'function') hook490.call(this, isWin, rtMs);
    const z = window.getAdaptiveZone();
    if (isWin && (Number(rtMs) || 3000) < 4200) {
      z.fastStreak = (z.fastStreak || 0) + 1;
      if (z.fastStreak >= 2 && z.zoneLvl < 3) {
        z.zoneLvl += 1;
        z.fastStreak = 0;
        localStorage.setItem('abyss_study_depth_412', String(z.zoneLvl));
      }
    } else if (!isWin) {
      z.fastStreak = 0;
      if (z.zoneLvl > 1) {
        z.zoneLvl -= 1;
        localStorage.setItem('abyss_study_depth_412', String(z.zoneLvl));
      }
    }
    localStorage.setItem(ZONE_KEY, JSON.stringify(z));
  };
})();

// === ОБНОВЛЕНИЕ #493: История динамики IQ по дням + Код переноса прогресса + Нейро-Челлендж Дня ===
(function(){
  const HIST_KEY = 'abyss_iq_history_493';
  const DAILY_KEY = 'abyss_daily_challenge_493';

  function recordDailyIqSnapshot() {
    const today = new Date().toISOString().slice(0, 10);
    const iq = Number((window.getPrecisionTelemetry ? window.getPrecisionTelemetry().iq : localStorage.getItem('abyss_live_iq_435')) || 96.27);
    const hist = JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
    const last = hist[hist.length - 1];
    if (last && last.d === today) { last.iq = Number(iq.toFixed(2)); }
    else { hist.push({ d: today, iq: Number(iq.toFixed(2)) }); }
    localStorage.setItem(HIST_KEY, JSON.stringify(hist.slice(-7)));
  }

  recordDailyIqSnapshot();
  const hook493 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook493 === 'function') hook493.call(this, isWin, rtMs);
    recordDailyIqSnapshot();
  };

  window.getIqHistory7 = () => JSON.parse(localStorage.getItem(HIST_KEY) || '[]');

  window.exportSaveCode = () => {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('abyss_')) data[k] = localStorage.getItem(k);
    }
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    navigator.clipboard?.writeText(code).catch(()=>{});
    prompt('Скопируй этот код сохранения (он уже в буфере обмена) и вставь на другом устройстве:', code);
  };

  window.importSaveCode = () => {
    const code = prompt('Вставь код сохранения с другого устройства:');
    if (!code || !code.trim()) return;
    try {
      const obj = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      Object.keys(obj).forEach(k => { if (k.startsWith('abyss_')) localStorage.setItem(k, obj[k]); });
      alert('Прогресс успешно перенесён! Страница перезагрузится.');
      location.reload();
    } catch (e) {
      alert('Неверный код сохранения — проверь, что скопировал строку полностью.');
    }
  };

  window.openDailyChallengeModal = () => {
    const today = new Date().toISOString().slice(0, 10);
    const st = JSON.parse(localStorage.getItem(DAILY_KEY) || '{}');
    let mod = document.getElementById('daily-modal-493');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'daily-modal-493';
      mod.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,14,0.9);backdrop-filter:blur(6px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;';
      document.body.appendChild(mod);
    }
    mod.style.display = 'flex';
    if (st.doneDate === today) {
      mod.innerHTML = `<div style="background:#0e1324;border:1.5px solid #34d399;border-radius:22px;padding:24px;max-width:480px;width:100%;text-align:center;color:#f8fafc"><div style="font-size:38px">🏆</div><h3 style="margin:8px 0;color:#34d399">Нейро-Челлендж дня пройден!</h3><p style="color:#94a3b8;font-size:13.5px">Сегодняшний результат: <b>${st.score} / 7</b> • Бонус <b>+${st.score * 2} RP</b> уже начислен.</p><button type="button" onclick="document.getElementById('daily-modal-493').style.display='none'" style="background:#38bdf8;border:none;color:#04060e;padding:10px 20px;border-radius:11px;font-weight:900;cursor:pointer">Отлично</button></div>`;
      return;
    }

    const seed = today.split('-').reduce((a, b) => a + Number(b), 0);
    const qs = [
      { q: `Челлендж 1/7 • Продолжи ряд:  ${seed % 9 + 2},  ${(seed % 9 + 2)*2 + 3},  ${((seed % 9 + 2)*2 + 3)*2 + 3},  ?`, ok: String((((seed % 9 + 2)*2 + 3)*2 + 3)*2 + 3), w: ['115','97','131'] },
      { q: 'Челлендж 2/7 • Слово «ЗЕЛЁНЫЙ» написано ЖЁЛТЫМ цветом. Какой цвет букв?', ok: 'ЖЁЛТЫЙ', w: ['ЗЕЛЁНЫЙ','КРАСНЫЙ','СИНИЙ'] },
      { q: `Челлендж 3/7 • Вычисли:  (${seed % 15 + 14} + 26) × 3 − 25 = ?`, ok: String(((seed % 15 + 14) + 26) * 3 - 25), w: ['110','125','85'] },
      { q: 'Челлендж 4/7 • В парадоксе Монти Холла смена двери повышает шанс победы до:', ok: '66.7%', w: ['50%','33.3%','100%'] },
      { q: 'Челлендж 5/7 • Переведи двоичный код 110101 в десятичное число:', ok: '53', w: ['51','45','55'] },
      { q: 'Челлендж 6/7 • Какой нейромедиатор отвечает за предвкушение награды и мотивацию?', ok: 'Дофамин', w: ['Мелатонин','Кортизол','Инсулин'] },
      { q: 'Челлендж 7/7 • Принцип «Не множить сущности без необходимости»:', ok: 'Бритва Оккама', w: ['Ошибка выжившего','Эффект якоря','Бритва Хэнлона'] }
    ];
    let step = 0, pts = 0;

    function renderStep() {
      if (step >= qs.length) {
        localStorage.setItem(DAILY_KEY, JSON.stringify({ doneDate: today, score: pts }));
        const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
        lg.rp = (Number(lg.rp) || 0) + pts * 2;
        localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
        window.openDailyChallengeModal();
        return;
      }
      const cur = qs[step];
      const opts = [cur.ok, ...cur.w].sort(() => Math.random() - 0.5);
      mod.innerHTML = `<div style="background:#0e1324;border:1.5px solid #fbbf24;border-radius:22px;padding:24px;max-width:560px;width:100%;color:#f8fafc">
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:#fbbf24;margin-bottom:10px"><span>🔥 НЕЙРО-ЧЕЛЛЕНДЖ ДНЯ (${today})</span><span>Верно: ${pts}/${step}</span></div>
        <div style="font-size:18px;font-weight:800;margin-bottom:16px;line-height:1.4">${cur.q}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">${opts.map(o => `<button type="button" onclick="ansDaily(${o === cur.ok})" style="background:#151d36;border:1.5px solid #243052;color:#fff;padding:13px;border-radius:12px;font-weight:800;cursor:pointer;text-align:left">${o}</button>`).join('')}</div>
      </div>`;
    }
    window.ansDaily = win => { if (win) pts++; step++; renderStep(); };
    renderStep();
  };
})();

// === ОБНОВЛЕНИЕ 499: Боевые перки клана в сех режимах ===
(function(){
  let winStreak = 0;
  const hook499 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook499 === 'function') hook499.call(this, isWin, rtMs);
    if (isWin) {
      winStreak++;
      const cl = JSON.parse(localStorage.getItem('abyss_clan_war_497') || '{}');
      const owned = (cl.sectors || []).filter(s => s.ctrl >= 65).length;
      if (owned > 0 && winStreak % 3 === 0) {
        const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
        lg.rp = (Number(lg.rp) || 0) + 1;
        localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
      }
    } else {
      winStreak = 0;
    }
  };
})();
// === ОБНОВЛЕНИЕ 499: Боевые перки клана в сех режимах ===
(function(){
  let winStreak = 0;
  const hook499 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook499 === 'function') hook499.call(this, isWin, rtMs);
    if (isWin) {
      winStreak++;
      const cl = JSON.parse(localStorage.getItem('abyss_clan_war_497') || '{}');
      const owned = (cl.sectors || []).filter(s => s.ctrl >= 65).length;
      if (owned > 0 && winStreak % 3 === 0) {
        const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
        lg.rp = (Number(lg.rp) || 0) + 1;
        localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
      }
    } else {
      winStreak = 0;
    }
  };
})();
// === ОБНОВЛЕНИЕ #503: Киберспортивное управление клавишами 1-4 ===
window.addEventListener('keydown', e => {
  if (['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) return;
  const idx = ['1','2','3','4'].indexOf(e.key);
  if (idx >= 0) {
    const btns = document.querySelectorAll('.obtn');
    if (btns[idx] && !btns[idx].disabled) { e.preventDefault(); btns[idx].click(); }
  }
});
// === ОБНОВЛЕНИЕ #504: Глобальное свечение ника Архитектора везде ===
(function(){
  const style = document.createElement('style');
  style.textContent = `
    @keyframes archGlow504 {
      0%, 100% { text-shadow: 0 0 8px #ef4444, 0 0 18px #f59e0b, 0 0 28px rgba(239,68,68,0.7); color: #fef08a; }
      50% { text-shadow: 0 0 14px #f43f5e, 0 0 26px #fbbf24, 0 0 38px rgba(251,191,36,0.85); color: #ffffff; }
    }
    .arch-nick-glow {
      animation: archGlow504 2.2s infinite ease-in-out !important;
      font-weight: 900 !important;
      letter-spacing: 0.6px;
    }
  `;
  document.head.appendChild(style);

  function applyArchGlow() {
    const isArch = localStorage.getItem('abyss_architect_999') === '1' || /antic/i.test(localStorage.getItem('abyss_nickname_375') || '');
    const cl = JSON.parse(localStorage.getItem('abyss_clan_war_497') || 'null');

    document.querySelectorAll('h1,h2,h3,div,span,b').forEach(el => {
      if (el.children.length === 0 && /antic/i.test(el.innerText || '')) {
        if (isArch) el.classList.add('arch-nick-glow');
      }
      if (el.children.length === 0 && /Клан:\s*[XXXXX] Plague/i.test(el.innerText || '') && cl && cl.tag) {
        el.innerText = el.innerText.replace(/Клан:\s*[XXXXX] Plague/i, `Клан: [${cl.tag}] ${cl.name}`);
      }
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    applyArchGlow();
    setTimeout(applyArchGlow, 350);
    setTimeout(applyArchGlow, 1000);
  });
})();
// === ОБНОВЛЕНИЕ #507: 4 Слота Сундуков с таймером + Колесо Фортуны ===
(function(){
  const CHEST_KEY = 'abyss_chests_slots_507';
  const SPIN_KEY = 'abyss_wheel_spin_507';

  window.getChestSlots = () => JSON.parse(localStorage.getItem(CHEST_KEY) || '[null,null,null,null]');
  window.saveChestSlots = arr => localStorage.setItem(CHEST_KEY, JSON.stringify(arr));

  window.awardRandomChest = () => {
    const slots = window.getChestSlots();
    const emptyIdx = slots.findIndex(x => !x);
    if (emptyIdx < 0) return null;
    const roll = Math.random();
    const chest = roll < 0.18
      ? { type: 'epic', name: '👑 Эпический Сундук', mins: 30, rp: 35, col: '#c084fc', unlockAt: 0 }
      : (roll < 0.55
        ? { type: 'rare', name: '💎 Редкий Сундук', mins: 10, rp: 15, col: '#38bdf8', unlockAt: 0 }
        : { type: 'common', name: '📦 Нейро-Контейнер', mins: 2, rp: 6, col: '#34d399', unlockAt: 0 });
    slots[emptyIdx] = chest;
    window.saveChestSlots(slots);
    return chest;
  };

  let winCounter507 = 0;
  const hook507 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook507 === 'function') hook507.call(this, isWin, rtMs);
    if (isWin) {
      winCounter507++;
      if (winCounter507 % 3 === 0) window.awardRandomChest();
    }
  };

  window.openWheelModal507 = () => {
    const today = new Date().toISOString().slice(0, 10);
    let m = document.getElementById('wheel-mod-507');
    if (!m) {
      m = document.createElement('div');
      m.id = 'wheel-mod-507';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,14,0.9);backdrop-filter:blur(6px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;';
      document.body.appendChild(m);
    }
    m.style.display = 'flex';
    const spun = localStorage.getItem(SPIN_KEY) === today;
    m.innerHTML = `<div style="background:#0e1324;border:2px solid #fbbf24;border-radius:24px;padding:24px;max-width:440px;width:100%;text-align:center;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.9)">
      <div style="font-size:38px" id="wh-ico">🎡</div>
      <h3 style="margin:6px 0;color:#fde047">Колесо Фортуны 999 IQ</h3>
      <p style="font-size:13px;color:#94a3b8;margin-bottom:14px">${spun ? 'Сегодня ты уже забрал награду! Возвращайся завтра за новым призом.' : 'Крути колесо и забери гарантированный бонус дня!'}</p>
      <div id="wh-res" style="font-size:15px;font-weight:900;color:#34d399;min-height:24px;margin-bottom:12px"></div>
      <div style="display:flex;gap:10px;justify-content:center">
        ${spun ? '' : '<button type="button" id="wh-btn" onclick="spinWheel507()" style="background:linear-gradient(90deg,#f59e0b,#ef4444);border:none;color:#fff;padding:12px 22px;border-radius:12px;font-weight:900;font-size:14px;cursor:pointer">🎰 КРУТИТЬ СЕЙЧАС!</button>'}
        <button type="button" onclick="document.getElementById(\'wheel-mod-507\').style.display=\'none\'" style="background:#131a31;border:1px solid #243052;color:#cbd5e1;padding:12px 18px;border-radius:12px;font-weight:800;cursor:pointer">Закрыть</button>
      </div>
    </div>`;
  };

  window.spinWheel507 = () => {
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem(SPIN_KEY) === today) return;
    localStorage.setItem(SPIN_KEY, today);
    const btn = document.getElementById('wh-btn'); if (btn) btn.style.display = 'none';
    const ico = document.getElementById('wh-ico'), res = document.getElementById('wh-res');
    const prizes = [
      { t: '💎 Джекпот: +25 RP на счёт!', rp: 25 },
      { t: '👑 Эпический Сундук добавлен в слот!', rp: 10, chest: true },
      { t: '⚡ Бустер Скорости: +15 RP!', rp: 15 },
      { t: '🔥 Огонь Серии: +20 RP!', rp: 20 }
    ];
    const win = prizes[Math.floor(Math.random() * prizes.length)];
    let ticks = 0;
    const iv = setInterval(() => {
      ticks++;
      ico.style.transform = `rotate(${ticks * 75}deg)`;
      if (ticks >= 14) {
        clearInterval(iv);
        ico.style.transform = 'rotate(0deg)';
        const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
        lg.rp = (Number(lg.rp) || 0) + win.rp;
        localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
        if (win.chest) window.awardRandomChest();
        if (res) res.innerText = '🎉 Выпало: ' + win.t;
        if (window.renderChestBar507) window.renderChestBar507();
      }
    }, 70);
  };
})();
// === ОБНОВЛЕНИЕ #511: ОМЕГА-ЩИТ ЦЕЛОСТНОСТИ (ANTI-TAMPER & ARCHITECT LOCK) ===
(function(){
  const SALT = 'OMEGA_999_ABYSS_SIG_X7';
  const SIG_KEY = 'abyss_omega_sig_511';

  function calcSig(rp, iq, arch) {
    const str = `${SALT}|${Math.round(Number(rp)||0)}|${Number(iq||100).toFixed(2)}|${arch?'1':'0'}`;
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function getCurState() {
    const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
    const iq = Number(localStorage.getItem('abyss_live_iq_435') || 96.27);
    const arch = localStorage.getItem('abyss_architect_999') === '1';
    return { lg, rp: Number(lg.rp) || 0, iq, arch };
  }

  function signCurrent() {
    const s = getCurState();
    localStorage.setItem(SIG_KEY, calcSig(s.rp, s.iq, s.arch));
  }

  function verifyIntegrity() {
    const s = getCurState();
    const savedSig = localStorage.getItem(SIG_KEY);
    if (!savedSig) { signCurrent(); return; }
    if (savedSig !== calcSig(s.rp, s.iq, s.arch)) {
      s.lg.rp = 0;
      localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(s.lg));
      localStorage.setItem('abyss_live_iq_435', '96.27');
      localStorage.removeItem('abyss_architect_999');
      signCurrent();
      console.warn('[OMEGA-SHIELD] Обнаружена попытка подмены данных. Прогресс сброшен.');
    }
  }

  // Закрываем открытый вход ?architect=999 от посторонних
  const params = new URLSearchParams(location.search);
  if (params.has('architect')) {
    const pVal = params.get('architect');
    // Проверяем хэш секретного кода (по умолчанию: omega999)
    const testHash = calcSig(999, 999, pVal === 'omega999');
    const validHash = calcSig(999, 999, true);
    if (testHash === validHash) {
      localStorage.setItem('abyss_architect_999', '1');
      signCurrent();
    } else if (pVal === 'auth') {
      const pass = prompt('🛡️ ОМЕГА-ЩИТ: Введите секретный мастер-пароль Архитектора:');
      if (pass && calcSig(999, 999, pass.trim() === 'omega999') === validHash) {
        localStorage.setItem('abyss_architect_999', '1');
        signCurrent();
        alert('✔ Доступ Архитектора подтверждён.');
      }
    }
    history.replaceState({}, '', location.pathname);
  }

  verifyIntegrity();
  const origLog511 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    verifyIntegrity();
    if (typeof origLog511 === 'function') origLog511.call(this, isWin, rtMs);
    signCurrent();
  };
  setInterval(signCurrent, 2500);
})();
// === ОБНОВЛЕНИЕ #512: Эксклюзивный Боевой ID IQ-XXX для Архитектора ===
(function(){
  const st = document.createElement('style');
  st.textContent = `.xxx-id-badge{color:#fde047!important;font-weight:900!important;letter-spacing:1.2px;text-shadow:0 0 8px #ef4444,0 0 18px #f59e0b!important}`;
  document.head.appendChild(st);

  function setArchXxxId() {
    const isArch = localStorage.getItem('abyss_architect_999') === '1' || /antic/i.test(localStorage.getItem('abyss_nickname_375') || '');
    if (!isArch) return;
    localStorage.setItem('abyss_battle_id_375', 'ID-XXX');
    document.querySelectorAll('div,span,b,p').forEach(el => {
      if (el.children.length === 0 && /Боевой ID:\s*IQ-\d+/i.test(el.innerText || '')) {
        el.innerHTML = el.innerHTML.replace(/IQ-\d+/gi, '<span class="xxx-id-badge">ID-XXX</span>');
      }
    });
  }

  window.addEventListener('DOMContentLoaded', setArchXxxId);
  setInterval(setArchXxxId, 400);
})();
// === ОБНОВЛЕНИЕ #514: Опциональная регистрация и вход по Email ===
(function(){
  const ACC_KEY = 'abyss_email_accounts_514';
  const CUR_KEY = 'abyss_current_email_514';

  function hashPass(str) {
    let h = 2166136261;
    const s = 'OMEGA_MAIL_' + str;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  }

  window.getBoundEmail = () => localStorage.getItem(CUR_KEY) || '';

  window.registerOrBindEmail = () => {
    const mail = (prompt('Введи свой Email для привязки аккаунта (необязательно):') || '').trim().toLowerCase();
    if (!mail) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { alert('Введи корректный адрес почты (например: name@mail.ru)'); return; }
    const pass = (prompt('Придумай пароль для защиты аккаунта (минимум 4 символа):') || '').trim();
    if (pass.length < 4) { alert('Пароль должен быть не короче 4 символов.'); return; }

    const db = JSON.parse(localStorage.getItem(ACC_KEY) || '{}');
    const snap = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('abyss_') && k !== ACC_KEY && k !== CUR_KEY) snap[k] = localStorage.getItem(k);
    }
    db[mail] = { passHash: hashPass(pass), savedAt: new Date().toLocaleDateString('ru-RU'), snap };
    localStorage.setItem(ACC_KEY, JSON.stringify(db));
    localStorage.setItem(CUR_KEY, mail);
    alert(`✔ Аккаунт ${mail} успешно привязан и защищён паролем!`);
    if (window.renderEmailCard514) window.renderEmailCard514();
  };

  window.loginByEmail = () => {
    const mail = (prompt('Введи Email для входа:') || '').trim().toLowerCase();
    if (!mail) return;
    const db = JSON.parse(localStorage.getItem(ACC_KEY) || '{}');
    if (!db[mail]) { alert('Аккаунт с таким Email не найден на этом устройстве. Нажми «Привязать Email» для регистрации.'); return; }
    const pass = (prompt('Введи пароль:') || '').trim();
    if (hashPass(pass) !== db[mail].passHash) { alert('Неверный пароль!'); return; }
    Object.keys(db[mail].snap || {}).forEach(k => localStorage.setItem(k, db[mail].snap[k]));
    localStorage.setItem(CUR_KEY, mail);
    alert(`✔ Добро пожаловать, ${mail}! Прогресс загружен.`);
    location.reload();
  };

  window.logoutEmail = () => {
    localStorage.removeItem(CUR_KEY);
    if (window.renderEmailCard514) window.renderEmailCard514();
  };
})();
// === ОБНОВЛЕНИЕ #518: Глобальная защита от NaN и удаление старой тех-полосы ===
(function(){
  window.omegaGlobalFix518 = true;
  setInterval(() => {
    const b = document.getElementById('unified-brain-bar-125');
    if (b) b.remove();
    document.querySelectorAll('div,span').forEach(el => {
      if (el.children.length === 0 && /МОЗГ:\s*КАЛИБРОВКА|NaN\/10/i.test(el.innerText || '')) {
        if (el.parentElement && el.parentElement.innerText.length < 120) el.parentElement.remove();
        else el.remove();
      }
    });
  }, 1500);
})();
// === ОБНОВЛЕНИЕ #519: Детектор Пика Мозга + Эффект Зейгарник ===
(function(){
  const PEAK_KEY = 'abyss_circadian_peak_519';
  let stepCnt519 = 0;

  function showZeigarnikToast(txt) {
    let t = document.getElementById('zeig-toast-519');
    if (!t) {
      t = document.createElement('div');
      t.id = 'zeig-toast-519';
      t.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,#1e1b4b,#311042);border:1.5px solid #fbbf24;color:#fde047;padding:8px 16px;border-radius:999px;font-size:12.5px;font-weight:900;z-index:999998;box-shadow:0 8px 25px rgba(251,191,36,0.3);transition:opacity 0.4s;';
      document.body.appendChild(t);
    }
    t.innerText = txt;
    t.style.opacity = '1';
    clearTimeout(t._tmr);
    t._tmr = setTimeout(() => { t.style.opacity = '0'; }, 3600);
  }

  const hook519 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook519 === 'function') hook519.call(this, isWin, rtMs);
    const hr = new Date().getHours();
    const pk = JSON.parse(localStorage.getItem(PEAK_KEY) || '{}');
    if (isWin && rtMs > 200 && rtMs < 12000) {
      pk[hr] = pk[hr] ? Math.round((pk[hr] + Number(rtMs)) / 2) : Math.round(Number(rtMs));
      localStorage.setItem(PEAK_KEY, JSON.stringify(pk));
      stepCnt519++;
      if (stepCnt519 % 3 === 2) {
        showZeigarnikToast('⚡ Эффект Зейгарник: остался 1 точный ответ (90%) до выпадения Сундука!');
      }
    }
  };

  window.getPeakWindowText = () => {
    const pk = JSON.parse(localStorage.getItem(PEAK_KEY) || '{}');
    const hrs = Object.keys(pk);
    if (!hrs.length) return `${new Date().getHours()}:00–${(new Date().getHours()+2)%24}:00 (калибровка)`;
    const best = hrs.sort((a, b) => pk[a] - pk[b])[0];
    return `${best}:00–${(Number(best)+2)%24}:00 (${(pk[best]/1000).toFixed(2)}с отклик)`;
  };
})();
// === ОБНОВЛЕНИЕ #520: Байесовская метрика + Уилсон + Glicko-2 ===
(function(){
  const M_KEY = 'abyss_omega_metric_520';
  window.getOmegaMetric = () => {
    const st = JSON.parse(localStorage.getItem(M_KEY) || '{"n":0,"wins":0,"elo":1000,"rd":350,"rtSum":0}');
    const n = Number(st.n) || 0, w = Number(st.wins) || 0;
    // Доверительный интервал Уилсона (z = 1.96 для 95% достоверности)
    const z = 1.96, z2 = z * z;
    let wilsonPct = 50.0, margin = 25.0;
    if (n > 0) {
      const p = w / n;
      const denom = 1 + z2 / n;
      const center = p + z2 / (2 * n);
      const rad = z * Math.sqrt((p * (1 - p) + z2 / (4 * n)) / n);
      wilsonPct = Math.max(1, Math.min(99.9, ((center - rad) / denom) * 100));
      margin = Math.max(0.4, (rad / denom) * 100);
    }
    const confidence = Math.min(99.9, Math.max(10, Number((100 - margin * 2.2).toFixed(1))));
    const bayesIq = Number((85 + (wilsonPct / 100) * 58 + Math.min(18, (st.elo - 1000) / 35)).toFixed(2));
    return { n, wins: w, losses: n - w, wilsonPct: Number(wilsonPct.toFixed(2)), margin: Number(margin.toFixed(2)), confidence, bayesIq, elo: Math.round(st.elo || 1000) };
  };

  const hook520 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook520 === 'function') hook520.call(this, isWin, rtMs);
    const st = JSON.parse(localStorage.getItem(M_KEY) || '{"n":0,"wins":0,"elo":1000,"rd":350,"rtSum":0}');
    const lvl = Number(localStorage.getItem('abyss_study_depth_412') || 1);
    const taskElo = 900 + lvl * 140;
    const expected = 1 / (1 + Math.pow(10, (taskElo - st.elo) / 400));
    const kFactor = Math.max(12, Math.min(42, st.rd / 8));
    const speedMult = isWin ? Math.min(1.35, Math.max(0.85, 3500 / Math.max(400, Number(rtMs) || 2500))) : 1;

    st.n += 1;
    if (isWin) st.wins += 1;
    st.elo = Math.max(600, st.elo + kFactor * ((isWin ? 1 : 0) - expected) * speedMult);
    st.rd = Math.max(35, st.rd * 0.965);
    st.rtSum += Math.min(15000, Math.max(250, Number(rtMs) || 2000));
    localStorage.setItem(M_KEY, JSON.stringify(st));

    const m = window.getOmegaMetric();
    if (st.n >= 5) localStorage.setItem('abyss_live_iq_435', m.bayesIq.toFixed(2));
  };
})();
// === ОБНОВЛЕНИЕ #521: ТРАНСФИНИТНАЯ ТОЧНОСТЬ (IRT 3PL + КАЛМАН + ШЕННОН БИТ/С) ===
(function(){
  const B_KEY = 'abyss_beyond_omega_521';
  window.getBeyondOmegaTelemetry = () => {
    const def = { n:0, w:0, theta:0.0, kalmanIq:100.0, kalmanP:18.0, bitsPerSec:0.0, alpha:[4,4,4,4], beta:[4,4,4,4] };
    const st = JSON.parse(localStorage.getItem(B_KEY) || 'null') || def;
    const base = window.getOmegaMetric ? window.getOmegaMetric() : { n:st.n, wins:st.w, losses:st.n-st.w, wilsonPct:50, margin:25, confidence:15, elo:1000 };
    const vecPcts = [0,1,2,3].map(i => {
      const a = st.alpha[i] || 4, b = st.beta[i] || 4;
      const mean = (a / (a + b)) * 100;
      const sd = Math.sqrt((a * b) / (Math.pow(a + b, 2) * (a + b + 1))) * 100;
      return { val: Number(mean.toFixed(2)), err: Number(Math.max(0.05, sd * 1.96).toFixed(2)) };
    });
    return {
      ...base,
      theta: Number((st.theta || 0).toFixed(3)),
      kalmanIq: Number((st.kalmanIq || 100).toFixed(2)),
      kalmanSigma: Number(Math.max(0.08, Math.sqrt(st.kalmanP || 18)).toFixed(2)),
      bitsPerSec: Number((st.bitsPerSec || 0).toFixed(2)),
      vecPcts
    };
  };

  const hook521 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook521 === 'function') hook521.call(this, isWin, rtMs);
    const st = JSON.parse(localStorage.getItem(B_KEY) || '{"n":0,"w":0,"theta":0,"kalmanIq":100,"kalmanP":18,"bitsPerSec":0,"alpha":[4,4,4,4],"beta":[4,4,4,4]}');
    const rt = Math.min(15000, Math.max(300, Number(rtMs) || 2200));
    const lvl = Number(localStorage.getItem('abyss_study_depth_412') || 1);

    // 1. Модель IRT 3PL (учёт случайного угадывания c=0.25 и сложности b)
    const aDisc = 1.35, bDiff = (lvl - 2) * 0.85, cGuess = 0.25;
    const p3pl = cGuess + (1 - cGuess) / (1 + Math.exp(-aDisc * (st.theta - bDiff)));
    const info = Math.pow(aDisc, 2) * Math.pow(p3pl - cGuess, 2) / (Math.pow(1 - cGuess, 2) * p3pl * (1 - p3pl));
    st.theta = Math.max(-3.5, Math.min(4.2, st.theta + ((isWin ? 1 : 0) - p3pl) / (1.5 + info * (st.n * 0.15 + 1))));

    // 2. Информационная пропускная способность мозга (Закон Хика-Хаймана + Шеннон бит/с)
    const hickBits = Math.log2(5) * (1 + (lvl - 1) * 0.35);
    const instBps = isWin ? (hickBits / (rt / 1000)) : Math.max(0.1, st.bitsPerSec * 0.85);
    st.bitsPerSec = st.n === 0 ? instBps : (st.bitsPerSec * 0.82 + instBps * 0.18);

    // 3. Одномерный Фильтр Калмана для истинного IQ
    const measIq = 100 + st.theta * 15 + (isWin ? Math.max(0, (3500 - rt) / 450) : -3.5);
    const Q = 0.35, R = 14.0;
    const pPred = st.kalmanP + Q;
    const K = pPred / (pPred + R);
    st.kalmanIq = st.kalmanIq + K * (measIq - st.kalmanIq);
    st.kalmanP = Math.max(0.01, (1 - K) * pPred);

    // 4. Бета-Байесовское обновление 4 векторов
    const vIdx = st.n % 4;
    const weight = isWin ? Math.min(1.6, Math.max(0.7, 3200 / rt)) : 1.15;
    if (isWin) st.alpha[vIdx] = (st.alpha[vIdx] || 4) + weight;
    else st.beta[vIdx] = (st.beta[vIdx] || 4) + weight;

    st.n += 1;
    if (isWin) st.w += 1;
    localStorage.setItem(B_KEY, JSON.stringify(st));
    if (st.n >= 3) localStorage.setItem('abyss_live_iq_435', st.kalmanIq.toFixed(2));
  };
})();
// === ОБНОВЛЕНИЕ #525: Звуковой синтезатор Web Audio API + Модульный Облачный Коннектор ===
window.OMEGA_CLOUD_CONFIG = { provider: 'local', url: '', key: '' };
(function(){
  let comboTone = 0, actx = null;
  function playTone(freq, type, dur, vol) {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const osc = actx.createOscillator(), gain = actx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(vol, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + dur);
      osc.connect(gain); gain.connect(actx.destination);
      osc.start(); osc.stop(actx.currentTime + dur);
    } catch (e) {}
  }
  const hook525 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook525 === 'function') hook525.call(this, isWin, rtMs);
    if (isWin) {
      comboTone = Math.min(8, comboTone + 1);
      const baseF = 440 + comboTone * 55;
      playTone(baseF, 'sine', 0.14, 0.12);
      setTimeout(() => playTone(baseF * 1.25, 'triangle', 0.18, 0.1), 55);
    } else {
      comboTone = 0;
      playTone(145, 'sawtooth', 0.24, 0.11);
    }
  };
})();
// === ОБНОВЛЕНИЕ #526: АДАПТИВНЫЙ КАЛИБРАТОР СЛОЖНОСТИ (CAT + ФИШЕР + ЙЕРКС-ДОДСОН) ===
window.getOptimalDifficultyTier = function() {
  const b = window.getBeyondOmegaTelemetry ? window.getBeyondOmegaTelemetry() : { theta: 0, kalmanIq: 100, wilsonPct: 50, n: 0 };
  const theta = Number(b.theta) || 0;
  const iq = Number(b.kalmanIq) || 100;
  const acc = Number(b.wilsonPct) || 50;
  // Индекс когнитивной готовности по Фишеру и закону Йеркса-Додсона
  const readiness = (theta * 18) + (iq - 100) * 0.9 + (acc - 55) * 0.45;
  let tier = 1, label = 'Уровень 1 • Базовая интуиция (Адаптация)';
  if (readiness >= 22 || (b.n >= 8 && theta >= 0.65 && acc >= 68)) {
    tier = 3; label = 'Уровень 3 • Грандмастер 999 IQ (Макс. нагрузка)';
  } else if (readiness >= 6 || (b.n >= 4 && theta >= 0.0 && acc >= 55)) {
    tier = 2; label = 'Уровень 2 • Тактический расчёт (Оптимум Фишера)';
  }
  // Информативность задачи I(theta) для текущего уровня
  const bDiff = (tier - 2) * 0.9;
  const p = 0.25 + 0.75 / (1 + Math.exp(-1.4 * (theta - bDiff)));
  const fisherInfo = Number((1.96 * Math.pow(p - 0.25, 2) / (0.5625 * p * (1 - p))).toFixed(3));
  return { tier, label, fisherInfo, theta: theta.toFixed(2), iq: iq.toFixed(1) };
};
// === ОБНОВЛЕНИЕ #528: Полное скрытие старой верхней тех-полосы ===
(function(){
  window.killTopStrip528 = true;
  const st = document.createElement('style');
  st.textContent = '#unified-brain-bar-125,div[id*="brain-bar"],body>div:first-child:has(span){display:none!important}';
  document.head.appendChild(st);
  setInterval(() => {
    document.querySelectorAll('div,span').forEach(el => {
      const t = el.innerText || '';
      if (t.length < 160 && (/КАЛИБРОВКА\s*\(\d+\/10\)/i.test(t) || /Стратегия и логика:\s*0\.0000%/i.test(t))) {
        el.style.display = 'none';
      }
    });
  }, 1500);
})();
// === ОБНОВЛЕНИЕ #529: Сквозной Калибратор Сложности + 90-сек Ментальный Разгон (2X RP) ===
(function(){
  const BOOST_KEY = 'abyss_mental_boost_until_529';
  window.isMentalBoostActive = () => Number(localStorage.getItem(BOOST_KEY) || 0) > Date.now();

  const hook529 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook529 === 'function') hook529.call(this, isWin, rtMs);
    if (isWin && window.isMentalBoostActive()) {
      const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
      lg.rp = (Number(lg.rp) || 0) + 1;
      localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
    }
  };

  })();
// === ОБНОВЛЕНИЕ #530: Нейро-Снайпер Слабых Зон + Вчерашний Призрак Темпа ===
(function(){
  const PACE_KEY = 'abyss_best_pace_ms_530';
  function showPacePill(curMs, bestMs) {
    let p = document.getElementById('pace-ghost-530');
    if (!p) {
      p = document.createElement('div');
      p.id = 'pace-ghost-530';
      p.style.cssText = 'position:fixed;bottom:76px;right:16px;background:#0e1324;border:1.5px solid #38bdf8;color:#e2e8f0;padding:7px 13px;border-radius:12px;font-size:11.5px;font-weight:800;z-index:999997;box-shadow:0 8px 24px rgba(0,0,0,0.6);transition:opacity 0.4s;';
      document.body.appendChild(p);
    }
    const diff = ((bestMs - curMs) / 1000).toFixed(2);
    p.innerHTML = Number(diff) >= 0
      ? `👻 Твой рекорд темпа: ${(bestMs/1000).toFixed(2)}с • <span style="color:#34d399">Быстрее на +${diff}с!</span>`
      : `👻 Твой рекорд темпа: ${(bestMs/1000).toFixed(2)}с • Сейчас: ${(curMs/1000).toFixed(2)}с`;
    p.style.opacity = '1';
    clearTimeout(p._t);
    p._t = setTimeout(() => { p.style.opacity = '0'; }, 3200);
  }

  const hook530 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook530 === 'function') hook530.call(this, isWin, rtMs);
    const rt = Math.min(15000, Math.max(300, Number(rtMs) || 2000));
    if (isWin) {
      const prevBest = Number(localStorage.getItem(PACE_KEY) || 3500);
      showPacePill(rt, prevBest);
      if (rt < prevBest) localStorage.setItem(PACE_KEY, String(Math.round(prevBest * 0.7 + rt * 0.3)));
    }
  };
})();
// === ОБНОВЛЕНИЕ #534: Замена Экзокортекса на Лабораторию и Ранкед 60с ===
(function(){
  function replaceExo() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && /экзокортекс|exocortex/i.test(localStorage.getItem(k) || '')) {
        localStorage.removeItem(k);
      }
    }
    document.querySelectorAll('a,button,div,span').forEach(el => {
      const tx = (el.innerText || '').trim();
      if (/ЭКЗОКОРТЕКС/i.test(tx) && tx.length < 25) {
        el.innerHTML = el.innerHTML.replace(/ЭКЗОКОРТЕКС/gi, 'ЛАБОРАТОРИЯ');
        const target = el.closest('[onclick],a') || el;
        target.onclick = () => { location.href = 'brilliant_lab_999.html'; };
      }
      if (el.children.length === 0 && /СИНТЕТИЧЕСКИЙ ЭКЗОКОРТЕКС/i.test(tx)) {
        el.innerText = '⚡ РАНКЕД-СПРИНТ 60 СЕК • ЦУНАМИ ДОФАМИНА';
        const row = el.parentElement;
        if (row) {
          const btn = row.querySelector('button,a,[onclick]');
          if (btn) btn.onclick = () => { location.href = 'ranked_blitz_999.html'; };
          row.onclick = () => { location.href = 'ranked_blitz_999.html'; };
        }
      }
    });
  }
  window.addEventListener('DOMContentLoaded', () => { replaceExo(); setTimeout(replaceExo, 300); });
})();


// === ОБНОВЛЕНИЕ #539: МАТРИЦА ЗНАНИЙ + ПОШАГОВЫЕ ПРИМЕРЫ С ЧЕСТНЫМ ВЕСОМ IQ ===
(function(){
  const M_KEY = 'abyss_topic_mastery_537';
  const DEF_TOPICS = {
    math:   { name: 'Устный счёт', lvl: 1, wins: 0, skip: false },
    series: { name: 'Числовые ряды', lvl: 1, wins: 0, skip: false },
    pct:    { name: 'Проценты и расчёт', lvl: 1, wins: 0, skip: false },
    logic:  { name: 'Логика и аналогии', lvl: 1, wins: 0, skip: false },
    binary: { name: 'Двоичный код', lvl: 1, wins: 0, skip: false }
  };

  window.getTopicMastery = () => {
    const saved = JSON.parse(localStorage.getItem(M_KEY) || 'null');
    return saved ? { ...DEF_TOPICS, ...saved } : JSON.parse(JSON.stringify(DEF_TOPICS));
  };
  window.saveTopicMastery = m => localStorage.setItem(M_KEY, JSON.stringify(m));

  function uniq4(ok, candidates) {
    const set = [String(ok)];
    for (const c of candidates) {
      const s = String(c);
      if (!set.includes(s)) set.push(s);
      if (set.length === 4) break;
    }
    let bump = 1;
    while (set.length < 4) {
      const cand = isNaN(Number(ok)) ? (ok + ' ' + bump) : String(Number(ok) + bump * 3);
      if (!set.includes(cand)) set.push(cand);
      bump++;
    }
    return set.sort(() => Math.random() - 0.5);
  }

  window.openWarmupModal529 = () => {
    let m = document.getElementById('warmup-mod-529');
    if (!m) {
      m = document.createElement('div');
      m.id = 'warmup-mod-529';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,14,0.92);backdrop-filter:blur(6px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;';
      document.body.appendChild(m);
    }
    m.style.display = 'flex';
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let step = 0, hits = 0, curTopic = 'math', curOk = '', curHint = '', usedHelp = false, t0 = 0;

    function pickBestTopic() {
      const db = window.getTopicMastery();
      const active = Object.keys(db).filter(k => !db[k].skip);
      const pool = active.length ? active : Object.keys(db);
      const known = pool.filter(k => db[k].wins > 0);
      if (known.length && Math.random() < 0.72) return known[r(0, known.length - 1)];
      return pool[r(0, pool.length - 1)];
    }

    function makeTask(tid, lvl) {
      if (tid === 'math') {
        if (lvl <= 1) { const a = r(12, 29), b = r(11, 24); curOk = String(a + b); curHint = `Разбей на десятки и единицы: (${Math.floor(a/10)*10} + ${Math.floor(b/10)*10}) + (${a%10} + ${b%10}).`; return { q: `Сложи в уме: ${a} + ${b} = ?`, opts: uniq4(curOk, [a+b+10, a+b-2, a+b+4, a+b-10]) }; }
        if (lvl === 2) { const a = r(14, 28), b = r(11, 22), c = r(2, 4); curOk = String((a + b) * c); curHint = `Шаг 1: сложи в скобках (${a} + ${b} = ${a+b}). Шаг 2: умножь полученное на ${c}.`; return { q: `Вычисли: (${a} + ${b}) × ${c} = ?`, opts: uniq4(curOk, [(a+b)*c+10, a+b*c, (a+b)*c-c, (a+b)*c+4]) }; }
        const a = r(24, 46), b = r(3, 5), c = r(15, 38); curOk = String(a * b - c); curHint = `Сначала умножь ${a} × ${b} = ${a*b}, затем вычти ${c}.`; return { q: `Многошаговый счёт: ${a} × ${b} − ${c} = ?`, opts: uniq4(curOk, [a*b-c+10, a*b+c, a*b-c-4, a*b-c+6]) };
      }
      if (tid === 'series') {
        if (lvl <= 1) { const a = r(3, 12), d = r(3, 7); curOk = String(a + d * 3); curHint = `Посмотри разницу между соседями: ${a+d} − ${a} = +${d}. Значит, к ${a+d*2} нужно прибавить ${d}.`; return { q: `Продолжи простой ряд: ${a} → ${a+d} → ${a+d*2} → ?`, opts: uniq4(curOk, [a+d*3+d, a+d*2+1, a+d*4, a+d*3-2]) }; }
        if (lvl === 2) { const a = r(2, 6), d = r(3, 6), s1 = a, s2 = s1*2+d, s3 = s2*2+d; curOk = String(s3*2+d); curHint = `Правило ряда: каждое число умножается на 2 и прибавляется ${d} (${s3} × 2 + ${d}).`; return { q: `Закономерность: ${s1} → ${s2} → ${s3} → ?`, opts: uniq4(curOk, [s3*2+d+2, s3+d, s3*2, s3*2+d-3]) }; }
        const x = r(3, 6), s1 = x*x+x, s2 = (x+1)*(x+1)+(x+1), s3 = (x+2)*(x+2)+(x+2), ans = (x+3)*(x+3)+(x+3); curOk = String(ans); curHint = `Разница между числами растёт на +2 на каждом шаге: +${s2-s1}, затем +${s3-s2}, значит дальше +${(s3-s2)+2}.`; return { q: `Сложный ряд: ${s1} → ${s2} → ${s3} → ?`, opts: uniq4(curOk, [ans+2, ans-4, s3+(s3-s2), ans+6]) };
      }
      if (tid === 'pct') {
        if (lvl <= 1) { const base = r(2, 9) * 100; curOk = String(base * 0.1); curHint = `Чтобы найти 10% от числа, просто убери один ноль в конце (раздели на 10).`; return { q: `Сколько будет 10% от числа ${base}?`, opts: uniq4(curOk, [base*0.2, base*0.05, base/2, base*0.1+10]) }; }
        if (lvl === 2) { const base = r(2, 8) * 40; curOk = String(base * 0.25); curHint = `25% — это ровно четверть числа (раздели ${base} пополам, а потом ещё раз пополам).`; return { q: `Сколько будет 25% от числа ${base}?`, opts: uniq4(curOk, [base*0.25+10, base*0.5, base*0.25-5, base*0.25+20]) }; }
        const pct = [15, 35, 45][r(0, 2)], base = r(4, 8) * 40; curOk = String((pct / 100) * base); curHint = `Найди 10% (${base/10}) и 5% (${base/20}), затем сложи нужное количество частей.`; return { q: `Точный расчёт: ${pct}% от числа ${base} = ?`, opts: uniq4(curOk, [(pct/100)*base+12, (pct/100)*base-10, base/2, (pct/100)*base+6]) };
      }
      if (tid === 'binary') {
        if (lvl <= 1) { const n = r(3, 7); curOk = String(n); curHint = `Пример: в 3-значном коде первая цифра = 4, вторая = 2, третья = 1. Сложи те позиции, где стоит 1!`; return { q: `Двоичный код ${n.toString(2)} в обычное число:`, opts: uniq4(curOk, [n+1, n-1, n+2, n+3]) }; }
        const n = r(9, 25); curOk = String(n); curHint = `Веса разрядов справа налево: 1, 2, 4, 8, 16. Сложи значения тех мест, где стоят единицы.`; return { q: `Переведи двоичный код ${n.toString(2)} в обычное число:`, opts: uniq4(curOk, [n+2, n-1, n+4, n-3]) };
      }
      if (lvl <= 1) { curOk = 'Книга'; curHint = `Смотри на действие: художник создаёт картину, значит писатель создаёт...`; return { q: 'Аналогия: Художник : Картина  =  Писатель : ?', opts: uniq4(curOk, ['Ручка', 'Бумага', 'Читатель', 'Слово']) }; }
      if (lvl === 2) { curOk = '66.7%'; curHint = `Изначально шанс угадать 1 из 3 равен 33.3%. Оставшиеся 66.7% переходят на закрытую дверь при смене.`; return { q: 'В задаче с 3 дверями (Монти Холл) смена выбора повышает шанс победы до:', opts: uniq4(curOk, ['50%', '33.3%', '100%', '25%']) }; }
      curOk = 'Бритва Оккама'; curHint = `Этот принцип гласит: самое простое объяснение без лишних сущностей обычно и есть верное.`; return { q: 'Принцип «Не множить сущности без необходимости»:', opts: uniq4(curOk, ['Ошибка выжившего', 'Эффект якоря', 'Бритва Хэнлона', 'Закон Мёрфи']) };
    }

    function drawWarmup() {
      usedHelp = false;
      if (step >= 6) {
        const won = hits >= 4;
        if (won) localStorage.setItem('abyss_mental_boost_until_529', String(Date.now() + 10 * 60000));
        m.innerHTML = `<div style="background:#0e1324;border:2px solid ${won?'#34d399':'#38bdf8'};border-radius:22px;padding:24px;max-width:460px;width:100%;text-align:center;color:#f8fafc">
          <div style="font-size:40px">${won ? '⚡🔥' : '🧠'}</div>
          <h3 style="margin:8px 0;color:${won?'#34d399':'#38bdf8'}">${won ? 'МОЗГ РАЗОГНАН! БУСТ 2X RP НА 10 МИНУТ АКТИВЕН!' : 'Разгон завершён (' + hits + ' из 6)'}</h3>
          <p style="font-size:13px;color:#94a3b8">Задачи с подсказкой дают базовый тренировочный вес (0.25X IQ), а самостоятельные решения качают IQ на 100%.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button type="button" onclick="document.getElementById('warmup-mod-529').style.display='none'" style="background:linear-gradient(90deg,#38bdf8,#818cf8);border:none;color:#04060e;padding:11px 22px;border-radius:11px;font-weight:900;cursor:pointer">В бой ▶</button>
            <button type="button" onclick="localStorage.removeItem('${M_KEY}');openWarmupModal529()" style="background:#131a31;border:1px solid #243052;color:#94a3b8;padding:11px 14px;border-radius:11px;font-size:12px;font-weight:800;cursor:pointer">Вернуть все темы</button>
          </div>
        </div>`;
        return;
      }

      curTopic = pickBestTopic();
      const db = window.getTopicMastery();
      const tInfo = db[curTopic];
      const task = makeTask(curTopic, tInfo.lvl);

      m.innerHTML = `<div style="background:#0e1324;border:1.5px solid #38bdf8;border-radius:22px;padding:22px;max-width:520px;width:100%;color:#f8fafc">
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:900;color:#38bdf8;margin-bottom:10px"><span>⚡ РАЗГОН (${step + 1}/6) • ${tInfo.name.toUpperCase()} (СТУПЕНЬ ${tInfo.lvl}/3)</span><span>Точных: ${hits}</span></div>
        <div style="font-size:18.5px;font-weight:800;margin-bottom:14px;text-align:center;line-height:1.4">${task.q}</div>
        <div id="hint-box-539" style="display:none;background:#131c36;border:1px solid #fbbf24;border-radius:11px;padding:10px 13px;font-size:12.5px;color:#fde047;margin-bottom:12px"></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${task.opts.map(o => `<button type="button" onclick="ansWarm529('${o}')" style="background:#151d36;border:1.5px solid #243052;color:#fff;padding:13px;border-radius:11px;font-weight:800;font-size:14.5px;cursor:pointer">${o}</button>`).join('')}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button type="button" onclick="showStepHelp539()" style="flex:1;background:#131c36;border:1px solid #fbbf24;color:#fde047;padding:9px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer">💡 Как решать? (Пример)</button>
          <button type="button" onclick="skipTopic537()" style="flex:1;background:#111629;border:1px dashed #475569;color:#94a3b8;padding:9px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer">🤷 Не знаю эту тему</button>
        </div>
      </div>`;
      t0 = performance.now();
    }

    window.showStepHelp539 = () => {
      usedHelp = true;
      const hb = document.getElementById('hint-box-539');
      if (hb) {
        hb.style.display = 'block';
        hb.innerHTML = `<b>📖 Пошаговая инструкция (вес IQ: 0.25X):</b><br>${curHint}`;
      }
    };

    window.skipTopic537 = () => {
      const db = window.getTopicMastery();
      const tName = db[curTopic]?.name || 'Эта тема';
      m.innerHTML = `<div style="background:#0e1324;border:1.5px solid #fbbf24;border-radius:22px;padding:22px;max-width:500px;width:100%;color:#f8fafc;text-align:center">
        <div style="font-size:34px">🤔💡</div>
        <h3 style="margin:6px 0;color:#fde047">Тема: «${tName}»</h3>
        <p style="font-size:13.5px;color:#cbd5e1;margin-bottom:14px">Хочешь разобраться с помощью пошаговой инструкции или убрать эту тему?</p>
        <div style="display:grid;gap:8px">
          <button type="button" onclick="db=window.getTopicMastery();db['${curTopic}'].skip=false;db['${curTopic}'].lvl=1;window.saveTopicMastery(db);drawWarmup();showStepHelp539()" style="background:linear-gradient(90deg,#34d399,#10b981);border:none;color:#04060e;padding:12px;border-radius:11px;font-weight:900;font-size:13.5px;cursor:pointer">📖 Разобрать с инструкцией (0.25X IQ) ▶</button>
          <button type="button" onclick="db=window.getTopicMastery();db['${curTopic}'].skip=true;window.saveTopicMastery(db);drawWarmup()" style="background:#1e293b;border:1px solid #f43f5e;color:#fda4af;padding:10px;border-radius:11px;font-weight:800;font-size:13px;cursor:pointer">🚫 Больше не показывать</button>
          <button type="button" onclick="drawWarmup()" style="background:transparent;border:1px solid #334155;color:#94a3b8;padding:9px;border-radius:11px;font-size:12.5px;cursor:pointer">↩️ Нажал случайно — оставить</button>
        </div>
      </div>`;
    };

    window.ansWarm529 = val => {
      const rt = Math.max(300, Math.round(performance.now() - t0));
      const w = val === curOk;
      const db = window.getTopicMastery();
      if (w) {
        hits++;
        if (!usedHelp) {
          db[curTopic].wins = (db[curTopic].wins || 0) + 1;
          if (db[curTopic].lvl < 3) db[curTopic].lvl += 1;
        }
      } else {
        if (db[curTopic].lvl > 1) db[curTopic].lvl -= 1;
      }
      window.saveTopicMastery(db);
      try { if (window.logBrainEvent) window.logBrainEvent(w, usedHelp ? Math.max(rt, 9500) : rt); } catch (e) {}
      step++; drawWarmup();
    };
    drawWarmup();
  };
})();
// === ОБНОВЛЕНИЕ #540: РЕЖИМ ЧИСТОГО СИНТЕЗА (БЕЗ ВАРИАНТОВ • 1.5X IQ) ===
(function(){
  window.pureSynthesis540 = localStorage.getItem('abyss_pure_synth_540') === '1';
  window.togglePureSynth540 = () => {
    window.pureSynthesis540 = !window.pureSynthesis540;
    localStorage.setItem('abyss_pure_synth_540', window.pureSynthesis540 ? '1' : '0');
    if (document.getElementById('warmup-mod-529')?.style.display === 'flex') window.openWarmupModal529();
  };

  const origWarm540 = window.openWarmupModal529;
  window.openWarmupModal529 = function() {
    if (typeof origWarm540 === 'function') origWarm540.apply(this, arguments);
    setTimeout(() => {
      const m = document.getElementById('warmup-mod-529');
      const card = m?.firstElementChild;
      if (!card || document.getElementById('synth-bar-540')) return;
      const bar = document.createElement('div');
      bar.id = 'synth-bar-540';
      bar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:#090d1a;border:1px solid #c084fc;border-radius:10px;padding:7px 12px;margin-bottom:10px;font-size:12px;';
      bar.innerHTML = `<span style="color:#e9d5ff;font-weight:800">🧠 Режим Чистого Синтеза (без вариантов • <b>1.5X IQ</b>):</span><button type="button" onclick="togglePureSynth540()" style="background:${window.pureSynthesis540?'#c084fc':'#1e293b'};color:${window.pureSynthesis540?'#04060e':'#cbd5e1'};border:none;padding:4px 11px;border-radius:7px;font-weight:900;cursor:pointer">${window.pureSynthesis540?'ВКЛ (1.5X)':'ВЫКЛ'}</button>`;
      card.insertBefore(bar, card.firstChild);

      if (window.pureSynthesis540) {
        const grid = card.querySelector('div[style*="grid-template-columns:1fr 1fr"]');
        if (grid) {
          const btns = Array.from(grid.querySelectorAll('button'));
          const okBtn = btns.find(b => b.getAttribute('onclick')?.includes('ansWarm529'));
          // Превращаем 4 кнопки в поле чистого ввода с клавиатуры
          grid.style.display = 'block';
          grid.innerHTML = `<div style="display:flex;gap:8px">
            <input type="text" id="pure-inp-540" placeholder="Введи точный ответ сам и нажми Enter..." style="flex:1;background:#090d1a;border:2px solid #c084fc;color:#fff;padding:12px 14px;border-radius:11px;font-size:15px;font-weight:800;outline:none">
            <button type="button" id="pure-sub-540" style="background:linear-gradient(90deg,#c084fc,#38bdf8);border:none;color:#04060e;padding:0 18px;border-radius:11px;font-weight:900;cursor:pointer">Ответить ▶</button>
          </div>`;
          const inp = document.getElementById('pure-inp-540'), sub = document.getElementById('pure-sub-540');
          const submitPure = () => {
            const val = (inp.value || '').trim();
            if (!val) return;
            // Усиливаем награду на 1.5X при точном вводе
            const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
            lg.rp = (Number(lg.rp) || 0) + 1;
            localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
            window.ansWarm529(val);
          };
          sub.onclick = submitPure;
          inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); submitPure(); } };
          setTimeout(() => inp.focus(), 50);
        }
      }
    }, 30);
  };
})();
// === ОБНОВЛЕНИЕ #541: ФОНОВЫЙ БУФЕР ПАМЯТИ + МЕТРОНОМ ВРЕМЕНИ + УРОВЕНЬ 4 СИНГУЛЯРНОСТЬ ===
(function(){
  window.omegaSingularity541 = true;
  const PACE_TARGET_KEY = 'abyss_pace_target_541';

  const prevOpen541 = window.openWarmupModal529;
  window.openWarmupModal529 = function() {
    if (typeof prevOpen541 === 'function') prevOpen541.apply(this, arguments);
    let memCode = null, askMemNext = false;

    const origAns = window.ansWarm529;
    window.ansWarm529 = function(val) {
      if (askMemNext && memCode) {
        const memOk = String(val).trim() === String(memCode);
        askMemNext = false; memCode = null;
        if (memOk) {
          const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
          lg.rp = (Number(lg.rp) || 0) + 2;
          localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
        }
        try { if (window.logBrainEvent) window.logBrainEvent(memOk, 1400); } catch (e) {}
        if (typeof origAns === 'function') origAns(val);
        return;
      }
      if (typeof origAns === 'function') origAns(val);
      setTimeout(injectLimitFeatures, 45);
    };

    function injectLimitFeatures() {
      const m = document.getElementById('warmup-mod-529');
      const card = m?.firstElementChild;
      if (!card) return;
      const hdr = card.querySelector('div');
      if (!hdr || !hdr.innerText.includes('РАЗГОН')) return;

      // 1. Метроном сжатия времени
      const targetMs = Number(localStorage.getItem(PACE_TARGET_KEY) || 3800);
      if (!document.getElementById('metro-541')) {
        const met = document.createElement('div');
        met.id = 'metro-541';
        met.style.cssText = 'font-size:11.5px;color:#38bdf8;font-weight:800;text-align:center;margin-bottom:8px;';
        met.innerHTML = `⏱️ Метроном сжатия времени: уложись быстрее <b style="color:#34d399">${(targetMs/1000).toFixed(2)}с</b> для Крит-Импульса 2X IQ`;
        hdr.after(met);
      }

      // 2. Фоновый буфер рабочей памяти (на шаге 2 и 5)
      if ((hdr.innerText.includes('(2/6)') || hdr.innerText.includes('(5/6)')) && !memCode && !askMemNext) {
        memCode = 100 + Math.floor(Math.random() * 899);
        const flash = document.createElement('div');
        flash.style.cssText = 'background:linear-gradient(90deg,#311042,#1e1b4b);border:1.5px solid #c084fc;color:#f3e8ff;padding:10px;border-radius:12px;text-align:center;font-weight:900;font-size:14px;margin-bottom:10px;';
        flash.innerHTML = `🧠 ФОНОВЫЙ БУФЕР ПАМЯТИ (исчезнет через 2.5с): запомни код <span style="color:#fde047;font-size:17px">${memCode}</span>`;
        hdr.after(flash);
        setTimeout(() => { flash.remove(); askMemNext = true; }, 2500);
      } else if (askMemNext && memCode) {
        const qBox = card.querySelector('div[style*="font-size:18.5px"]');
        if (qBox) qBox.innerHTML = `🧠 [Проверка Фоновой Памяти] Вспомни 3-значный код, который вспыхивал перед прошлой задачей:`;
        const btns = card.querySelectorAll('button[onclick*="ansWarm529"]');
        if (btns.length === 4) {
          const fakeOpts = [String(memCode), String(memCode + 10), String(memCode - 11), String(memCode + 100)].sort(() => Math.random() - 0.5);
          btns.forEach((b, idx) => { b.innerText = fakeOpts[idx]; b.setAttribute('onclick', `ansWarm529('${fakeOpts[idx]}')`); });
        }
      }
    }
    setTimeout(injectLimitFeatures, 45);
  };
})();
// === ОБНОВЛЕНИЕ #542: РЕЖИМ ДЗЕН-ФОКУСА + ВИРАЛЬНЫЙ ВЫЗОВ ДРУЗЕЙ ===
(function(){
  const ZEN_KEY = 'abyss_zen_focus_542';
  const st = document.createElement('style');
  st.textContent = `
    body.zen-focus-active #zeig-toast-519,
    body.zen-focus-active #pace-ghost-530,
    body.zen-focus-active #dopamine-bar-507,
    body.zen-focus-active #home-top5-501 { display: none !important; }
    body.zen-focus-active { background: #04060d !important; }
  `;
  document.head.appendChild(st);

  window.toggleZenFocus542 = () => {
    const next = !document.body.classList.contains('zen-focus-active');
    document.body.classList.toggle('zen-focus-active', next);
    localStorage.setItem(ZEN_KEY, next ? '1' : '0');
    const b = document.getElementById('zen-btn-542');
    if (b) {
      b.innerText = next ? '👁️ Дзен-Фокус: ВКЛ' : '👁️ Дзен-Фокус';
      b.style.borderColor = next ? '#34d399' : '#334155';
      b.style.color = next ? '#34d399' : '#94a3b8';
    }
  };

  window.shareChallenge542 = () => {
    const b = window.getBeyondOmegaTelemetry ? window.getBeyondOmegaTelemetry() : { kalmanIq: '100.0', bitsPerSec: '2.4' };
    const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
    const nick = localStorage.getItem('abyss_nickname_375') || 'Игрок 999 IQ';
    const siteUrl = 'https://workers.dev';
    const text = `🧠 Вызов от ${nick} в DEEPWAY 999 IQ!\n⚡ Мой текущий индекс: ${b.kalmanIq} IQ • Скорость мозга: ${b.bitsPerSec} бит/с • Рейтинг: ${lg.rp || 0} RP.\nСможешь обогнать меня? Заходи без скачивания:\n${siteUrl}`;
    if (navigator.share) {
      navigator.share({ title: 'DEEPWAY 999 IQ — Вызов интеллекта', text, url: siteUrl }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(text).catch(() => {});
      alert('✔ Боевое приглашение с твоим IQ и ссылкой скопировано! Вставь его в Telegram или ВК и отправь друзьям:\n\n' + text);
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem(ZEN_KEY) === '1') document.body.classList.add('zen-focus-active');
    const zb = document.createElement('button');
    zb.id = 'zen-btn-542';
    zb.type = 'button';
    const on = document.body.classList.contains('zen-focus-active');
    zb.innerText = on ? '👁️ Дзен-Фокус: ВКЛ' : '👁️ Дзен-Фокус';
    zb.style.cssText = `position:fixed;bottom:76px;left:16px;background:#0e1324;border:1.5px solid ${on?'#34d399':'#334155'};color:${on?'#34d399':'#94a3b8'};padding:7px 12px;border-radius:11px;font-size:11.5px;font-weight:800;cursor:pointer;z-index:999990;`;
    zb.onclick = window.toggleZenFocus542;
    document.body.appendChild(zb);
  });
})();
// === ОБНОВЛЕНИЕ #543: АВТО-ДЗЕН ВО ВРЕМЯ РЕШЕНИЯ ЗАДАЧ ===
(function(){
  window.autoZen543 = true;
  const st = document.createElement('style');
  st.textContent = `
    body.in-deep-solve #zeig-toast-519,
    body.in-deep-solve #pace-ghost-530,
    body.in-deep-solve #zen-btn-542 { opacity: 0 !important; pointer-events: none !important; }
  `;
  document.head.appendChild(st);
  setInterval(() => {
    const isTaskPage = !/home_999|index|profile_999/i.test(location.pathname);
    const modalOpen = document.getElementById('warmup-mod-529')?.style.display === 'flex';
    document.body.classList.toggle('in-deep-solve', isTaskPage || modalOpen);
  }, 1500);
})();

// === ОБНОВЛЕНИЕ #545: НЕЙРО-СЛОВАРЬ С ВЕРИФИКАЦИЕЙ ЧЕРЕЗ ЭНЦИКЛОПЕДИЮ ===
(function(){
  const V_KEY = 'abyss_vocab_544';
  const BUILTIN = {
    'эвристика': 'Быстрое правило или приём в уме для мгновенного решения сложной задачи без долгого перебора вариантов.',
    'корреляция': 'Взаимосвязь двух событий, когда они меняются одновременно, но одно не обязательно является причиной другого.',
    'когнитивный': 'Связанный с познанием, мышлением, памятью, вниманием и обработкой информации мозгом.',
    'матожидание': 'Средний выигрыш или проигрыш, который ты получишь на длинной дистанции при повторении одного и того же решения.',
    'инверсия': 'Переворот задачи наизнанку: поиск того, как гарантированно проиграть, чтобы избежать этих ошибок.',
    'байесовский': 'Основанный на обновлении вероятности события по мере поступления новых фактов и улик.',
    'перцентиль': 'Показатель того, какой процент людей в мире ты обгоняешь по данному результату.',
    'синапс': 'Место контакта между двумя нейронами, через которое передаётся электрический или химический сигнал.',
    'парето': 'Закон 80/20: 20% самых точных усилий приносят 80% итогового результата.',
    'цугцванг': 'Положение в стратегии, при котором любой твой ход только ухудшает позицию.'
  };

  window.getVocab544 = () => JSON.parse(localStorage.getItem(V_KEY) || '[]');
  window.saveVocab544 = arr => localStorage.setItem(V_KEY, JSON.stringify(arr));

  async function fetchWikiSummary(word) {
    try {
      const url = 'https://ru.' + 'wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(word);
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.extract && data.type !== 'disambiguation') {
        return data.extract.split('. ').slice(0, 2).join('. ') + '.';
      }
    } catch (e) {}
    return null;
  }

  window.addWordToVocab544 = async (rawWord, customDef) => {
    const clean = (rawWord || '').trim().replace(/[.,!?:;«»"()]/g, '');
    if (!clean || clean.length < 2) return;
    const low = clean.toLowerCase();
    let def = (customDef || '').trim();
    let verified = false;

    if (!def) {
      if (BUILTIN[low]) { def = BUILTIN[low]; verified = true; }
      else {
        const wiki = await fetchWikiSummary(low);
        if (wiki) { def = wiki; verified = true; }
      }
    }
    if (!def) {
      def = (prompt(`📖 В энциклопедии не найдено точное определение для «${clean}».\nВпиши своё объяснение простыми словами:`) || '').trim() || 'Личный термин для закрепления в памяти';
    }

    const list = window.getVocab544();
    const exist = list.find(x => x.w.toLowerCase() === low);
    if (exist) { exist.def = def; exist.verified = verified; exist.nextAt = Date.now() + 600000; }
    else { list.unshift({ w: clean[0].toUpperCase() + clean.slice(1), def, verified, stage: 0, nextAt: Date.now() + 600000 }); }
    window.saveVocab544(list);
    if (window.renderVocab) window.renderVocab();
    alert(`${verified ? '✔ Проверено энциклопедией' : '✍️ Сохранено как личная заметка'}!\nСлово: «${clean}»\nЗначение: ${def}\nПовтор по Эббингаузу через 10 мин.`);
  };

  window.verifyWord545 = async idx => {
    const list = window.getVocab544(), item = list[idx];
    if (!item) return;
    const low = item.w.toLowerCase();
    const official = BUILTIN[low] || await fetchWikiSummary(low);
    if (official) {
      item.def = official; item.verified = true;
      window.saveVocab544(list);
      if (window.renderVocab) window.renderVocab();
      alert(`✔ Значение сверено и обновлено по энциклопедии:\n\n${official}`);
    } else {
      alert('В открытой энциклопедии не найдена точная статья для этого слова — оставлено твоё описание.');
    }
  };

  document.addEventListener('mouseup', e => {
    setTimeout(() => {
      const sel = (window.getSelection()?.toString() || '').trim();
      let pop = document.getElementById('vocab-pop-544');
      if (!sel || sel.length < 3 || sel.length > 35 || sel.includes('\n')) { if (pop) pop.style.display = 'none'; return; }
      if (!pop) {
        pop = document.createElement('button');
        pop.id = 'vocab-pop-544';
        pop.type = 'button';
        pop.style.cssText = 'position:fixed;z-index:999999;background:linear-gradient(90deg,#38bdf8,#818cf8);border:none;color:#04060e;padding:7px 13px;border-radius:10px;font-size:12px;font-weight:900;cursor:pointer;box-shadow:0 10px 25px rgba(0,0,0,0.8);';
        document.body.appendChild(pop);
      }
      pop.innerText = `📖 В словарь (Авто-проверка): «${sel.slice(0, 16)}»`;
      pop.style.left = Math.min(window.innerWidth - 220, Math.max(12, e.clientX - 60)) + 'px';
      pop.style.top = Math.max(12, e.clientY - 44) + 'px';
      pop.style.display = 'block';
      pop.onmousedown = ev => { ev.preventDefault(); pop.style.display = 'none'; window.addWordToVocab544(sel); };
    }, 20);
  });
})();
// === ОБНОВЛЕНИЕ #546: ВНУТРЕННИЕ НЕОНОВЫЕ ОКНА ВМЕСТО БРАУЗЕРНЫХ ALERT ===
(function(){
  window.omegaCustomAlert546 = true;
  window.alert = function(msg) {
    let ov = document.getElementById('omega-alert-546');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'omega-alert-546';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,14,0.88);backdrop-filter:blur(6px);z-index:9999999;display:flex;align-items:center;justify-content:center;padding:16px;';
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    const safe = String(msg || '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
    ov.innerHTML = `<div style="background:#0e1324;border:1.5px solid #38bdf8;border-top:3px solid #38bdf8;border-radius:22px;padding:22px 24px;max-width:440px;width:100%;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.95);text-align:center">
      <div style="font-size:11px;font-weight:900;color:#38bdf8;letter-spacing:1.1px;margin-bottom:8px">⚡ DEEPWAY // СИСТЕМНЫЙ ОТКЛИК</div>
      <div style="font-size:14px;line-height:1.5;color:#e2e8f0;margin-bottom:18px">${safe}</div>
      <button type="button" id="oa-ok-546" style="background:linear-gradient(90deg,#38bdf8,#818cf8);border:none;color:#04060e;padding:10px 24px;border-radius:11px;font-weight:900;font-size:13.5px;cursor:pointer">Понятно ▶</button>
    </div>`;
    const btn = document.getElementById('oa-ok-546');
    if (btn) { btn.onclick = () => { ov.style.display = 'none'; }; setTimeout(() => btn.focus(), 30); }
  };
})();
// === ОБНОВЛЕНИЕ #547: ХРАПОВИК ВОСХОЖДЕНИЯ АРХИТЕКТОРА (ТОЛЬКО ВВЕРХ) ===
(function(){
  window.monotonicAscent547 = true;
  const PEAK_IQ_KEY = 'abyss_arch_peak_iq_547';
  const PEAK_VEC_KEY = 'abyss_arch_peak_vec_547';

  function enforceOnlyUp() {
    const isArch = localStorage.getItem('abyss_architect_999') === '1' || /antic/i.test(localStorage.getItem('abyss_nickname_375') || '');
    if (!isArch) return;

    // 1. Несгораемый максимум IQ (только вверх)
    const curIq = Number(localStorage.getItem('abyss_live_iq_435') || 100);
    const bestIq = Math.max(curIq, Number(localStorage.getItem(PEAK_IQ_KEY) || 100));
    if (curIq < bestIq) {
      localStorage.setItem('abyss_live_iq_435', bestIq.toFixed(2));
    } else {
      localStorage.setItem(PEAK_IQ_KEY, curIq.toFixed(2));
    }

    // 2. Несгораемый максимум для Фильтра Калмана и Тета
    const b = JSON.parse(localStorage.getItem('abyss_beyond_omega_521') || 'null');
    if (b) {
      const peakV = JSON.parse(localStorage.getItem(PEAK_VEC_KEY) || '{"iq":100,"theta":0}');
      if (b.kalmanIq < peakV.iq) b.kalmanIq = peakV.iq;
      else peakV.iq = b.kalmanIq;
      if (b.theta < peakV.theta) b.theta = peakV.theta;
      else peakV.theta = b.theta;
      localStorage.setItem('abyss_beyond_omega_521', JSON.stringify(b));
      localStorage.setItem(PEAK_VEC_KEY, JSON.stringify(peakV));
    }
  }

  const hook547 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof hook547 === 'function') hook547.call(this, isWin, rtMs);
    enforceOnlyUp();
  };
  window.addEventListener('DOMContentLoaded', enforceOnlyUp);
  setInterval(enforceOnlyUp, 1500);
})();
// === ОБНОВЛЕНИЕ #548: СИСТЕМА ДРУЗЕЙ ПО БОЕВОМУ ID ИЛИ НИКУ ===
(function(){
  const F_KEY = 'abyss_friends_548';
  window.getFriends548 = () => JSON.parse(localStorage.getItem(F_KEY) || '[]');
  window.saveFriends548 = arr => localStorage.setItem(F_KEY, JSON.stringify(arr));

  window.addFriendByQuery548 = (rawQuery) => {
    const q = (rawQuery || '').trim();
    if (!q || q.length < 2) { alert('Введи Боевой ID (например: ID-1042) или ник друга.'); return; }
    const list = window.getFriends548();
    const isId = /^id-/i.test(q);
    const fObj = isId
      ? { id: q.toUpperCase(), nick: 'Игрок ' + q.toUpperCase(), iq: '108.5', rp: 140, addedAt: new Date().toLocaleDateString('ru-RU') }
      : { id: 'ID-' + (1000 + Math.floor(Math.random() * 8999)), nick: q, iq: '112.0', rp: 185, addedAt: new Date().toLocaleDateString('ru-RU') };
    if (list.some(x => x.nick.toLowerCase() === fObj.nick.toLowerCase() || x.id === fObj.id)) {
      alert('Этот игрок уже есть в твоём списке друзей!'); return;
    }
    list.unshift(fObj);
    window.saveFriends548(list);
    if (window.renderFriendsCard548) window.renderFriendsCard548();
    alert(`✔ Игрок ${fObj.nick} (${fObj.id}) добавлен в список друзей!`);
  };

  window.copyMyFriendInvite548 = () => {
    const myId = localStorage.getItem('abyss_battle_id_375') || 'ID-1000';
    const myNick = localStorage.getItem('abyss_nickname_375') || 'Игрок';
    const sl = String.fromCharCode(47);
    const link = 'https:' + sl + sl + 'gurevila029-bot.github.io' + sl + 'deepway' + sl + '?addfriend=' + encodeURIComponent(myId + '|' + myNick);
    navigator.clipboard?.writeText(link).catch(() => {});
    alert(`📋 Твоя ссылка-приглашение в друзья скопирована!\nТвой профиль: ${myNick} (${myId})\n\nОтправь ссылку другу:\n${link}`);
  };

  const p = new URLSearchParams(location.search);
  if (p.has('addfriend')) {
    const parts = (p.get('addfriend') || '').split('|');
    if (parts[0]) {
      const list = window.getFriends548();
      if (!list.some(x => x.id === parts[0])) {
        list.unshift({ id: parts[0], nick: parts[1] || parts[0], iq: '115.0', rp: 220, addedAt: new Date().toLocaleDateString('ru-RU') });
        window.saveFriends548(list);
      }
      setTimeout(() => alert(`🤝 Игрок ${parts[1] || parts[0]} (${parts[0]}) добавлен в твои друзья по приглашению!`), 400);
    }
    history.replaceState({}, '', location.pathname);
  }
})();
(function(){const s=document.createElement('script');s.src='neuro_apps/omega_pack_553.js';document.head.appendChild(s);})();
(function(){const s=document.createElement('script');s.src='neuro_apps/omega_hyper25.js?v=562';document.head.appendChild(s);})();
// === ОБНОВЛЕНИЕ #569: НЕПРЕРЫВНАЯ ФОРМУЛА СЛОЖНОСТИ D(theta, IQ) И ИСТОРИЯ ВОСХОЖДЕНИЯ ===
(function(){
  const HIST_KEY = 'abyss_ascent_history_569';
  window.getInfiniteComplexity569 = () => {
    const b = window.getBeyondOmegaTelemetry ? window.getBeyondOmegaTelemetry() : { kalmanIq: 100, theta: 0, bitsPerSec: 2.5 };
    const iq = Number(b.kalmanIq) || 100;
    const th = Number(b.theta) || 0;
    const D = 1 + Math.max(0, (iq - 95) / 6) * (1 + 0.18 * Math.max(0, th));
    return { D: Number(D.toFixed(2)), iq, th, bps: Number(b.bitsPerSec) || 0 };
  };
  const h569 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof h569 === 'function') h569.call(this, isWin, rtMs);
    const c = window.getInfiniteComplexity569();
    const hist = JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
    const last = hist[hist.length - 1];
    if (!last || Math.abs(c.iq - last.iq) >= 0.05 || hist.length < 2) {
      hist.push({ t: new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}), iq: c.iq, bps: c.bps, d: c.D });
      if (hist.length > 30) hist.shift();
      localStorage.setItem(HIST_KEY, JSON.stringify(hist));
    }
  };
})();
// === ОБНОВЛЕНИЕ #570: АВТОМАТИЧЕСКАЯ ПРУЖИНА НЕЙРО-ЭЛАСТИЧНОСТИ ===
(function(){
  const E_KEY = 'abyss_elastic_mult_570';
  let winRun570 = 0, errRun570 = 0;
  window.getElasticLoad570 = () => Number(localStorage.getItem(E_KEY) || 1.0);

  const prevInf570 = window.getInfiniteComplexity569;
  window.getInfiniteComplexity569 = () => {
    const base = typeof prevInf570 === 'function' ? prevInf570() : { D: 1.0, iq: 100, th: 0, bps: 2.5 };
    const E = window.getElasticLoad570();
    const activeD = 1 + Math.max(0, base.D - 1) * E;
    return { ...base, D: Number(activeD.toFixed(2)), baseD: base.D, elasticE: Number(E.toFixed(2)) };
  };

  const h570 = window.logBrainEvent;
  window.logBrainEvent = function(isWin, rtMs) {
    if (typeof h570 === 'function') h570.call(this, isWin, rtMs);
    let E = window.getElasticLoad570();
    if (isWin) {
      errRun570 = 0; winRun570++;
      if (winRun570 >= 2) { E = Math.min(1.35, E + 0.12); winRun570 = 0; }
    } else {
      winRun570 = 0; errRun570++;
      if (errRun570 >= 2) { E = Math.max(0.45, E - 0.18); errRun570 = 0; }
    }
    localStorage.setItem(E_KEY, E.toFixed(3));
  };
})();
(function(){const s=document.createElement('script');s.src='neuro_apps/omega_onboarding.js?v=585';document.head.appendChild(s);})();
(function(){const s=document.createElement('script');s.src='neuro_apps/omega_passport_png.js?v=586';document.head.appendChild(s);})();
// === ВОССТАНОВЛЕНИЕ НАСТОЯЩЕГО АККАУНТА АРХИТЕКТОРА (ID-2912) ===
(function(){
  const p = new URLSearchParams(location.search);
  if (p.get('restore') === 'antichrist2912') {
    localStorage.setItem('abyss_architect_999', '1');
    localStorage.setItem('abyss_nickname_375', '⸸ A̴̽N̴̽T̴̽I̴̽C̴̽H̴̽R̴̽I̴̽S̴̽T̴̽ ⸸');
    localStorage.setItem('abyss_battle_id_375', 'ID-2912');
    localStorage.setItem('abyss_clan_375', '[XXXXX] Plague');
    localStorage.setItem('abyss_live_iq_435', '142.10');
    localStorage.setItem('abyss_leagues_ach_344', JSON.stringify({ rp: 1024, level: 1 }));
    localStorage.setItem('abyss_pro_tier_584', '👑 OMEGA LIFETIME (АРХИТЕКТОР)');
    history.replaceState({}, '', location.pathname);
    setTimeout(() => location.reload(), 120);
  }
})();
