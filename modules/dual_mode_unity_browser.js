// === ДВУХРЕЖИМНЫЙ ПУЛЬТ: 1) БРАУЗЕРНАЯ ВЕРСИЯ (ВСЕ МОДУЛИ)  2) 3D-ХОРРОР В UNITY ===
window.openDualModeHub = function() {
  let mod = document.getElementById('dual-mode-hub-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'dual-mode-hub-modal';
    mod.style.cssText = 'position:fixed;inset:0;z-index:1005;background:rgba(4,4,8,0.9);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:20px;';
    mod.innerHTML = `
      <div style="width:760px;max-width:96vw;background:#0e0e14;border:2px solid #f59e0b;border-radius:14px;padding:22px 26px;box-shadow:0 25px 90px #000;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:14px;">
          <span style="font-size:15px;font-weight:900;color:#fbbf24;">🎮 ВЫБОР РЕЖИМА ИГРЫ: UNITY 3D-ХОРРОР ИЛИ БРАУЗЕРНАЯ ПЛАТФОРМА</span>
          <button onclick="document.getElementById('dual-mode-hub-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">
          <div style="background:#160c0e;border:1px solid #ef4444;border-radius:10px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div style="font-size:14px;font-weight:900;color:#fca5a5;margin-bottom:6px;">🏚️ РЕЖИМ 1: 3D-ХОРРОР В UNITY (И ВСТРОЕННЫЙ 3D)</div>
              <div style="font-size:12.5px;color:#d4d4d8;line-height:1.45;">
                Заброшенный дом и библиотека с лунным светом, тенями, фонариком (<b>F</b>), Тенью-преследователем и поиском <b>7 проклятых книг</b> (<b>E</b>).<br><br>
                <b>Скрипт для Unity готов:</b><br>
                <span style="color:#fde68a;font-family:Consolas,monospace;font-size:11px;">C:\\Unity_SingularityCity\\EditorScripts\\SingularityCityBuilder.cs</span>
              </div>
            </div>
            <button onclick="document.getElementById('dual-mode-hub-modal').style.display='none';if(typeof openHauntedMansion3D==='function')openHauntedMansion3D();" style="padding:10px;background:#991b1b;border:1px solid #ef4444;border-radius:7px;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">🔦 ЗАПУСТИТЬ 3D-ДОМ ПРЯМО СЕЙЧАС</button>
          </div>

          <div style="background:#0d141c;border:1px solid #38bdf8;border-radius:10px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div style="font-size:14px;font-weight:900;color:#7dd3fc;margin-bottom:6px;">🧠 РЕЖИМ 2: БРАУЗЕРНАЯ ПЛАТФОРМА (ВСЕ 25 МОДУЛЕЙ)</div>
              <div style="font-size:12.5px;color:#d4d4d8;line-height:1.45;">
                Твоя полная база знаний (~15 МБ):<br>
                • Живые истории с выбором судьбы (1 МБ)<br>
                • Ассоциации с честными званиями<br>
                • Теория игр и дедукция (1 МБ)<br>
                • Повторитель Эббингауза, Записная книжка и озвучка США/UK
              </div>
            </div>
            <button onclick="document.getElementById('dual-mode-hub-modal').style.display='none'" style="padding:10px;background:#0284c7;border:none;border-radius:7px;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">⚔️ ОСТАТЬСЯ В БРАУЗЕРНОМ РЕЖИМЕ</button>
          </div>
        </div>
        <div style="background:#14141a;border:1px solid #27272a;border-radius:8px;padding:10px 14px;font-size:12px;color:#a1a1aa;">
          <b>Как запустить в Unity:</b> Открой <b>Unity Hub</b> → создай 3D-проект → скопируй <code>SingularityCityBuilder.cs</code> в папку <code>Assets\\Editor\\</code> → нажми в верхнем меню <b>Singularity 999 IQ → Построить 3D-ХОРРОР</b>.
        </div>
      </div>
    `;
    document.body.appendChild(mod);
  }
  mod.style.display = 'flex';
};

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('btn-dual-mode-hub')) {
    const b = document.createElement('button');
    b.id = 'btn-dual-mode-hub';
    b.className = 'os-tab';
    b.style.cssText = 'border-color:#fbbf24;background:#261c0a;color:#fde68a;font-weight:900;';
    b.innerText = '🎮 ВЫБОР РЕЖИМА (UNITY / БРАУЗЕР)';
    b.onclick = openDualModeHub;
    grp.insertBefore(b, grp.firstChild);
  }
}, 1800);
