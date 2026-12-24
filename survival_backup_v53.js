(function(){
  let survActive = false;
  let lives = 3;
  let streak = 0;
  const BEST_KEY = 'abyss_survival_best_v1';

  function getBest() { return parseInt(localStorage.getItem(BEST_KEY) || '0', 10); }

  function updateSurvHud() {
    let hud = document.getElementById('surv-hud-bar');
    if (!survActive) { if (hud) hud.style.display = 'none'; return; }
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'surv-hud-bar';
      hud.style.cssText = 'margin-top:8px;background:#1c0a0e;border:1px solid #f97316;padding:7px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;';
      const hdr = document.querySelector('#arena > div');
      if (hdr) hdr.parentNode.insertBefore(hud, hdr.nextSibling);
    }
    const hearts = '❤️'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, 3 - lives));
    const mult = (1 + streak * 0.25).toFixed(2);
    hud.style.display = 'flex';
    hud.innerHTML = `<span style="color:#fb923c;">🔥 РЕЖИМ ВЫЖИВАНИЯ | СЕРИЯ: <b>${streak}</b> (Рекорд: ${getBest()})</span><span style="color:#fde047;">МНОЖИТЕЛЬ: ×${mult}</span><span>ЖИЗНИ: ${hearts}</span>`;
  }

  function pickRandomMode() {
    const list = window.M17 || [];
    return list[Math.floor(Math.random() * list.length)];
  }

  window.startSurvivalRun = function() {
    survActive = true;
    lives = 3;
    streak = 0;
    const m = pickRandomMode();
    if (m && window.openM) window.openM(m);
    updateSurvHud();
  };

  // Экспорт всей базы прогресса в JSON-файл
  window.exportBrainBackup = function() {
    const dump = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('abyss_')) dump[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `999IQ_BRAIN_BACKUP_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
  };

  window.importBrainBackup = function() {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json';
    inp.onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          Object.entries(data).forEach(([k, v]) => { if (k.startsWith('abyss_')) localStorage.setItem(k, v); });
          alert('Прогресс и база знаний успешно восстановлены!');
          location.reload();
        } catch (err) { alert('Ошибка чтения файла резервной копии.'); }
      };
      reader.readAsText(file);
    };
    inp.click();
  };

  // Отслеживание побед и потерь жизней в режиме Выживания
  const survObs = new MutationObserver(() => {
    if (!survActive) return;
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('div').forEach(d => {
      if (!d.dataset.survDone && d.innerText.includes('ПОБЕДА В 3-ХОДОВОЙ ДУЭЛИ')) {
        d.dataset.survDone = '1';
        streak++;
        if (streak > getBest()) localStorage.setItem(BEST_KEY, String(streak));
        updateSurvHud();
        setTimeout(() => {
          if (!survActive) return;
          const nextM = pickRandomMode();
          if (nextM && window.openM) {
            window.openM(nextM);
            updateSurvHud();
            const ch = document.getElementById('chat');
            if (ch) ch.innerHTML += `<div style="background:#1c1108;border-left:4px solid #f97316;padding:7px;color:#fdba74;font-size:12px;">🔥 <b>СЕРИЯ ${streak}!</b> Новый случайный режим загружен автоматически.</div>`;
          }
        }, 1600);
      }
      if (!d.dataset.survFail && d.innerText.includes('ПРОВАЛЕН')) {
        d.dataset.survFail = '1';
        lives--;
        updateSurvHud();
        if (lives <= 0) {
          survActive = false;
          updateSurvHud();
          chat.innerHTML += `<div style="background:#2a080d;border:1px solid #ef4444;padding:10px;color:#fecaca;font-size:13px;">💀 <b>ЗАБЕГ ВЫЖИВАНИЯ ОКОНЧЕН!</b> Итоговая серия: <b>${streak}</b> (Лучший рекорд: ${getBest()}). Нажми «🔥 ВЫЖИВАНИЕ», чтобы побить рекорд.</div>`;
          chat.scrollTop = chat.scrollHeight;
        }
      }
    });
  });

  setInterval(() => {
    const bugBtn = document.getElementById('btn-antifail-999');
    if (bugBtn && !document.getElementById('btn-surv-999')) {
      const sb = document.createElement('button');
      sb.id = 'btn-surv-999'; sb.className = 'btn';
      sb.style.cssText = 'background:#7c2d12;border-color:#f97316;color:#ffedd5;';
      sb.innerText = '🔥 ВЫЖИВАНИЕ';
      sb.onclick = () => window.startSurvivalRun();

      const bkBtn = document.createElement('button');
      bkBtn.id = 'btn-backup-999'; bkBtn.className = 'btn';
      bkBtn.style.cssText = 'background:#1e293b;border-color:#64748b;color:#e2e8f0;';
      bkBtn.innerText = '💾 БЭКАП';
      bkBtn.title = 'Левый клик — скачать бэкап прогресса; Правый клик — загрузить из файла';
      bkBtn.onclick = () => window.exportBrainBackup();
      bkBtn.oncontextmenu = e => { e.preventDefault(); window.importBrainBackup(); };

      bugBtn.parentNode.insertBefore(sb, bugBtn.nextSibling);
      sb.parentNode.insertBefore(bkBtn, sb.nextSibling);
    }
  }, 450);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) survObs.observe(ch, { childList: true, subtree: true });
  });
})();
