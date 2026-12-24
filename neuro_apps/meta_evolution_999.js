window.AbyssEvo = {
  getFullReport() {
    const b = JSON.parse(localStorage.getItem('abyss_unified_brain_v125') || '{}');
    const dna = window.EvoDNA ? window.EvoDNA.mutate(b) : { gen: 1, pair: 'Gwm × Gc', mult: 1.3 };
    const bay = window.EvoBayes ? window.EvoBayes.predictRisk() : { pWinPct: '88.0', mode: 'НОРМА' };
    const due = window.EvoSM2 ? window.EvoSM2.getDueTopic() : 'Парадоксы';
    const spd = window.EvoFocus ? window.EvoFocus.getTimeScale() : 1.0;
    return { dna, bay, due, spd };
  },
  forgeTomorrowPack(vec, cb) {
    if (window.EvoQwen) window.EvoQwen.generateBatch(vec, cb);
  }
};
