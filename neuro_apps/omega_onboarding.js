(function(){
  const ONB_KEY = 'abyss_onboarded_585';
  const QUIZ3 = [
    { q: '1/3 • Быстрый счёт: 17 + 28 = ?', ok: '45', opts: ['45', '43', '55', '35'] },
    { q: '2/3 • Логика ряда: 4 → 9 → 14 → ?', ok: '19', opts: ['19', '18', '21', '24'] },
    { q: '3/3 • Двоичный код 101 в обычное число:', ok: '5', opts: ['5', '3', '6', '7'] }
  ];

  function showFirstVisitModal() {
    if (localStorage.getItem(ONB_KEY) === '1') return;
    if (localStorage.getItem('abyss_architect_999') === '1') { localStorage.setItem(ONB_KEY, '1'); return; }
    if (!/home_999|index|^\/deepway\/?$/i.test(location.pathname)) return;

    let step = 0, hits = 0, t0 = performance.now();
    const ov = document.createElement('div');
    ov.id = 'onb-modal-585';
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(3,5,12,0.92);backdrop-filter:blur(8px);z-index:9999999;display:flex;align-items:center;justify-content:center;padding:16px;';
    document.body.appendChild(ov);

    function drawStep() {
      if (step >= QUIZ3.length) {
        localStorage.setItem(ONB_KEY, '1');
        localStorage.setItem('abyss_pro_tier_584', 'PRO (Подарок 7 дней за старт)');
        const lg = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}');
        lg.rp = (Number(lg.rp) || 0) + 15;
        localStorage.setItem('abyss_leagues_ach_344', JSON.stringify(lg));
        const iq = localStorage.getItem('abyss_live_iq_435') || '102.50';
        ov.innerHTML = '<div style="background:#0b0f1d;border:2px solid #34d399;border-radius:24px;padding:24px;max-width:460px;width:100%;text-align:center;color:#f8fafc">' +
          '<div style="font-size:42px">🧠🎉</div><h3 style="margin:8px 0;color:#34d399">КАЛИБРОВКА ЗАВЕРШЕНА!</h3>' +
          '<p style="font-size:14px;color:#cbd5e1;line-height:1.5">Твой стартовый индекс: <b style="color:#fde047">' + iq + ' IQ</b><br>Начислено: <b>+15 RP</b> и открыт <b>подарочный доступ PRO на 7 дней</b>!</p>' +
          '<button type="button" onclick="document.getElementById(\'onb-modal-585\').remove()" style="background:linear-gradient(90deg,#34d399,#38bdf8);border:none;color:#04060e;padding:12px 26px;border-radius:12px;font-weight:900;font-size:14.5px;cursor:pointer">Начать тренировки ▶</button></div>';
        return;
      }
      const cur = QUIZ3[step];
      ov.innerHTML = '<div style="background:#0b0f1d;border:1.5px solid #38bdf8;border-radius:24px;padding:24px;max-width:460px;width:100%;text-align:center;color:#f8fafc">' +
        '<div style="font-size:11px;font-weight:900;color:#38bdf8;letter-spacing:1px">⚡ БЫСТРАЯ КАЛИБРОВКА МОЗГА (45 СЕКУНД)</div>' +
        '<h3 style="margin:12px 0 16px;font-size:19px">' + cur.q + '</h3>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">' +
        cur.opts.map(o => '<button type="button" onclick="ansOnb585(\'' + o + '\')" style="background:#131a31;border:1.5px solid #243052;color:#fff;padding:13px;border-radius:11px;font-weight:900;font-size:15px;cursor:pointer">' + o + '</button>').join('') +
        '</div><button type="button" onclick="localStorage.setItem(\'' + ONB_KEY + '\',\'1\');document.getElementById(\'onb-modal-585\').remove()" style="margin-top:14px;background:transparent;border:none;color:#64748b;font-size:12px;cursor:pointer">Пропустить калибровку</button></div>';
      t0 = performance.now();
    }

    window.ansOnb585 = val => {
      const ok = val === QUIZ3[step].ok;
      if (ok) hits++;
      try { if (window.logBrainEvent) window.logBrainEvent(ok, Math.max(400, Math.round(performance.now() - t0))); } catch (e) {}
      step++; drawStep();
    };
    drawStep();
  }

  function injectTrustFooter() {
    if (!/home_999|index|^\/deepway\/?$/i.test(location.pathname)) return;
    if (document.getElementById('trust-footer-585')) return;
    const ft = document.createElement('div');
    ft.id = 'trust-footer-585';
    ft.style.cssText = 'max-width:960px;margin:24px auto 10px;padding:14px 20px;border-top:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;font-size:12px;color:#64748b;';
    ft.innerHTML = '<span>DEEPWAY 999 IQ • Нейро-тренажёр интеллекта и памяти</span>' +
      '<div style="display:flex;gap:12px">' +
        '<a href="javascript:void(0)" onclick="alert(\'📊 Как считается IQ:\\nВ основе лежит адаптивная модель IRT 3PL и Фильтр Калмана: система учитывает не просто число верных ответов, а сложность каждой задачи, скорость отклика в мс и отсекает случайное угадывание.\')" style="color:#38bdf8;text-decoration:none;font-weight:700">ℹ️ Как считается IQ</a>' +
        '<a href="javascript:void(0)" onclick="alert(\'💬 Поддержка и идеи:\\nПо всем вопросам, багам и предложениям пиши автору проекта (gurevila029@gmail.com) или используй кнопку вызова в Профиле.\')" style="color:#94a3b8;text-decoration:none;font-weight:700">💬 Поддержка</a>' +
      '</div>';
    document.body.appendChild(ft);
  }

  function init585() { showFirstVisitModal(); injectTrustFooter(); }
  if (document.body) init585(); else window.addEventListener('DOMContentLoaded', init585);
})();