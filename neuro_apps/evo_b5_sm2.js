window.EvoSM2 = {
  logWeakness(topic) {
    const db = JSON.parse(localStorage.getItem('abyss_sm2_memory') || '{}');
    db[topic] = { due: Date.now() + 3600 * 1000 * 4, reps: (db[topic]?.reps || 0) + 1 };
    localStorage.setItem('abyss_sm2_memory', JSON.stringify(db));
  },
  getDueTopic() {
    const db = JSON.parse(localStorage.getItem('abyss_sm2_memory') || '{}');
    const now = Date.now();
    for (const k in db) if (db[k].due <= now) return k;
    return Object.keys(db)[0] || 'Деление и Проценты';
  }
};
