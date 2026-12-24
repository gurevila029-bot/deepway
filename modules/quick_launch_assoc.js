// === ВСТРОЕННЫЙ ЗАПУСК МОДУЛЯ #24 (АССОЦИАЦИИ И РЕАЛЬНЫЕ ПЕРЕПИСКИ) ВНУТРИ ГЛАВНОГО ОКНА ===
window.openAssociationsInsideMainApp = function() {
  if (typeof openInnerApp === 'function') {
    openInnerApp('neuro_apps/associations_reactor_24.html', '24. ПОЛЕВОЙ ТРЕНАЖЁР АССОЦИАЦИЙ И РЕАЛЬНЫХ ПЕРЕПИСОК');
    return;
  }
  let wrap = document.getElementById('inner-app-modal-24');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'inner-app-modal-24';
    wrap.style.cssText = 'position:fixed;inset:28px;z-index:995;background:#07070a;border:2px solid #f59e0b;border-radius:12px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 25px 80px #000;';
    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 16px;background:#121218;border-bottom:1px solid #27272a;">
        <span style="font-size:12.5px;font-weight:900;color:#fbbf24;">🔗 МОДУЛЬ #24 // ПОЛЕВОЙ ТРЕНАЖЁР АССОЦИАЦИЙ И РЕАЛЬНЫХ ПЕРЕПИСОК</span>
        <button onclick="document.getElementById('inner-app-modal-24').style.display='none'" style="padding:4px 12px;background:#991b1b;border:1px solid #ef4444;border-radius:5px;color:#fff;font-weight:bold;font-size:11.5px;cursor:pointer;">✕ ЗАКРЫТЬ И ВЕРНУТЬСЯ В ИГРУ</button>
      </div>
      <iframe src="neuro_apps/associations_reactor_24.html" style="flex:1;width:100%;border:none;"></iframe>
    `;
    document.body.appendChild(wrap);
  }
  wrap.style.display = 'flex';
};

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  let btn = document.getElementById('btn-assoc-top-24');
  if (grp && !btn) {
    btn = document.createElement('button');
    btn.id = 'btn-assoc-top-24';
    btn.className = 'os-tab';
    grp.insertBefore(btn, grp.firstChild);
  }
  if (btn) {
    btn.style.cssText = 'border-color:#f59e0b;background:#261b0c;color:#fbbf24;font-weight:900;';
    btn.innerText = '🔗 АССОЦИАЦИИ 9999';
    btn.onclick = window.openAssociationsInsideMainApp;
  }
}, 1350);
