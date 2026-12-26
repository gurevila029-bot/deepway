(function(){
  const CURR_KEY = 'abyss_curriculum_v141';
  const SYLLABUS = {
    math: {
      name: '📐 МАТЕМАТИКА',
      topics: [
        { id: 'm_asym', title: 'Асимметрия процентов и убытков', theory: 'Рост на X% и падение на X% НЕ возвращают к исходной сумме. Формула потерь: p² (где p в долях). Пример: +20% и -20% → 0.2 × 0.2 = 0.04 (потеряно 4%).', practiceQ: 'Капитал вырос на 20%, затем упал на 20%. Сколько % потеряно?', practiceA: 4 },
        { id: 'm_harm', title: 'Гармоническое среднее скорости', theory: 'На двух равных отрезках пути средняя скорость всегда меньше обычного среднего: V_ср = 2·V1·V2 / (V1 + V2).', practiceQ: 'Туда ехали 60 км/ч, обратно тем же путём 120 км/ч. Средняя скорость (км/ч)?', practiceA: 80 },
        { id: 'm_rule72', title: 'Правило 72 (Сложный процент)', theory: 'Время удвоения капитала при реинвестировании под R% годовых: Лет ≈ 72 / R.', practiceQ: 'Доходность 18% годовых с реинвестированием. За сколько лет капитал удвоится?', practiceA: 4 },
        { id: 'm_kelly', title: 'Критерий Келли (Управление риском)', theory: 'Оптимальная доля капитала для ставки при выплате 1:1 и шансе успеха p: f* = 2p - 1.', practiceQ: 'Шанс выигрыша 70% (0.7) при выплате 1:1. Какой % банка ставить по Келли?', practiceA: 40 },
        { id: 'm_ev', title: 'Математическое ожидание (EV)', theory: 'EV = (Шанс успеха × Выигрыш) − (Шанс провала × Потеря). Входить стоит только если EV > 0.', practiceQ: 'Шанс 50% выиграть 300 ₽ и 50% потерять 100 ₽. Чему равно EV в рублях?', practiceA: 100 }
      ]
    },
    phys: {
      name: '⚛️ ФИЗИКА',
      topics: [
        { id: 'p_kin', title: 'Относительная скорость сближения', theory: 'При встречном движении скорости складываются: V_сбл = V1 + V2. Время встречи: t = S / (V1 + V2).', practiceQ: 'Расстояние 180 км. Выехали навстречу со скоростями 50 и 40 км/ч. Через сколько часов встреча?', practiceA: 2 },
        { id: 'p_imp', title: 'Кинетическая энергия и тормозной путь', theory: 'Энергия E = m·v² / 2 растёт пропорционально квадрату скорости. Рост скорости в k раз удлиняет тормозной путь в k² раз.', practiceQ: 'Скорость машины выросла в 3 раза. Во сколько раз увеличился её тормозной путь?', practiceA: 9 },
        { id: 'p_eff', title: 'КПД системы', theory: 'Коэффициент полезного действия: η = (A_полезная / A_затраченная) × 100%.', practiceQ: 'Затрачено 500 Дж энергии, полезная работа 350 Дж. Чему равен КПД в %?', practiceA: 70 },
        { id: 'p_pres', title: 'Давление и площадь опоры', theory: 'Давление P = F / S (Паскали = Ньютоны / м²).', practiceQ: 'Сила 200 Н давит на площадь 0.5 м². Чему равно давление в Паскалях?', practiceA: 400 },
        { id: 'p_ohm', title: 'Закон Ома для участка цепи', theory: 'Сила тока I = U / R (Амперы = Вольты / Омы). Мощность P = U × I.', practiceQ: 'Напряжение 24 В, сопротивление 6 Ом. Чему равна сила тока в Амперах?', practiceA: 4 }
      ]
    },
    eng: {
      name: '🇺🇸 АНГЛИЙСКИЙ (ПЕРЕГОВОРЫ США)',
      topics: [
        { id: 'e_frame', title: 'Жёсткий отказ без оправданий', theory: 'В деловом английском США: «That doesn’t work for me. Here is what we can do...» (Мне это не подходит. Вот что мы можем сделать...).', practiceQ: 'Ключевое слово из «That doesn’t ___ for me»:', practiceA: 'WORK' },
        { id: 'e_cal', title: 'Калиброванный вопрос «How»', theory: 'Перевод ответственности на оппонента: «How am I supposed to do that?» (Как предполагается, что я это сделаю?).', practiceQ: 'Первое слово этой фразы (3 буквы):', practiceA: 'HOW' },
        { id: 'e_bluff', title: 'Ответ на ультиматум', theory: 'На «Take it or leave it» отвечаем спокойно: «Let’s pause and look at the numbers».', practiceQ: 'Слово «цифры» по-английски из этой фразы:', practiceA: 'NUMBERS' }
      ]
    },
    psy: {
      name: '🧠 ПСИХОЛОГИЯ И ЛОГИКА',
      topics: [
        { id: 's_label', title: 'Ярлык на эмоцию (Labeling)', theory: 'Называние эмоции собеседника («Похоже, тебя беспокоят сроки...») снижает агрессию без спора.', practiceQ: 'Первое слово ярлыка: «___, что вас это беспокоит»:', practiceA: 'ПОХОЖЕ' },
        { id: 's_mirror', title: 'Отзеркаливание (Mirroring)', theory: 'Повтори последние 1–3 слова собеседника с вопросительной интонацией и выдержи паузу 3 секунды.', practiceQ: 'Сколько последних слов нужно повторить (цифра 3)?', practiceA: 3 },
        { id: 's_sunk', title: 'Ловушка невозвратных затрат', theory: 'Прошлые невозвратные вложения не учитываются при оценке будущей выгоды.', practiceQ: 'Учитываются ли невозвратные затраты в рациональном выборе (ДА/НЕТ)?', practiceA: 'НЕТ' }
      ]
    }
  };

  let progress = JSON.parse(localStorage.getItem(CURR_KEY) || '{"mastered":[],"seen":[]}');
  if (!progress.seen) progress.seen = [];
  const saveProg = () => localStorage.setItem(CURR_KEY, JSON.stringify(progress));

  window.getSyllabus = () => SYLLABUS;
  window.isTopicMastered = id => progress.mastered.includes(id);
  window.getMasteredTopics = () => progress.mastered;
  window.autoMasterTopic = id => {
    if (!progress.mastered.includes(id)) {
      progress.mastered.push(id);
      saveProg();
    }
  };

  window.openAcademyModal = function(defaultSubj = 'math') {
    let modal = document.getElementById('academy-modal-141');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'academy-modal-141';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(4,3,6,0.96);z-index:999999;display:flex;align-items:center;justify-content:center;font-family:Consolas,Segoe UI,monospace;color:#e5e7eb';
      document.body.appendChild(modal);
    }
    const subjKeys = Object.keys(SYLLABUS);
    if (!SYLLABUS[defaultSubj]) defaultSubj = 'math';
    const curS = SYLLABUS[defaultSubj];
    const tabs = subjKeys.map(k => `<button onclick="openAcademyModal('${k}')" style="background:${k===defaultSubj?'#7f1d1d':'#18090c'};color:#fff;border:1px solid #dc2626;padding:6px 12px;cursor:pointer;font-family:inherit;font-weight:800;font-size:11.5px">${SYLLABUS[k].name}</button>`).join('');
    const cards = curS.topics.map(t => {
      const done = progress.mastered.includes(t.id);
      return `<div style="background:#0d090d;border:1px solid ${done?'#10b981':'#3f1d24'};padding:11px;margin-bottom:8px">
        <b style="color:${done?'#34d399':'#f59e0b'};font-size:13px">${done ? '✔ АВТОМАТИЗИРОВАНО' : '📖 В ОЧЕРЕДИ ИЗУЧЕНИЯ'}: ${t.title}</b>
        <div style="font-size:12px;color:#d4d4d8;margin-top:6px;line-height:1.45;background:#070508;padding:8px;border-left:3px solid #dc2626">${t.theory}</div>
      </div>`;
    }).join('');

    modal.innerHTML = `<div style="width:740px;max-width:95vw;max-height:88vh;overflow-y:auto;background:#09070a;border-top:3px solid #dc2626;border:1px solid #3f1d24;padding:20px">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #3f1d24;padding-bottom:10px;margin-bottom:10px">
        <b style="color:#ef4444;font-size:15px">📚 БАЗА ЗНАНИЙ ЕДИНОГО МОЗГА (АВТО-ПРОГРЕСС)</b>
        <button onclick="document.getElementById('academy-modal-141').style.display='none'" style="background:#7f1d1d;color:#fff;border:none;padding:4px 10px;cursor:pointer">✕</button>
      </div>
      <div style="font-size:11.5px;color:#a1a1aa;margin-bottom:10px">Освоено автоматически: <b style="color:#34d399">${progress.mastered.length} / 16</b> тем. Новые темы открываются сами по ходу решения задач!</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${tabs}</div>
      <div>${cards}</div>
    </div>`;
    modal.style.display = 'flex';
  };

  window.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('btn-academy-141')) {
      const b = document.createElement('button');
      b.id = 'btn-academy-141';
      b.innerText = '📚 БАЗА ЗНАНИЙ (' + progress.mastered.length + '/16)';
      b.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:99999;background:#18090c;color:#fecaca;border:1px solid #dc2626;padding:8px 14px;font-family:Consolas,monospace;font-weight:800;font-size:12px;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,0.8)';
      b.onclick = () => openAcademyModal('math');
      document.body.appendChild(b);
    }
  });
})();

// === ОБНОВЛЕНИЕ #192: Инъекция 5 элитных разделов 999 IQ в Главное Меню через рабочий движок ===
(function(){
  if (!location.pathname.toLowerCase().endsWith('index.html') && location.pathname !== '/') return;

  const st = document.createElement('style');
  st.textContent = `
    @keyframes plasmaPulse {
      0%, 100% { filter: drop-shadow(0 0 4px #ef4444) drop-shadow(0 0 10px #fbbf24); transform: scale(1) rotate(-3deg); }
      50% { filter: drop-shadow(0 0 16px #fef08a) drop-shadow(0 0 24px #ef4444); transform: scale(1.22) rotate(4deg); }
    }
    .custom-plasma-bolt { width: 22px; height: 22px; vertical-align: middle; margin-right: 8px; animation: plasmaPulse 0.85s infinite steps(2, end); }
    .extra-menu-999 { transition: 0.12s; cursor: pointer; margin-bottom: 6px !important; }
    .extra-menu-999:hover { background: #1c090e !important; border-color: #ef4444 !important; }
  `;
  document.head.appendChild(st);

  const bolt = '<svg class="custom-plasma-bolt" viewBox="0 0 32 32" fill="none"><path d="M18 1L5 18H15L11 31L27 13H17L18 1Z" fill="#fbbf24" stroke="#fef08a" stroke-width="1.3"/><path d="M3 9L8 11M25 22L30 24M6 25L10 22M23 7L27 4" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round"/></svg>';

  const list = [
    { id: 'sec-omega-1', name: 'ОМЕГА-ЦЕХ И СИНГУЛЯРНОСТЬ', icon: bolt, tag: '999 IQ', url: 'omega_gym.html', hi: true },
    { id: 'sec-omega-2', name: 'ТЕОРИЯ ИГР И МАТРИЦА НЭША', icon: '♟️ ', tag: 'СТРАТЕГ', url: 'game_theory_arena.html', hi: false },
    { id: 'sec-omega-3', name: 'ЧЁРНЫЕ ЛЕБЕДИ И АНТИХРУПКОСТЬ', icon: '🔮 ', tag: 'ПРОГНОЗ', url: 'black_swan_oracle.html', hi: false },
    { id: 'sec-omega-4', name: 'НЕЙРО-СИНТЕЗ И АНАЛОГИИ', icon: '⚡ ', tag: 'ГЕНИЙ', url: 'analogies_reactor.html', hi: false },
    { id: 'sec-omega-5', name: 'КОНТР-МАНЁВР И ГРАНИЦЫ', icon: '🛡️ ', tag: 'ЩИТ', url: 'counter_frame_lab.html', hi: false }, { id: 'sec-omega-6', name: 'СЛОВАРЬ СЛОВ И ПОНЯТИЙ', icon: '📖 ', tag: 'СЛОВАРЬ', url: 'vocab_vault.html', hi: false }, { id: 'sec-omega-7', name: 'КОМБО-РЕАКТОР 4 СИСТЕМ', icon: '⚛️ ', tag: 'ПОТОК', url: 'combo_reactor_999.html', hi: true }, { id: 'sec-omega-8', name: 'СОВЕТ 5 СТРАТЕГОВ ИИ', icon: '🧠 ', tag: 'СОВЕТ', url: 'council_5_agents.html', hi: true }, { id: 'sec-omega-9', name: 'ВЕРИФИКАТОР ЛОГИКИ', icon: '🔬 ', tag: 'АУДИТ', url: 'logic_verifier_999.html', hi: true }, { id: 'sec-omega-10', name: 'КРИПТО-АНАЛИЗАТОР КОДОВ', icon: '🔐 ', tag: 'ВЗЛОМ', url: 'crypto_breaker_999.html', hi: true }, { id: 'sec-omega-11', name: '3D-РЕАКТОР ТЕССЕРАКТОВ', icon: '🧊 ', tag: '4D-КУБ', url: 'tesseract_3d_999.html', hi: true }, { id: 'sec-omega-12', name: 'АУКЦИОН КРИЗИСОВ КЕЛЛИ', icon: '📈 ', tag: 'РИСК', url: 'kelly_crisis_999.html', hi: true }, { id: 'sec-omega-13', name: 'БАЙЕСОВСКИЙ РАДАР', icon: '📡 ', tag: 'БАЙЕС', url: 'bayes_radar_999.html', hi: true }, { id: 'sec-omega-14', name: 'МЕНТАЛЬНЫЙ ПРОЦЕССОР Gwm', icon: '🧠 ', tag: 'ПАМЯТЬ', url: 'mental_cpu_999.html', hi: true }, { id: 'sec-omega-15', name: 'ДЕТЕКТОР СОФИЗМОВ', icon: '🛡️ ', tag: 'УЛОВКИ', url: 'sophism_radar_999.html', hi: true }, { id: 'sec-omega-16', name: 'АРЕНА 12 ПСИХОТИПОВ', icon: '🎭 ', tag: 'ДУЭЛЬ', url: 'psychotypes_arena_999.html', hi: true }, { id: 'sec-omega-17', name: 'СИНТЕЗАТОР АНАЛОГИЙ', icon: '🧬 ', tag: 'ПЕРЕНОС', url: 'analogies_matrix_999.html', hi: true }
  ];

  setInterval(function(){
    if (document.getElementById('sec-omega-17')) return;
    // Ищем самый глубокий элемент, содержащий текст ДОСЬЕ И СЕЙФ
    const leaves = [...document.querySelectorAll('*')].filter(el => el.children.length === 0 && el.textContent && el.textContent.trim() === 'ДОСЬЕ И СЕЙФ');
    if (!leaves.length) return;
    // Поднимаемся к самой кнопке-строке (обычно 1-2 уровня вверх от текста)
    let row = leaves[0].parentElement;
    if (row && row.parentElement && row.parentElement.children.length < 4) row = row.parentElement;
    if (!row || !row.parentElement) return;

    const container = row.parentElement;
    container.style.maxHeight = '76vh';
    container.style.overflowY = 'auto';
    container.style.paddingRight = '6px';

    list.forEach(function(item){
      if (document.getElementById(item.id)) return;
      const b = row.cloneNode(true);
      b.id = item.id;
      b.classList.add('extra-menu-999');
      if (item.hi) b.style.borderColor = '#fbbf24';
      b.innerHTML = '<span style="display:inline-flex;align-items:center;color:' + (item.hi ? '#fef08a' : '#f5eeee') + ';font-weight:900">' + item.icon + item.name + '</span><span style="border:1px solid ' + (item.hi ? '#fbbf24' : '#dc2626') + ';color:' + (item.hi ? '#fbbf24' : '#fecaca') + ';padding:2px 7px;font-size:10px;font-weight:900">' + item.tag + '</span>';
      b.onmousedown = function(e){ e.preventDefault(); e.stopPropagation(); location.href = item.url; };
      container.insertBefore(b, row);
    });
  }, 1500);
})();



// === ОБНОВЛЕНИЕ #212: Компактная 2-колоночная сетка для всех элитных кнопок 999 IQ на 1 экране ===
(function(){
  const s = document.createElement('style');
  s.textContent = `
    .extra-menu-999 {
      display: inline-flex !important;
      width: calc(50% - 4px) !important;
      margin: 2px !important;
      padding: 8px 10px !important;
      font-size: 11.5px !important;
      justify-content: space-between !important;
      align-items: center !important;
      vertical-align: top !important;
    }
    #sec-omega-1 {
      width: calc(100% - 4px) !important;
      padding: 11px 14px !important;
      font-size: 13px !important;
    }
  `;
  document.head.appendChild(s);
})();

// === ОБНОВЛЕНИЕ #213: Строго одинаковая ширина и высота всех кнопок в Главном Меню ===
(function(){
  const s = document.createElement('style');
  s.textContent = `
    .extra-menu-999, #sec-omega-1 {
      display: flex !important;
      width: 100% !important;
      margin: 0 !important;
      padding: 9px 16px !important;
      font-size: 13px !important;
      justify-content: space-between !important;
      align-items: center !important;
      box-sizing: border-box !important;
    }
    .extra-menu-999 span:first-child {
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }
  `;
  document.head.appendChild(s);

  setInterval(() => {
    const el = document.getElementById('sec-omega-1');
    if (el && el.parentElement) {
      el.parentElement.style.gap = '6px';
      [...el.parentElement.children].forEach(c => {
        c.style.width = '100%';
        c.style.padding = '9px 16px';
        c.style.minHeight = '40px';
      });
    }
  }, 300);
})();









