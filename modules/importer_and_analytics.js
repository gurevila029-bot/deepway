// === ШАГ 2 И 3: ЗАГРУЗЧИК СВОИХ .TXT ТЕКСТОВ + АНАЛИТИЧЕСКИЙ РАДАР ПРОГРЕССА ===

// --- ЧАСТЬ А: ЗАГРУЗЧИК СВОИХ ТЕКСТОВ И .TXT ФАЙЛОВ В ПАМЯТЬ ЭББИНГАУЗА И ОЗВУЧКУ ---
window.openCustomTextImporterModal = function() {
  let mod = document.getElementById('custom-txt-importer-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'custom-txt-importer-modal';
    mod.style.cssText = 'position:fixed;inset:32px;z-index:997;background:#09090d;border:2px solid #10b981;border-radius:12px;padding:20px 24px;display:none;flex-direction:column;justify-content:space-between;max-width:860px;margin:auto;max-height:600px;box-shadow:0 25px 80px #000;';
    mod.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:12px;">
          <span style="font-size:14.5px;font-weight:900;color:#34d399;">📂 ЗАГРУЗЧИК СВОИХ ТЕКСТОВ (.TXT) В ПАМЯТЬ ЭББИНГАУЗА И ОЗВУЧКУ</span>
          <button onclick="document.getElementById('custom-txt-importer-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
        </div>
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
          <input type="file" id="txt-file-picker" accept=".txt,.md,.csv" style="display:none;" onchange="handleTxtFileUpload(this)">
          <button onclick="document.getElementById('txt-file-picker').click()" style="padding:8px 14px;background:#064e3b;border:1px solid #10b981;border-radius:6px;color:#a7f3d0;font-weight:bold;font-size:12px;cursor:pointer;">📄 ВЫБРАТЬ ФАЙЛ (.TXT) С КОМПЬЮТЕРА</button>
          <span style="font-size:12px;color:#a1a1aa;">Или вставь любой свой текст, правила или английские фразы в поле ниже:</span>
        </div>
        <textarea id="custom-txt-area" rows="9" placeholder="Вставь сюда текст статьи, список новых слов или заметок (каждая строка или абзац станет отдельной карточкой в Повторителе Эббингауза)..." style="width:100%;background:#111117;border:1px solid #3f3f46;border-radius:8px;color:#f4f4f5;padding:12px;font-size:13.5px;line-height:1.5;user-select:text;margin-bottom:10px;"></textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button onclick="processImportedTextToMemory()" style="flex:1;padding:11px;background:#059669;border:none;border-radius:7px;color:#000;font-weight:900;font-size:12.5px;cursor:pointer;">🧠 НАРЕЗАТЬ В КАРТОЧКИ ЭББИНГАУЗА + ЗАПИСНУЮ КНИЖКУ</button>
          <button onclick="if(typeof speakWithAccent==='function') speakWithAccent(document.getElementById('custom-txt-area').value.slice(0, 350), 'US', false)" style="padding:11px 16px;background:#0c4a6e;border:1px solid #38bdf8;border-radius:7px;color:#fff;font-weight:bold;font-size:12px;cursor:pointer;">🇺🇸 ОЗВУЧИТЬ (AVA)</button>
          <button onclick="if(typeof speakWithAccent==='function') speakWithAccent(document.getElementById('custom-txt-area').value.slice(0, 350), 'GB', false)" style="padding:11px 16px;background:#3f1d2e;border:1px solid #fb7185;border-radius:7px;color:#fff;font-weight:bold;font-size:12px;cursor:pointer;">🇬🇧 ОЗВУЧИТЬ (SONIA)</button>
        </div>
      </div>
      <div id="txt-import-status" style="border-top:1px solid #27272a;padding-top:10px;font-size:12.5px;color:#fbbf24;font-weight:bold;">Готов к импорту твоих материалов!</div>
    `;
    document.body.appendChild(mod);
  }
  mod.style.display = 'flex';
};

window.handleTxtFileUpload = function(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById('custom-txt-area').value = e.target.result || '';
    document.getElementById('txt-import-status').innerText = `✔ Загружен файл «${file.name}» (${Math.round(file.size / 1024)} КБ). Нажми зелёную кнопку для создания карточек!`;
  };
  reader.readAsText(file, 'UTF-8');
};

window.processImportedTextToMemory = function() {
  const raw = (document.getElementById('custom-txt-area')?.value || '').trim();
  const statusEl = document.getElementById('txt-import-status');
  if (!raw) {
    if (statusEl) statusEl.innerText = '⚠️ Сначала вставь текст или выбери файл .txt!';
    return;
  }

  // Разбиваем по строкам или предложениям длиной от 12 символов
  const chunks = raw.split(/\r?\n|(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length >= 12).slice(0, 25);
  let added = 0;

  if (typeof registerSpacedCard === 'function') {
    chunks.forEach((line, idx) => {
      const preview = line.length > 42 ? line.slice(0, 42) + '...' : line;
      registerSpacedCard(
        'IMP_TXT_' + Date.now() + '_' + idx,
        'Мой загруженный материал',
        `Вспомни ключевую мысль или продолжение фрагмента: «${preview}»`,
        line,
        [line, 'Игнорировать проверку фактов и действовать вслепую', 'Соглашаться на условия без чтения'],
        0,
        false
      );
      added++;
    });
  }

  if (typeof notebookPages !== 'undefined' && typeof saveVintageNotebook === 'function') {
    notebookPages.push({
      date: `Импорт текста • ${new Date().toLocaleDateString()}`,
      leftNote: chunks.slice(0, 6).map(c => '• ' + c).join('\n\n'),
      rightNote: 'Мои выводы по загруженному материалу:\n'
    });
    saveVintageNotebook();
  }

  const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + added * 30;
  localStorage.setItem('singularity_iq_bonus', curSIQ);

  if (statusEl) {
    statusEl.innerHTML = `<span style="color:#10b981;">✔ УСПЕШНО! Создано ${added} карточек в Повторителе Эббингауза + новая страница в Старой Записной Книжке (+${added * 30} S-IQ)!</span>`;
  }
};

// --- ЧАСТЬ Б: АНАЛИТИЧЕСКИЙ РАДАР ПРОГРЕССА И ПОИСК СЛАБЫХ ЗОН ---
function renderAnalyticsDashboard() {
  const rCol = document.getElementById('right-col');
  if (!rCol) return;

  let dash = document.getElementById('analytics-radar-panel');
  if (!dash) {
    dash = document.createElement('div');
    dash.id = 'analytics-radar-panel';
    dash.style.cssText = 'background:#111117;border:1px solid #3f3f46;border-top:3px solid #f59e0b;border-radius:10px;padding:16px 18px;margin-top:10px;';
    rCol.insertBefore(dash, rCol.firstChild);
  }

  const acc = typeof getAvgAccuracy16X === 'function' ? getAvgAccuracy16X() : 82;
  const ebCards = JSON.parse(localStorage.getItem('ebbinghaus_cards_v1') || '[]');
  const ebPct = ebCards.length ? Math.min(100, Math.round((ebCards.filter(c => c.stage >= 1).length / ebCards.length) * 100)) : 50;
  const tetLvl = Number(localStorage.getItem('abs_tetration_9_level') || 1);
  const achsCount = JSON.parse(localStorage.getItem('unlocked_achs_1000') || '[]').length;

  const skills = [
    { name: "⚔️ Переговоры и защита границ", val: Math.min(100, acc), action: "switchOsPage('arena')", btn: "На Арену" },
    { name: "🔍 Детекция ловушек и софизмов", val: Math.min(100, Math.max(45, acc - 4)), action: "openMentalAcademy()", btn: "В Академию моделей" },
    { name: "🧠 Долговременная память (Эббингауз)", val: ebPct, action: "openEbbinghausModal()", btn: "Повторить карточки" },
    { name: "👑 Синтез 9-й Тетрации (11D)", val: Math.min(100, tetLvl * 18), action: "launchAbsoluteTetration9()", btn: "В 9-ю Тетрацию" },
    { name: "🇺🇸 Деловой английский и акценты", val: Math.min(100, 55 + achsCount * 4), action: "openAccentTrainerModal()", btn: "В Студию акцентов" }
  ];

  // Находим самое слабое звено для точечной рекомендации
  const weakest = [...skills].sort((a, b) => a.val - b.val)[0];

  dash.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span style="font-size:14px;font-weight:900;color:#fbbf24;">📈 АНАЛИТИЧЕСКИЙ РАДАР ЭВОЛЮЦИИ (РЕАЛЬНЫЙ ПРОГРЕСС)</span>
      <span style="font-size:11.5px;color:#10b981;font-weight:bold;">Общая точность: ${acc}%</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:12px;">
      ${skills.map(s => `
        <div style="background:#16161e;border:1px solid #27272a;border-radius:7px;padding:9px 12px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:bold;margin-bottom:5px;">
            <span style="color:#f4f4f5;">${s.name}</span>
            <span style="color:${s.val >= 75 ? '#10b981' : '#f59e0b'};">${s.val}%</span>
          </div>
          <div style="width:100%;height:6px;background:#09090d;border-radius:4px;overflow:hidden;">
            <div style="width:${s.val}%;height:100%;background:${s.val >= 75 ? '#10b981' : '#f59e0b'};"></div>
          </div>
        </div>
      `).join('')}
    </div>
    <div style="background:#17130c;border:1px solid #d97706;border-radius:8px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
      <div style="font-size:12.5px;color:#fde68a;">
        🎯 <b>ТОЧКА МАКСИМАЛЬНОГО РОСТА СЕГОДНЯ:</b> Направление <u>«${weakest.name}»</u> (${weakest.val}%). 3 минуты практики здесь дадут максимальный скачок!
      </div>
      <button onclick="${weakest.action}" style="padding:7px 14px;background:#991b1b;border:1px solid #ef4444;border-radius:6px;color:#fff;font-weight:900;font-size:11.5px;cursor:pointer;">⚡ ПРОКАЧАТЬ (${weakest.btn})</button>
    </div>
  `;
}

// Подключаем кнопку «📂 СВОЙ ТЕКСТ» в верхнюю панель и авто-обновление Радара при открытии Досье
setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('btn-import-txt')) {
    const b = document.createElement('button');
    b.id = 'btn-import-txt';
    b.className = 'os-tab';
    b.style.borderColor = '#10b981';
    b.style.color = '#6ee7b7';
    b.innerText = '📂 СВОЙ ТЕКСТ (.TXT)';
    b.onclick = openCustomTextImporterModal;
    grp.appendChild(b);
  }
  renderAnalyticsDashboard();
}, 1200);

if (typeof switchOsPage === 'function') {
  const prevSwAnalytics = switchOsPage;
  switchOsPage = function(page) {
    prevSwAnalytics(page);
    if (page === 'profile') renderAnalyticsDashboard();
  };
}
