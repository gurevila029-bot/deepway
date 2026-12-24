window.EvoFocus = {
  getTimeScale() {
    const b = JSON.parse(localStorage.getItem('abyss_unified_brain_v125') || '{}');
    const iq = Number(b.realIq || 100);
    return Number(Math.max(0.65, Math.min(1.25, 105 / Math.max(85, iq))).toFixed(2));
  }
};
