window.EvoDNA = {
  mutate(stats) {
    const axes = [
      { id: 'Gf', v: Number(stats.chcGf || 30) },
      { id: 'Gs', v: Number(stats.chcGs || 30) },
      { id: 'Gwm', v: Number(stats.chcGwm || 20) },
      { id: 'Gc', v: Number(stats.chcGc || 20) }
    ].sort((a, b) => a.v - b.v);
    const weak1 = axes[0], weak2 = axes[1];
    const gen = Number(localStorage.getItem('abyss_evo_gen') || 1);
    const mult = Number((1.25 + Math.min(0.75, gen * 0.05)).toFixed(2));
    return { gen, pair: `${weak1.id} × ${weak2.id}`, mult, targetGap: (weak2.v - weak1.v).toFixed(1) };
  },
  evolveUp() {
    const g = Number(localStorage.getItem('abyss_evo_gen') || 1) + 1;
    localStorage.setItem('abyss_evo_gen', String(g));
    return g;
  }
};
