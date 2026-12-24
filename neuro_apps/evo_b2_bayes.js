window.EvoBayes = {
  predictRisk() {
    const h = new Date().getHours();
    const circadianPenalty = (h >= 23 || h <= 5) ? 0.22 : (h >= 14 && h <= 16) ? 0.08 : 0.0;
    const tr = JSON.parse(localStorage.getItem('abyss_daily_tracker_304') || '{"math":0,"paradox":0,"meta":0}');
    const load = (tr.math || 0) + (tr.paradox || 0) * 2 + (tr.meta || 0) * 3;
    const fatigue = Math.min(0.45, load * 0.015 + circadianPenalty);
    const pWin = Math.max(0.35, 0.92 - fatigue);
    return { pWinPct: (pWin * 100).toFixed(1), fatiguePct: (fatigue * 100).toFixed(0), mode: fatigue > 0.28 ? 'ЩИТ ОТ ПЕРЕГРУЗА' : 'ПИК КОНЦЕНТРАЦИИ' };
  }
};
