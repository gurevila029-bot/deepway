window.EvoQwen = {
  async generateBatch(vec, cb) {
    try {
      const prompt = `Ты тренер сверхвысокого интеллекта 999 IQ. Сгенерируй 3 короткие, глубокие нестандартные задачи на русском языке строго для когнитивного вектора "${vec}" (без банальностей). Раздели задачи строго символом ###.`;
      const res = await fetch('http://127.0.0', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'qwen2.5:3b', prompt: prompt, stream: false })
      });
      const data = await res.json();
      if (data && data.response) {
        const list = data.response.split('###').map(x => x.trim()).filter(x => x.length > 18);
        const req = indexedDB.open('Abyss999EvolutionDB', 1);
        req.onupgradeneeded = e => { if (!e.target.result.objectStoreNames.contains('ai_packs')) e.target.result.createObjectStore('ai_packs', { keyPath: 'id', autoIncrement: true }); };
        req.onsuccess = e => {
          const tx = e.target.result.transaction('ai_packs', 'readwrite');
          list.forEach(t => tx.objectStore('ai_packs').add({ vector: vec, text: t, ts: Date.now() }));
          if (cb) cb(`🟢 Qwen2.5-3B: синтезировано и сохранено +${list.length} целевых задач для вектора ${vec}!`);
        };
      }
    } catch (err) {
      const g = window.EvoGraph ? window.EvoGraph.synthesize() : { chain: 'Граф активен', action: 'Аудит' };
      if (cb) cb(`⚡ Авто-синтез графа (Ollama офлайн): ${g.chain} → Рычаг: ${g.action}`);
    }
  }
};
