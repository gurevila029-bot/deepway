(function(){
  const HIST_KEY = 'abyss_iq_history_v73';

  // Фиксируем точку прогресса в историю для графика динамики
  function recordProgressPoint() {
    if (!window.calcHarmonicIQ63) return;
    const h = window.calcHarmonicIQ63();
    const hist = JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
    const last = hist[hist.length - 1];
    if (!last || last.iq !== h.iq || last.elo !== h.avgElo) {
      hist.push({ ts: new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}), iq: h.iq, elo: h.avgElo });
      if (hist.length > 30) hist.shift();
      localStorage.setItem(HIST_KEY, JSON.stringify(hist));
    }
  }

  // 1. Конструктор своих реальных ситуаций (репетиция перед реальной встречей)
  window.openCustomScenario73 = function() {
    let m = document.getElementById('modal-custom-73');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-custom-73';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(4,5,8,0.97);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas';
      document.body.appendChild(m);
    }
    m.innerHTML = `<div style="max-width:760px;margin:0 auto;border:1px solid #6366f1;background:#0b0c14;padding:20px;border-radius:6px">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:10px">
        <b style="color:#818cf8;font-size:17px">🛠️ КОНСТРУКТОР СВОЕЙ СИТУАЦИИ (РЕПЕТИЦИЯ ПЕРЕД РЕАЛЬНОСТЬЮ)</b>
        <button class="btn" onclick="document.getElementById('modal-custom-73').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:14px">
        <label style="font-size:12px;color:#94a3b8">Кто собеседник и какой у него характер?</label>
        <input id="cs-who" placeholder="Например: Жёсткий заказчик, который всегда сбивает цену в последний момент" style="background:#11131f;border:1px solid #334155;color:#fff;padding:10px;font-size:13.5px">
        <label style="font-size:12px;color:#94a3b8">Стартовая ситуация / первая фраза оппонента:</label>
        <textarea id="cs-sit" rows="3" placeholder="Например: «Слушай, бюджет урезали, давай сделаешь тот же объём на 35% дешевле, иначе отдадим другим»" style="background:#11131f;border:1px solid #334155;color:#fff;padding:10px;font-size:13.5px"></textarea>
        <label style="font-size:12px;color:#94a3b8">Твоя точная цель в этом разговоре:</label>
        <input id="cs-goal" placeholder="Например: Сохранить полную цену, добавив бонусный этап вместо скидки" style="background:#11131f;border:1px solid #334155;color:#fff;padding:10px;font-size:13.5px">
        <button class="btn" style="background:#4338ca;border-color:#818cf8;padding:11px;font-size:13px;margin-top:6px" id="cs-launch">⚡ ЗАПУСТИТЬ 3-РАУНДОВУЮ РЕПЕТИЦИЮ</button>
      </div>
    </div>`;
    m.style.display = 'block';

    document.getElementById('cs-launch').onclick = () => {
      const who = document.getElementById('cs-who').value.trim() || 'Сложный оппонент';
      const sit = document.getElementById('cs-sit').value.trim() || '«У нас изменились условия, придётся подвинуться по срокам и цене.»';
      const goal = document.getElementById('cs-goal').value.trim() || 'Удержать свои границы и перехватить инициативу.';
      m.style.display = 'none';
      const customMode = ['arc', `🛠️ РЕПЕТИЦИЯ: ${who.slice(0,28)}`, who, sit, goal, 'ФОРМУЛА: [Холодный факт] + [Ярлык на позицию оппонента] + [Встречное условие]'];
      if (window.openM) window.openM(customMode);
    };
  };

  // 2. Тактическое дыхание 4-4-4-4 (мгновенный сброс когнитивного стресса)
  window.openBoxBreathing73 = function() {
    let m = document.getElementById('modal-breath-73');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-breath-73';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(3,6,10,0.97);z-index:99999;display:flex;align-items:center;justify-content:center;color:#f3f4f6;font-family:Segoe UI,Consolas';
      document.body.appendChild(m);
    }
    m.innerHTML = `<div style="width:420px;border:1px solid #0ea5e9;background:#081018;padding:24px;text-align:center;border-radius:8px;box-shadow:0 0 40px rgba(14,165,233,0.25)">
      <div style="font-size:12px;color:#38bdf8;letter-spacing:2px;font-weight:800">ТАКТИЧЕСКИЙ ПРОТОКОЛ СБРОСА ПУЛЬСА</div>
      <div id="br-phase" style="font-size:26px;font-weight:900;color:#fff;margin:22px 0 8px">ВДОХ (4 СЕК)</div>
      <div id="br-sec" style="font-size:44px;font-weight:900;color:#38bdf8;font-family:Consolas">4</div>
      <div style="height:8px;background:#0f172a;margin:18px 0;border-radius:4px;overflow:hidden"><div id="br-bar" style="height:100%;width:100%;background:#0ea5e9;transition:width 0.9s linear"></div></div>
      <div style="font-size:11.5px;color:#94a3b8;margin-bottom:16px">Выравнивает ритм сердца и возвращает холодный расчёт перед сложным раундом.</div>
      <button class="btn" style="background:#0369a1;border-color:#38bdf8" id="br-close">✕ ВЕРНУТЬСЯ В БОЙ</button>
    </div>`;
    m.style.display = 'flex';

    const phases = ['ВДОХ (4 СЕК)', 'ЗАДЕРЖКА (4 СЕК)', 'ВЫДОХ (4 СЕК)', 'ПАУЗА (4 СЕК)'];
    let pIdx = 0, sec = 4;
    const iv = setInterval(() => {
      sec--;
      if (sec <= 0) { pIdx = (pIdx + 1) % 4; sec = 4; }
      const pEl = document.getElementById('br-phase'), sEl = document.getElementById('br-sec'), bEl = document.getElementById('br-bar');
      if (pEl) pEl.innerText = phases[pIdx];
      if (sEl) sEl.innerText = String(sec);
      if (bEl) bEl.style.width = (sec * 25) + '%';
    }, 1000);

    document.getElementById('br-close').onclick = () => { clearInterval(iv); m.style.display = 'none'; };
  };

  // 3. Добавляем пункты в выпадающие меню и график роста в окно Рейтинга
  setInterval(() => {
    recordProgressPoint();
    const menus = document.querySelectorAll('#neat-hub-62 .dd62-m');
    if (menus[0] && !menus[0].dataset.v73) {
      menus[0].dataset.v73 = '1';
      menus[0].innerHTML += `<div class="dd62-i" onclick="window.openCustomScenario73()"><span>🛠️ Конструктор своей ситуации</span><span style="color:#818cf8;font-size:10px">NEW</span></div>`;
    }
    if (menus[1] && !menus[1].dataset.v73) {
      menus[1].dataset.v73 = '1';
      menus[1].innerHTML += `<div class="dd62-i" onclick="window.openBoxBreathing73()"><span>🫁 Тактическое дыхание 4-4-4-4</span><span style="color:#38bdf8;font-size:10px">ZEN</span></div>`;
    }

    const rankModal = document.getElementById('modal-psycho-66');
    if (rankModal && rankModal.style.display === 'block' && !document.getElementById('iq-chart-73')) {
      const hist = JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
      if (hist.length >= 2) {
        const minIq = Math.min(...hist.map(x => x.iq)) - 5;
        const maxIq = Math.max(...hist.map(x => x.iq)) + 5;
        const pts = hist.map((pt, i) => {
          const x = (i / (hist.length - 1)) * 900;
          const y = 55 - ((pt.iq - minIq) / Math.max(1, maxIq - minIq)) * 45;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(' ');
        const box = document.createElement('div');
        box.id = 'iq-chart-73';
        box.style.cssText = 'margin-top:12px;background:#0f111a;border:1px solid #1e293b;padding:10px 14px;border-radius:4px';
        box.innerHTML = `<div style="font-size:11px;color:#818cf8;font-weight:700;margin-bottom:6px">📈 КРИВАЯ РОСТА ИНДЕКСА IQ ПО СЕССИЯМ (${hist.length} замеров)</div><svg viewBox="0 0 900 60" style="width:100%;height:50px;background:#08090d"><polyline fill="none" stroke="#6366f1" stroke-width="2.5" points="${pts}"/></svg>`;
        const inner = rankModal.firstElementChild;
        if (inner) inner.appendChild(box);
      }
    }
  }, 900);
})();
