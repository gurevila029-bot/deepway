(function(){
  const TEL_KEY = 'abyss_neuro_telemetry_v117';
  const modId = location.pathname.split('/').pop().replace('.html', '') || 'index';
  let state = JSON.parse(localStorage.getItem(TEL_KEY) || '{"mods":{},"rtHist":[],"actions":0,"wins":0,"losses":0,"hist":[]}');
  if (!state.hist) state.hist = [];
  const save = () => localStorage.setItem(TEL_KEY, JSON.stringify(state));

  if (!state.mods[modId]) state.mods[modId] = { lastTs: Date.now(), strength: 24, score: 50, rtMs: 1500 };
  state.mods[modId].lastTs = Date.now();
  save();

  let lastStamp = performance.now();
  function recordAction(isWin) {
    const now = performance.now();
    const rt = Math.round(now - lastStamp);
    lastStamp = now;
    if (rt > 180 && rt < 15000) {
      state.rtHist.push(rt);
      if (state.rtHist.length > 50) state.rtHist.shift();
      state.mods[modId].rtMs = Math.round(state.rtHist.reduce((a,b)=>a+b,0) / state.rtHist.length);
    }
    state.actions++;
    const m = state.mods[modId];
    m.lastTs = Date.now();
    if (isWin === true) {
      state.wins = (state.wins || 0) + 1;
      m.strength = Math.min(720, m.strength * 1.35);
      m.score = Math.min(100, m.score + 3);
    } else if (isWin === false) {
      state.losses = (state.losses || 0) + 1;
      m.strength = Math.max(12, m.strength * 0.85);
      m.score = Math.max(10, m.score - 2);
    }
    const met = calcMetrics();
    if (state.actions % 4 === 0) {
      state.hist.push({ ts: new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}), iq: met.iq, ebb: met.ebb });
      if (state.hist.length > 30) state.hist.shift();
    }
    save();
    updateBar();
  }

  function calcEbbinghaus() {
    const entries = Object.values(state.mods);
    if (!entries.length) return 100;
    const now = Date.now();
    let sumR = 0;
    entries.forEach(m => {
      const hrs = Math.max(0, (now - m.lastTs) / 3600000);
      sumR += Math.exp(-(hrs / (m.strength || 24)));
    });
    return Math.round((sumR / entries.length) * 100);
  }

  function calcMetrics() {
    const ebb = calcEbbinghaus();
    const avgRt = state.rtHist.length ? Math.round(state.rtHist.reduce((a,b)=>a+b,0) / state.rtHist.length) : 1400;
    const hickBits = Number((2.0 / Math.max(0.25, avgRt / 1000)).toFixed(1));
    const speedIdx = Math.min(100, Math.max(10, Math.round(100 - (avgRt - 320) / 18)));
    const entries = Object.values(state.mods);
    const memIdx = entries.length ? Math.round(entries.reduce((a,b)=>a+b.score,0) / entries.length) : 50;
    const totalTrials = (state.wins || 0) + (state.losses || 0);
    const accRate = totalTrials > 0 ? Math.round(((state.wins || 0) / totalTrials) * 100) : 85;
    const yerkesTone = accRate >= 75 && avgRt < 1800 ? 'ПИК КОНЦЕНТРАЦИИ' : accRate < 55 ? 'ПЕРЕГРЕВ (СПЕШКА)' : 'РОВНЫЙ ТОНУС';
    const hqar = window.calcHarmonicIQ63 ? window.calcHarmonicIQ63().iq : 120;
    const iq = Math.min(999, Math.round(Math.max(hqar, 90 + (ebb * 0.25) + (speedIdx * 0.35) + (memIdx * 0.45) + Math.min(60, state.actions * 0.08))));
    return { ebb, avgRt, hickBits, speedIdx, memIdx, accRate, yerkesTone, iq };
  }

  function updateBar() {
    let b = document.getElementById('neuro-tel-bar-117');
    if (!b) {
      b = document.createElement('div');
      b.id = 'neuro-tel-bar-117';
      b.style.cssText = 'background:#090d14;border-bottom:1px solid #1e293b;padding:6px 14px;display:flex;justify-content:space-between;align-items:center;font-family:Segoe UI,Consolas,sans-serif;font-size:11.5px;color:#94a3b8;cursor:pointer;flex-wrap:wrap;gap:8px;z-index:99991';
      b.onclick = showTelemetryModal;
      const topBar = document.getElementById('na-top-bar-81') || document.getElementById('neat-hub-62');
      if (topBar) topBar.insertAdjacentElement('afterend', b);
      else document.body.insertBefore(b, document.body.firstChild);
    }
    const m = calcMetrics();
    const ebbCol = m.ebb >= 75 ? '#34d399' : m.ebb >= 45 ? '#fbbf24' : '#ef4444';
    b.innerHTML = `<div style="display:flex;gap:12px;flex-wrap:wrap">
      <span>📉 Эббингауз: <b style="color:${ebbCol}">${m.ebb}%</b></span>
      <span>⚡ Хик Скорость: <b style="color:#38bdf8">${m.avgRt} мс (${m.hickBits} бит/с)</b></span>
      <span>🧠 Память/Навык: <b style="color:#c084fc">${m.memIdx}/100</b></span>
      <span>⚖️ Йеркс-Додсон: <b style="color:#fbbf24">${m.yerkesTone}</b></span>
      <span>👑 Ум: <b style="color:#818cf8">${m.iq} IQ</b></span>
    </div><div style="color:#38bdf8;font-weight:800">📊 ДОСЬЕ МОЗГА ▸</div>`;
  }

  function showTelemetryModal() {
    let mod = document.getElementById('tel-modal-117');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'tel-modal-117';
      mod.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,10,0.96);z-index:999999;display:flex;align-items:center;justify-content:center;font-family:Segoe UI,Consolas;color:#f3f4f6';
      document.body.appendChild(mod);
    }
    const m = calcMetrics(), now = Date.now();
    let weakestMod = 'nback_trainer', minReh = 101;
    const rows = Object.entries(state.mods).map(([k, v]) => {
      const r = Math.round(Math.exp(-(Math.max(0, now - v.lastTs) / 3600000) / (v.strength || 24)) * 100);
      if (r < minReh) { minReh = r; weakestMod = k; }
      return `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #1e293b;font-size:12.5px"><b>${k}</b><span style="color:#64748b">Память Эббингауза: ${r}% | Реакция: ${v.rtMs} мс</span></div>`;
    }).join('');

    const hst = state.hist.length >= 2 ? state.hist : [{iq:m.iq-5},{iq:m.iq}];
    const pts = hst.map((p,i) => `${(i/(hst.length-1))*520},${65 - (Math.min(999,Math.max(90,p.iq))-90)/15}`).join(' ');

    mod.innerHTML = `<div style="width:660px;max-width:94vw;background:#0d111c;border:1px solid #38bdf8;padding:22px;border-radius:6px;max-height:90vh;overflow-y:auto">
      <div style="display:flex;justify-content:space-between;border-bottom:1px solid #1e293b;padding-bottom:10px">
        <b style="color:#38bdf8;font-size:16px">📊 ДОСЬЕ МОЗГА (5 НАУЧНЫХ МОДЕЛЕЙ)</b>
        <button onclick="document.getElementById('tel-modal-117').style.display='none'" style="background:#7f1d1d;color:#fff;border:none;padding:4px 10px;cursor:pointer;border-radius:3px">✕</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0;text-align:center">
        <div style="background:#132032;padding:10px;border-radius:4px"><div style="font-size:10px;color:#94a3b8">КРИВАЯ ЭББИНГАУЗА</div><div style="font-size:20px;font-weight:900;color:#34d399">${m.ebb}%</div></div>
        <div style="background:#132032;padding:10px;border-radius:4px"><div style="font-size:10px;color:#94a3b8">ЗАКОН ХИКА (ПОТОК)</div><div style="font-size:20px;font-weight:900;color:#38bdf8">${m.hickBits} бит/с</div><div style="font-size:10px;color:#64748b">${m.avgRt} мс</div></div>
        <div style="background:#132032;padding:10px;border-radius:4px"><div style="font-size:10px;color:#94a3b8">ИНДЕКС УМА (g)</div><div style="font-size:20px;font-weight:900;color:#818cf8">${m.iq} IQ</div><div style="font-size:10px;color:#fbbf24">${m.yerkesTone}</div></div>
      </div>
      <div style="margin-bottom:12px;background:#090c14;border:1px solid #1e293b;padding:10px;border-radius:4px">
        <div style="font-size:11px;color:#94a3b8">ГРАФИК ДИНАМИКИ ИНТЕЛЛЕКТА (IQ):</div>
        <svg viewBox="0 0 520 70" style="width:100%;height:56px;margin-top:6px"><polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${pts}"/></svg>
      </div>
      <div style="margin-bottom:12px;padding:10px;background:#171528;border-left:4px solid #8b5cf6;font-size:12.5px">🎯 <b>РЕКОМЕНДАЦИЯ УМА:</b> Освежи модуль <b>${weakestMod}</b> (осталось ${minReh || 100}% памяти) для выравнивания кривой Эббингауза.</div>
      <div style="max-height:180px;overflow-y:auto;border:1px solid #1e293b;padding:10px">${rows || 'Нет записей.'}</div>
    </div>`;
    mod.style.display = 'flex';
  }

  document.addEventListener('click', e => {
    if (e.target.closest('button') && !e.target.closest('#neuro-tel-bar-117') && !e.target.closest('#na-top-bar-81')) recordAction(null);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || ['a','s','d','f','g'].includes(e.key.toLowerCase())) recordAction(null);
  });

  const obs = new MutationObserver(() => {
    const fb = document.getElementById('fb') || document.getElementById('feedback') || document.getElementById('res') || document.getElementById('chat');
    if (fb && fb.innerText) {
      const last = fb.lastElementChild ? fb.lastElementChild.innerText : fb.innerText;
      if (last.includes('✔') || last.includes('ЗАЧТЕНО') || last.includes('ПОБЕДА')) recordAction(true);
      else if (last.includes('✘') || last.includes('ПРОВАЛЕН')) recordAction(false);
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { updateBar(); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); });
  else { updateBar(); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); }
})();
