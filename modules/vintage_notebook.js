// === АНТИКВАРНАЯ ПОТЁРТАЯ ЗАПИСНАЯ КНИЖКА 2.0 (ЗВУК ШЕЛЕСТА + 3D-ПЕРЕЛИСТЫВАНИЕ + РВАНЫЕ КРАЯ) ===
let notebookPages = JSON.parse(localStorage.getItem('profiler_vintage_notebook_v1') || 'null') || [
  {
    date: "Запись #01 • Пожелтевший лист",
    leftNote: "Кто кричит — тот боится. Кто торопит — тот прячет ловушку.\n\nПауза в три удара сердца перед ответом ломает чужой сценарий.",
    rightNote: "Наблюдение по Биполяру:\nДва ядра. Первое — вспышка лести и эйфории, второе — резкий холод и давление на вину. Не верить ни первому, ни второму."
  },
  {
    date: "Запись #02 • Зазеркалье и цифры",
    leftNote: "Минус 50% и плюс 50% никогда не дают ноль. Остаётся ровно 75%. Люди верят в симметрию, но математика беспощадна.",
    rightNote: "Если навязывают выбор из двух плохих вариантов — выйди за пределы вопроса: «Как мы можем решить это иначе?»"
  }
];

let curNbPage = 0;

function saveVintageNotebook() {
  localStorage.setItem('profiler_vintage_notebook_v1', JSON.stringify(notebookPages));
}

// СИНТЕЗАТОР РЕАЛИСТИЧНОГО ЗВУКА ШЕЛЕСТА СТАРОЙ БУМАГИ (WEB AUDIO API)
function playPaperRustleSound(isFlip = true) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = window._nbAudioCtx || (window._nbAudioCtx = new AC());
    if (ctx.state === 'suspended') ctx.resume();

    const dur = isFlip ? 0.34 : 0.18;
    const bufSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufSize; i++) {
      // Зернистый шум бумаги с двойным пиком (отрыв листа + укладка)
      const env = isFlip
        ? Math.sin((i / bufSize) * Math.PI) * (0.7 + 0.3 * Math.sin(i * 0.04))
        : Math.sin((i / bufSize) * Math.PI) * 0.5;
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isFlip ? 1650 : 2100, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(isFlip ? 950 : 1400, ctx.currentTime + dur);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  } catch (e) {}
}

// Авто-запись пойманных мыслей из режима безумия
if (typeof window.spawnHandwrittenNote === 'function') {
  const origSpawnThought = window.spawnHandwrittenNote;
  window.spawnHandwrittenNote = function() {
    origSpawnThought();
    const els = document.querySelectorAll('.handwritten-thought');
    if (els.length > 0 && Math.random() < 0.25) {
      const lastTxt = els[els.length - 1].innerText;
      const lastPage = notebookPages[notebookPages.length - 1];
      if (lastPage && !lastPage.leftNote.includes(lastTxt.slice(0, 18))) {
        lastPage.leftNote += `\n\n• ${lastTxt}`;
        if (lastPage.leftNote.length > 420) {
          notebookPages.push({
            date: `Запись #0${notebookPages.length + 1} • Полевые заметки`,
            leftNote: `• ${lastTxt}`,
            rightNote: ""
          });
        }
        saveVintageNotebook();
      }
    }
  };
}

function buildVintageNotebookDOM() {
  const old = document.getElementById('vintage-notebook-overlay');
  if (old) old.remove();

  const style = document.createElement('style');
  style.id = 'vintage-nb-styles-v2';
  const oldStyle = document.getElementById('vintage-nb-styles-v2');
  if (oldStyle) oldStyle.remove();

  style.textContent = `
    #vintage-notebook-overlay {
      position: fixed; inset: 0; z-index: 950;
      background: rgba(4, 3, 2, 0.88);
      backdrop-filter: blur(7px);
      display: none; align-items: center; justify-content: center;
      padding: 20px;
      perspective: 1800px;
    }

    /* ПОТЁРТАЯ КОЖАНАЯ ОБЛОЖКА С ТРЕЩИНАМИ И ПОТЕРТОСТЯМИ */
    .leather-cover {
      width: 940px; max-width: 96vw; height: 575px;
      background:
        radial-gradient(circle at 8% 10%, rgba(168, 118, 62, 0.22) 0%, transparent 22%),
        radial-gradient(circle at 92% 88%, rgba(150, 102, 50, 0.26) 0%, transparent 25%),
        repeating-linear-gradient(45deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 6px),
        linear-gradient(135deg, #2b180e 0%, #170c07 48%, #24130b 100%);
      border: 4px solid #3d2314;
      border-radius: 16px;
      padding: 15px 20px;
      box-shadow:
        0 30px 80px rgba(0,0,0,0.96),
        inset 0 0 38px rgba(0,0,0,0.9),
        0 0 0 1px #5c3822;
      display: flex; flex-direction: column;
      position: relative;
    }

    /* СТОПКА ЖЁЛТЫХ СТРАНИЦ ПО КРАЯМ (ЭФФЕКТ ТОЛЩИНЫ КНИГИ) */
    .paper-stack-frame {
      flex: 1;
      padding: 0 7px 6px 7px;
      background: repeating-linear-gradient(90deg, #b8a382 0px, #8c7554 1.5px, #cbb898 3px);
      border-radius: 8px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.75);
      display: flex;
      position: relative;
      transform-style: preserve-3d;
    }

    /* РАЗВОРОТ СТАРОЙ БУМАГИ С РВАНЫМИ КРАЯМИ И КЛЯКСАМИ */
    .paper-spread {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 22px 1fr;
      background:
        radial-gradient(circle at 14% 22%, rgba(115, 74, 34, 0.24) 0%, transparent 28%),
        radial-gradient(circle at 85% 78%, rgba(92, 58, 28, 0.30) 0%, transparent 34%),
        radial-gradient(circle at 48% 12%, rgba(80, 50, 22, 0.18) 0%, transparent 20%),
        radial-gradient(circle at 78% 24%, rgba(35, 20, 12, 0.22) 0%, transparent 4%), /* Чернильная клякса */
        radial-gradient(circle at 22% 84%, rgba(35, 20, 12, 0.16) 0%, transparent 6%), /* Вторая клякса */
        linear-gradient(90deg, #cbb896 0%, #dfd0b4 12%, #e6d8be 47%, #bfa984 50%, #e6d8be 53%, #dfd0b4 88%, #c7b28e 100%);
      /* Слегка неровные потрёпанные края бумаги */
      clip-path: polygon(
        0.4% 0.6%, 18% 0.1%, 49% 0.5%, 50% 1.2%, 51% 0.5%, 82% 0.1%, 99.6% 0.5%,
        99.9% 25%, 99.4% 52%, 99.8% 78%, 99.3% 99.4%,
        76% 99.8%, 51% 99.3%, 50% 98.5%, 49% 99.3%, 22% 99.8%, 0.5% 99.3%,
        0.1% 74%, 0.6% 48%, 0.2% 22%
      );
      box-shadow: inset 0 0 55px rgba(78, 50, 24, 0.65);
      position: relative;
      transform-style: preserve-3d;
    }

    /* 3D-ЛИСТ ДЛЯ АНИМАЦИИ ПЕРЕЛИСТЫВАНИЯ */
    #flip-sheet-3d {
      position: absolute;
      top: 0; bottom: 0;
      width: 50%;
      background: linear-gradient(90deg, #d8c6a6, #ebdDC2, #bfa882);
      box-shadow: 0 12px 35px rgba(0,0,0,0.55);
      pointer-events: none;
      z-index: 20;
      display: none;
      backface-visibility: hidden;
    }
    .flip-next-anim {
      right: 0;
      transform-origin: left center;
      display: block !important;
      animation: pageFlipNext 0.48s cubic-bezier(0.35, 0.05, 0.25, 1) forwards;
    }
    .flip-prev-anim {
      left: 0;
      transform-origin: right center;
      display: block !important;
      animation: pageFlipPrev 0.48s cubic-bezier(0.35, 0.05, 0.25, 1) forwards;
    }

    @keyframes pageFlipNext {
      0%   { transform: rotateY(0deg); filter: brightness(1); }
      50%  { transform: rotateY(-95deg); filter: brightness(0.75); }
      100% { transform: rotateY(-180deg); filter: brightness(0.95); opacity: 0; }
    }
    @keyframes pageFlipPrev {
      0%   { transform: rotateY(0deg); filter: brightness(1); }
      50%  { transform: rotateY(95deg); filter: brightness(0.75); }
      100% { transform: rotateY(180deg); filter: brightness(0.95); opacity: 0; }
    }

    .book-spine {
      background: linear-gradient(90deg, rgba(65,42,20,0.25), rgba(28,16,8,0.85), rgba(65,42,20,0.25));
      box-shadow: inset 0 0 10px rgba(0,0,0,0.7);
    }

    .page-side {
      padding: 22px 26px;
      display: flex; flex-direction: column;
      background-image: repeating-linear-gradient(transparent, transparent 27px, rgba(96, 68, 42, 0.25) 28px);
      position: relative;
      z-index: 1;
    }

    /* ЗАГНУТЫЙ ПОТЁРТЫЙ УГОЛОК НА ПРАВОЙ СТРАНИЦЕ (КЛИКАБЕЛЬНЫЙ ДЛЯ ПЕРЕЛИСТЫВАНИЯ!) */
    .dog-ear-corner {
      position: absolute;
      bottom: 0; right: 0;
      width: 34px; height: 34px;
      background: linear-gradient(135deg, #bfa882 48%, #7a6242 52%, #3d2918 100%);
      box-shadow: -3px -3px 8px rgba(0,0,0,0.35);
      cursor: pointer;
      z-index: 10;
      transition: 0.15s;
    }
    .dog-ear-corner:hover { width: 42px; height: 42px; }

    .page-header {
      font-family: 'Georgia', serif;
      font-style: italic;
      font-size: 13px;
      font-weight: bold;
      color: #4a2c16;
      border-bottom: 1px solid rgba(74, 44, 22, 0.38);
      padding-bottom: 5px;
      margin-bottom: 10px;
      display: flex; justify-content: space-between;
    }
    .ink-text {
      flex: 1;
      font-family: 'Segoe Print', 'Comic Sans MS', 'Bradley Hand', cursive;
      font-size: 15px;
      line-height: 28px;
      color: #21130c;
      white-space: pre-wrap;
      overflow-y: auto;
      user-select: text;
      text-shadow: 0 0 1px rgba(33, 19, 12, 0.25);
    }
    .ink-textarea {
      flex: 1;
      width: 100%;
      background: transparent;
      border: none;
      resize: none;
      outline: none;
      font-family: 'Segoe Print', 'Comic Sans MS', 'Bradley Hand', cursive;
      font-size: 15px;
      line-height: 28px;
      color: #1c100a;
      user-select: text;
    }
    .nb-controls {
      display: flex; justify-content: space-between; align-items: center;
      padding-top: 12px; color: #d6c3a5; font-size: 12px;
    }
    .nb-btn {
      background: #331d11; border: 1px solid #6b4226; color: #f3e5ab;
      padding: 7px 15px; border-radius: 5px; font-weight: bold; cursor: pointer; font-size: 11.5px;
      box-shadow: 0 3px 0 #140a05;
    }
    .nb-btn:hover { background: #4d2c1a; border-color: #f59e0b; }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.id = 'vintage-notebook-overlay';
  overlay.onclick = (e) => { if (e.target === overlay) closeVintageNotebook(); };
  overlay.innerHTML = `
    <div class="leather-cover">
      <div class="paper-stack-frame">
        <div class="paper-spread">
          <div id="flip-sheet-3d"></div>
          <div class="page-side">
            <div class="page-header">
              <span id="nb-date-lbl">Запись #01</span>
              <span>Архив наблюдений</span>
            </div>
            <div class="ink-text" id="nb-left-content"></div>
          </div>
          <div class="book-spine"></div>
          <div class="page-side">
            <div class="page-header">
              <span>Мои чернильные заметки</span>
              <span id="nb-page-num">Лист 1 / 2</span>
            </div>
            <textarea id="nb-right-editor" class="ink-textarea" placeholder="Впиши сюда свои мысли чернилами..."></textarea>
            <div class="dog-ear-corner" title="Нажми на загнутый уголок, чтобы перелистнуть страницу" onclick="turnNotebookPage(1)"></div>
          </div>
        </div>
      </div>
      <div class="nb-controls">
        <div style="display:flex;gap:8px;">
          <button class="nb-btn" onclick="turnNotebookPage(-1)">◀ ПРЕД. ЛИСТ</button>
          <button class="nb-btn" onclick="turnNotebookPage(1)">СЛЕД. ЛИСТ ▶</button>
          <button class="nb-btn" onclick="addNewNotebookPage()">+ ВШИТЬ НОВЫЙ ЛИСТ</button>
        </div>
        <span style="font-style:italic;color:#b89f7d;">Кликни по загнутому уголку справа или кнопкам снизу</span>
        <button class="nb-btn" style="background:#7f1d1d;border-color:#ef4444;color:#fff;" onclick="closeVintageNotebook()">✕ ЗАКРЫТЬ КНИЖКУ</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  document.getElementById('nb-right-editor').addEventListener('input', (e) => {
    notebookPages[curNbPage].rightNote = e.target.value;
    saveVintageNotebook();
  });
}

function renderNotebookPage() {
  if (!document.getElementById('vintage-notebook-overlay')) buildVintageNotebookDOM();
  if (curNbPage < 0) curNbPage = 0;
  if (curNbPage >= notebookPages.length) curNbPage = notebookPages.length - 1;
  const p = notebookPages[curNbPage];
  document.getElementById('nb-date-lbl').innerText = p.date;
  document.getElementById('nb-left-content').innerText = p.leftNote;
  document.getElementById('nb-right-editor').value = p.rightNote || '';
  document.getElementById('nb-page-num').innerText = `Лист ${curNbPage + 1} / ${notebookPages.length}`;
}

function openVintageNotebook() {
  buildVintageNotebookDOM();
  renderNotebookPage();
  playPaperRustleSound(false);
  document.getElementById('vintage-notebook-overlay').style.display = 'flex';
}

function closeVintageNotebook() {
  playPaperRustleSound(false);
  const ov = document.getElementById('vintage-notebook-overlay');
  if (ov) ov.style.display = 'none';
}

function turnNotebookPage(dir) {
  const nextIdx = curNbPage + dir;
  if (nextIdx < 0 || nextIdx >= notebookPages.length) return;

  playPaperRustleSound(true);
  const sheet = document.getElementById('flip-sheet-3d');
  if (sheet) {
    sheet.className = '';
    void sheet.offsetWidth;
    sheet.className = dir > 0 ? 'flip-next-anim' : 'flip-prev-anim';
  }

  setTimeout(() => {
    curNbPage = nextIdx;
    renderNotebookPage();
  }, 210);
}

function addNewNotebookPage() {
  playPaperRustleSound(true);
  notebookPages.push({
    date: `Запись #0${notebookPages.length + 1} • Личный архив`,
    leftNote: "Пожелтевший лист готов для новых наблюдений...",
    rightNote: ""
  });
  curNbPage = notebookPages.length - 1;
  renderNotebookPage();
  saveVintageNotebook();
}

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('vintage-nb-btn')) {
    const b = document.createElement('button');
    b.id = 'vintage-nb-btn';
    b.className = 'os-tab';
    b.style.borderColor = '#d97706';
    b.style.color = '#fde68a';
    b.innerText = '📓 ЗАПИСНАЯ КНИЖКА';
    b.onclick = openVintageNotebook;
    grp.appendChild(b);
  }
}, 400);
