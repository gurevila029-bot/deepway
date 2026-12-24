(function(){
  const ST_KEY = 'abyss_omega20_stats_553';
  const getSt = () => JSON.parse(localStorage.getItem(ST_KEY) || '{"focusSec":0,"fastHits":0,"totalHits":0,"oled":true,"waveMode":0,"baseRt":2600,"curRt":2600}');
  const saveSt = s => localStorage.setItem(ST_KEY, JSON.stringify(s));
  const WAVES = [
    { name: 'ВЫКЛ', diff: 0, desc: 'Тишина' },
    { name: 'Гамма 40 Гц', diff: 40, desc: 'Сверхконцентрация' },
    { name: 'Бета 18 Гц', diff: 18, desc: 'Быстрый расчёт' },
    { name: 'Альфа 10 Гц', diff: 10, desc: 'Усвоение и поток' }
  ];
  let gCtx = null, gOscL = null, gOscR = null;
  function stopWaveAudio() {
    try { if (gOscL) gOscL.stop(); if (gOscR) gOscR.stop(); if (gCtx) gCtx.close(); } catch (e) {}
    gCtx = null; gOscL = null; gOscR = null;
  }
  function startWaveAudio(diffHz) {
    stopWaveAudio();
    if (!diffHz) return;
    try {
      gCtx = new (window.AudioContext || window.webkitAudioContext)();
      const merger = gCtx.createChannelMerger(2);
      const gain = gCtx.createGain(); gain.gain.value = 0.024;
      gOscL = gCtx.createOscillator(); gOscR = gCtx.createOscillator();
      gOscL.frequency.value = 210; gOscR.frequency.value = 210 + diffHz;
      gOscL.connect(merger, 0, 0); gOscR.connect(merger, 0, 1);
      merger.connect(gain); gain.connect(gCtx.destination);
      gOscL.start(); gOscR.start();
    } catch (e) {}
  }
  window.cycleWaveMode554 = () => {
    const st = getSt();
    st.waveMode = ((Number(st.waveMode) || 0) + 1) % WAVES.length;
    saveSt(st); const dHz=WAVES[st.waveMode].diff;startWaveAudio(dHz===-1?getAutoFreqByPage():dHz);
    if (window.renderArchConsole553) window.renderArchConsole553();
  };
  function applyOled553() { document.body.style.backgroundColor = getSt().oled ? '#020308' : ''; }
  window.toggleOled553 = () => { const st = getSt(); st.oled = !st.oled; saveSt(st); applyOled553(); if (window.renderArchConsole553) window.renderArchConsole553(); };
  setInterval(() => { if (!document.hidden) { const st = getSt(); st.focusSec = (Number(st.focusSec) || 0) + 5; saveSt(st); } }, 5000);
  window.exportFullBackup553 = () => {
    const dump = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('abyss_')) dump[k] = localStorage.getItem(k); }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' }));
    a.download = 'DEEPWAY_BACKUP_' + new Date().toISOString().slice(0,10) + '.json'; a.click();
  };
  window.importFullBackup553 = () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json';
    inp.onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = ev => { try { const data = JSON.parse(ev.target.result); Object.keys(data).forEach(k => { if (k.startsWith('abyss_')) localStorage.setItem(k, data[k]); }); alert('✔ Резервная копия восстановлена!'); location.reload(); } catch (err) { alert('Ошибка файла.'); } };
      r.readAsText(f);
    }; inp.click();
  };
  const RANKS = ['Тир I • Искатель','Тир II • Аналитик','Тир III • Тактик','Тир IV • Мастер Синтеза','Тир V • Стратег','Тир VI • Навигатор','Тир VII • Ментор','Тир VIII • Архитектор','Тир IX • Сверхразум','Тир X • СИНГУЛЯРНОСТЬ 9999 IQ'];
  window.openArchConsole553 = () => {
    let mod = document.getElementById('arch-console-553');
    if (!mod) { mod = document.createElement('div'); mod.id = 'arch-console-553'; mod.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,14,0.93);backdrop-filter:blur(10px);z-index:9999999;display:flex;align-items:center;justify-content:center;padding:16px;'; document.body.appendChild(mod); }
    mod.style.display = 'flex';
    window.renderArchConsole553 = () => {
      const st = getSt(), b = window.getBeyondOmegaTelemetry ? window.getBeyondOmegaTelemetry() : { kalmanIq: '100.0', bitsPerSec: '2.5', vecPcts: [{val:50},{val:50},{val:50},{val:50}] };
      const tierIdx = Math.max(0, Math.min(9, Math.floor(((Number(b.kalmanIq) || 100) - 95) / 4)));
      const mins = Math.max(1, Math.round((st.focusSec || 0) / 60)), wObj = WAVES[st.waveMode || 0] || WAVES[0], v = b.vecPcts || [{val:50},{val:50},{val:50},{val:50}];
      mod.innerHTML = '<div style="background:#0b0f1d;border:1.5px solid #c084fc;border-top:3px solid #fbbf24;border-radius:24px;padding:22px;max-width:540px;width:100%;color:#f8fafc">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div><div style="font-size:10.5px;font-weight:900;color:#c084fc">🌌 ПУЛЬТ ОМЕГА-СИНГУЛЯРНОСТИ 9999 IQ</div><b style="color:#fde047;font-size:15px">' + RANKS[tierIdx] + '</b></div><button type="button" onclick="document.getElementById(\'arch-console-553\').style.display=\'none\'" style="background:#1e293b;border:none;color:#fff;padding:6px 11px;border-radius:9px;cursor:pointer">✕</button></div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;text-align:center"><div style="background:#131a31;padding:10px;border-radius:12px"><div style="font-size:11px;color:#94a3b8">Чистый поток</div><b style="color:#38bdf8;font-size:15px">' + mins + ' мин</b></div><div style="background:#131a31;padding:10px;border-radius:12px"><div style="font-size:11px;color:#94a3b8">Истинный IQ</div><b style="color:#34d399;font-size:15px">' + b.kalmanIq + '</b></div><div style="background:#131a31;padding:10px;border-radius:12px"><div style="font-size:11px;color:#94a3b8">Скорость</div><b style="color:#c084fc;font-size:15px">' + b.bitsPerSec + ' бит/с</b></div></div>' +
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;font-size:12px;margin-bottom:12px"><div style="background:#131a31;padding:7px;border-radius:8px">Gf<br><b style="color:#38bdf8">' + v[0].val + '%</b></div><div style="background:#131a31;padding:7px;border-radius:8px">Gs<br><b style="color:#34d399">' + v[1].val + '%</b></div><div style="background:#131a31;padding:7px;border-radius:8px">Gwm<br><b style="color:#c084fc">' + v[2].val + '%</b></div><div style="background:#131a31;padding:7px;border-radius:8px">Gc<br><b style="color:#fbbf24">' + v[3].val + '%</b></div></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" onclick="cycleWaveMode554()" style="background:#131c36;border:1px solid #34d399;color:#34d399;padding:10px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer">🎧 ' + wObj.name + '</button><button type="button" onclick="toggleOled553()" style="background:#131c36;border:1px solid #38bdf8;color:#38bdf8;padding:10px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer">🌑 OLED: ' + (st.oled?'ВКЛ':'ВЫКЛ') + '</button><button type="button" onclick="exportFullBackup553()" style="background:#131c36;border:1px solid #38bdf8;color:#7dd3fc;padding:10px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer">💾 Скачать слепок</button><button type="button" onclick="importFullBackup553()" style="background:#131c36;border:1px solid #fbbf24;color:#fde047;padding:10px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer">📥 Загрузить слепок</button></div></div>';
    }; window.renderArchConsole553();
  };
  window.addEventListener('keydown', e => { if (e.altKey && (e.key.toLowerCase()==='a'||e.key.toLowerCase()==='ф')) { e.preventDefault(); window.openArchConsole553(); } });
  function init553(){ applyOled553(); const btn = document.createElement('button'); btn.type = 'button'; btn.innerText = '🌌 Сингулярность 999'; btn.style.cssText = 'position:fixed;bottom:76px;left:138px;background:linear-gradient(90deg,#1e1b4b,#311042);border:1.5px solid #c084fc;color:#f3e8ff;padding:7px 12px;border-radius:11px;font-size:11.5px;font-weight:900;cursor:pointer;z-index:999990;'; btn.onclick = window.openArchConsole553; const box=document.createElement("div");box.id="sing-box-559";box.appendChild(btn);document.body.appendChild(box); };if(document.body)init553();else window.addEventListener('DOMContentLoaded',init553);})();