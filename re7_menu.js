(function(){
  let actx=null;
  function click(f=210,d=0.04,t="triangle"){
    try{
      if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();
      if(actx.state==="suspended")actx.resume();
      const o=actx.createOscillator(),g=actx.createGain();
      o.type=t;o.frequency.setValueAtTime(f,actx.currentTime);
      g.gain.setValueAtTime(0.07,actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+d);
      o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+d);
    }catch(e){}
  }
  function trig(kw){
    const el=Array.from(document.querySelectorAll("button,div,span")).find(b=>(!b.id||!b.id.startsWith("re7"))&&!b.classList.contains("re7-item")&&b.children.length===0&&b.innerText.toLowerCase().includes(kw.toLowerCase()));
    if(el)el.click();
  }
  function enter(clean,k1,k2){
    click(130,0.09,"sawtooth");
    document.body.classList.toggle("re7-clean-hud",clean);
    const ov=document.getElementById("re7-overlay");
    ov.style.opacity="0";
    setTimeout(()=>{ov.style.display="none";document.getElementById("re7-esc-btn").style.display="block";},300);
    if(k1)setTimeout(()=>trig(k1),150);
    if(k2)setTimeout(()=>trig(k2),320);
  }
  window.re7OpenMenu=function(){
    click(160,0.06);
    const ov=document.getElementById("re7-overlay");
    ov.style.display="flex";
    setTimeout(()=>ov.style.opacity="1",10);
    document.getElementById("re7-esc-btn").style.display="none";
    render("main");
  };
  const mods=[
    {l:"01. СТРУП-КОНФЛИКТ",t:"ПСИХО-СТРЕСС",p:1,b:"МОДУЛЬ 01",d:"Проверка торможения импульсов.",m:"ВЫСОКАЯ",k:"СТРУП"},
    {l:"02. ДВОЙНОЙ N-BACK",t:"ПАМЯТЬ",p:0,b:"МОДУЛЬ 02",d:"Удержание позиций и сигналов.",m:"ЭКСТРЕМАЛЬНАЯ",k:"N-BACK"},
    {l:"16. МИКРО-ЛИЦА",t:"ДЕТЕКЦИЯ ЛЖИ",p:1,b:"МОДУЛЬ 16",d:"Чтение скрытых эмоций обмана.",m:"ВЫСОКАЯ",k:"МИКРО-ЛИЦА"},
    {l:"18. 10-Е ИЗМЕРЕНИЕ",t:"ПСИХОПАТ",p:1,b:"МОДУЛЬ 18",d:"Нелинейные парадоксы хаоса.",m:"КРИТИЧЕСКАЯ",k:"10-Е ИЗМЕР"},
    {l:"19. АНТИ-СКАМ ЩИТ",t:"ЗАЩИТА",p:1,b:"МОДУЛЬ 19",d:"Симулятор газлайтинга и афер.",m:"ВЫСОКАЯ",k:"АНТИ-СКАМ"},
    {l:"21. ВНЕ МАТРИЦЫ",t:"ПСИХОПАТ",p:1,b:"МОДУЛЬ 21",d:"Деконструкция правил системы.",m:"КРИТИЧЕСКАЯ",k:"ВНЕ МАТРИЦЫ"}
  ];
  const scr={
    main:{title:"ГЛАВНОЕ МЕНЮ",items:[
      {l:"ИГРАТЬ",t:"СЮЖЕТ",b:"КАМПАНИЯ",d:"Связная история побега: 666 дверей с ИИ-режиссёром.",m:"СЮЖЕТНЫЙ РЕЖИМ",next:"acts"},
      {l:"ТРЕНИРОВКИ И МОДУЛИ",t:"МОДУЛИ",b:"ЛАБОРАТОРИЯ",d:"Нейро-тренажёры и психопат-режимы.",m:"ТРЕНАЖЁРЫ",next:"train"},
      {l:"ДОСЬЕ И СЕЙФ",t:"ПРОФИЛЬ",b:"ЛИЧНОЕ ДЕЛО",d:"9 ядер психики и сохранения.",m:"JSON / TXT",next:"dossier"},
      {l:"НАСТРОЙКИ",t:"СИСТЕМА",b:"КОНФИГУРАЦИЯ",d:"Звук, 40 Гц гамма-ритм и панель.",m:"НАСТРОЙКИ",next:"settings"}
    ]},
    acts:{title:"ВЫБОР АКТА",items:[
      {l:"АКТ I: КАРАНТИН",t:"ДВЕРИ 001–150",b:"ГЛАВА 1",d:"Начало побега из изолятора Блока А.",m:"НОРМАЛЬНАЯ",act:()=>enter(true)},
      {l:"АКТ II: РАСПАД",t:"ДВЕРИ 151–400",b:"ГЛАВА 2",d:"Архив камер и карантинный медблок.",m:"ВЫСОКАЯ",act:()=>enter(true)},
      {l:"АКТ III: 11-Е ИЗМЕРЕНИЕ",t:"ДВЕРИ 401–666",p:1,b:"ГЛАВА 3",d:"Финальный штурм ядра.",m:"КОШМАР",act:()=>enter(true)},
      {l:"← НАЗАД",t:"ESC",b:"ВОЗВРАТ",d:"В главное меню.",m:"",next:"main"}
    ]},
    train:{title:"ВЫБЕРИТЕ МОДУЛЬ",items:[...mods.map(x=>({l:x.l,t:x.t,p:x.p,b:x.b,d:x.d,m:x.m,act:()=>enter(false,"НЕЙРО-ТРЕНАЖ",x.k)})),{l:"← НАЗАД",t:"ESC",b:"ВОЗВРАТ",d:"В главное меню.",m:"",next:"main"}]},
    dossier:{title:"ДОСЬЕ И СЕЙФ",items:[{l:"ОТКРЫТЬ ДОСЬЕ",t:"СЕЙФ",b:"ПРОФИЛЬ",d:"Показатели и инвентарь.",m:"ОТКРЫТЬ",act:()=>enter(false,"ДОСЬЕ")},{l:"← НАЗАД",t:"ESC",b:"ВОЗВРАТ",d:"В главное меню.",m:"",next:"main"}]},
    settings:{title:"НАСТРОЙКИ",items:[{l:"ПОКАЗАТЬ ВСЕ 50 КНОПОК",t:"DEBUG",b:"ПАНЕЛЬ v5.0",d:"Режим разработчика со всеми кнопками.",m:"DEBUG",act:()=>enter(false)},{l:"← НАЗАД",t:"ESC",b:"ВОЗВРАТ",d:"В главное меню.",m:"",next:"main"}]}
  };
  function card(it){document.getElementById("re7-c-badge").innerText=it.b||"";document.getElementById("re7-c-title").innerText=it.l;document.getElementById("re7-c-desc").innerText=it.d||"";document.getElementById("re7-c-meta").innerText=it.m||"";}
  function render(k){const s=scr[k];document.getElementById("re7-section-title").innerText=s.title;const list=document.getElementById("re7-list");list.innerHTML="";s.items.forEach((it,i)=>{const btn=document.createElement("button");btn.className="re7-item"+(it.p?" psycho":"");btn.innerHTML=`<span>${it.l}</span>${it.t?`<span class="re7-tag-mini">${it.t}</span>`:""}`;btn.onmouseenter=()=>{click(it.p?140:220,0.035,it.p?"sawtooth":"triangle");card(it);};btn.onclick=()=>{if(it.next){click(170,0.05);render(it.next);}else if(it.act)it.act();};list.appendChild(btn);if(i===0)card(it);});}
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.getElementById("re7-overlay").style.display==="none")re7OpenMenu();});
  render("main");

(function(){
  const FULL26_RE7 = [
    { l:'00. 17 ВИДОВ МЫШЛЕНИЯ', t:'ИИ-ДУЭЛИ', b:'МОДУЛЬ 00', d:'17 моделей мышления, Эло, Суфлёр, Голосовой ввод и Осада Боссов.', m:'МАКСИМАЛЬНАЯ', act:()=>location.href='modes17_arena.html' },
    { l:'00-Б. КОГНИТИВНАЯ КАМПАНИЯ', t:'СЮЖЕТ 999 IQ', b:'МОДУЛЬ 00-Б', d:'Логические и переговорные кризисы с лимитом в 5 ходов.', m:'ВЫСОКАЯ', act:()=>location.href='story_acts.html' },
    { l:'01. СТРУП-КОНФЛИКТ', t:'ПСИХО-СТРЕСС', b:'МОДУЛЬ 01', d:'Подавление автоматизмов коры при конфликте цвета, слова и рамки.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/stroop_trainer.html' },
    { l:'02. ДВОЙНОЙ N-BACK', t:'ПАМЯТЬ', b:'МОДУЛЬ 02', d:'Расширение рабочей памяти до 5 параллельных потоков одновременно.', m:'КРИТИЧЕСКАЯ', act:()=>location.href='neuro_apps/nback_trainer.html' },
    { l:'03. РЕАКТОР АССОЦИАЦИЙ', t:'ПЕРЕГОВОРЫ', b:'МОДУЛЬ 03', d:'Реальные переписки, Шахматная вилка и живой американский английский.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/associations_reactor_24.html' },
    { l:'04. ЛИЧНАЯ АКАДЕМИЯ', t:'ЭРУДИЦИЯ', b:'МОДУЛЬ 04', d:'5 приёмов переговоров, рентген цифр, 50 видов мышления и Дворец памяти.', m:'СРЕДНЯЯ', act:()=>location.href='neuro_apps/personal_academy_23.html' },
    { l:'05. ТРЕНАЖЁР ПОЛИМАТА', t:'СКОРОСТЬ УМА', b:'МОДУЛЬ 05', d:'Силлогизмы, счёт сквозь информационный шум и матричные аномалии.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/polymath_trainer_11d.html' },
    { l:'06. СИМУЛЯТОР ПЕРЕГОВОРОВ', t:'ПСИХОЛОГИЯ', b:'МОДУЛЬ 06', d:'Живой полиграф собеседника: пульс, доверие, сопротивление и скрытые мысли.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/negotiation_sim.html' },
    { l:'07. ДВОРЕЦ ПАМЯТИ PRO', t:'МНЕМОТЕХНИКА', b:'МОДУЛЬ 07', d:'Пространственная матрица координат, слов и числовых кодов на время.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/memory_palace_pro.html' },
    { l:'08. ДОСКА ШЕРЛОКА', t:'ДЕДУКЦИЯ', b:'МОДУЛЬ 08', d:'Вскрытие лжи в алиби подозреваемых по сопоставлению улик.', m:'СРЕДНЯЯ', act:()=>location.href='neuro_apps/sherlock_board.html' },
    { l:'09. СКОРОЧТЕНИЕ RSVP', t:'ЧТЕНИЕ', b:'МОДУЛЬ 09', d:'Подача слов и смысловых блоков до 1500 слов/мин с проверкой понимания.', m:'СРЕДНЯЯ', act:()=>location.href='neuro_apps/speed_reading_rsvp.html' },
    { l:'10. ЦЕПНЫЕ ЗАГАДКИ', t:'СЛЕПАЯ ПАМЯТЬ', b:'МОДУЛЬ 10', d:'Синтез ответов и числовых весов в единую цепочку без подсказок.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/chain_riddles.html' },
    { l:'11. ТРИ ПУТИ', t:'КРЕАТИВНОСТЬ', b:'МОДУЛЬ 11', d:'Поиск 3 принципиально разных выходов из кризиса за 40 секунд.', m:'СРЕДНЯЯ', act:()=>location.href='neuro_apps/three_ways_trainer.html' },
    { l:'12. АУДИТ ЛОВУШЕК', t:'КРИТИКА', b:'МОДУЛЬ 12', d:'Диагностика когнитивных ошибок (ошибка выжившего, невозвратные затраты).', m:'СРЕДНЯЯ', act:()=>location.href='neuro_apps/audit_trainer.html' },
    { l:'13. ЛАБОРАТОРИЯ НАУК', t:'РАСЧЁТ', b:'МОДУЛЬ 13', d:'Устный счёт, проценты, алгебра и законы физики в реальной жизни.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/math_physics_lab.html' },
    { l:'14. ГОЛОСОВОЙ РЕФЛЕКС', t:'РЕЧЬ ВЖИВУЮ', b:'МОДУЛЬ 14', d:'Тренировка ответов вслух с микрофона без слов-паразитов и полевые миссии.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/voice_life_trainer.html' },
    { l:'15. НЕЙРО-ГРАФИК', t:'АНАЛИТИКА', b:'МОДУЛЬ 15', d:'График роста индекса S-IQ за 30 дней и активация множителя ×2.', m:'БАЗОВАЯ', act:()=>location.href='neuro_apps/neuro_chart.html' },
    { l:'16. МИКРО-ЛИЦА', t:'ДЕТЕКЦИЯ ЛЖИ', b:'МОДУЛЬ 16', d:'Чтение скрытых эмоций обмана (презрение, страх, фальшивая улыбка).', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/microexpressions_lab.html' },
    { l:'17. ЭКЗАМЕН СИНГУЛЯРНОСТИ', t:'КОНЦЕНТРАЦИЯ', b:'МОДУЛЬ 17', d:'Таблицы Шульте 5×5, матрицы Равена и детектор микро-срывов кликов.', m:'КРИТИЧЕСКАЯ', act:()=>location.href='neuro_apps/singularity_trainer.html' },
    { l:'18. 10-Е ИЗМЕРЕНИЕ', t:'ПСИХОПАТ', b:'МОДУЛЬ 18', p:'psycho', d:'Нелинейные парадоксы хаоса и вращающийся 4D-Тессеракт.', m:'КРИТИЧЕСКАЯ', act:()=>location.href='neuro_apps/dimension_10_singularity.html' },
    { l:'19. АНТИ-СКАМ ЩИТ', t:'ЗАЩИТА', b:'МОДУЛЬ 19', d:'Поиск вирусов, финансовых ловушек и приёмов социальной инженерии.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/cyber_scam_lab.html' },
    { l:'20. ЭНЦИКЛОПЕДИЯ 999 IQ', t:'БАЗА ЗНАНИЙ', b:'МОДУЛЬ 20', d:'Справочник законов психологии, логики и науки со сдачей зачёта.', m:'СРЕДНЯЯ', act:()=>location.href='neuro_apps/encyclopedia_999.html' },
    { l:'21. ВНЕ МАТРИЦЫ', t:'ПСИХОПАТ', b:'МОДУЛЬ 21', p:'psycho', d:'Чтение зеркального текста, парадоксы и 1000 нейрохаков дня.', m:'КРИТИЧЕСКАЯ', act:()=>location.href='neuro_apps/reality_glitch_999.html' },
    { l:'22. МЕГА-СИНТЕЗ', t:'МУЛЬТИПОТОК', b:'МОДУЛЬ 22', d:'Одновременный расчёт сделок и удержание символов из прошлого хода.', m:'КРИТИЧЕСКАЯ', act:()=>location.href='neuro_apps/mega_synthesis.html' },
    { l:'23. КОНСТРУКТОР КВЕСТОВ', t:'СЦЕНАРИИ', b:'МОДУЛЬ 23', d:'Генерация и создание своих ветвящихся психологических сценариев.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/story_builder.html' },
    { l:'24. ТОП-15 МОДЕЛЕЙ', t:'МЫШЛЕНИЕ', b:'МОДУЛЬ 24', d:'Бритва Хэнлона, Эффект Кобры, Премортем, Инверсия Якоби и Ставки Талеба.', m:'ВЫСОКАЯ', act:()=>location.href='neuro_apps/top15_singularity.html' },
    { l:'← НАЗАД', t:'ESC', b:'ВОЗВРАТ', d:'В главное меню.', m:'', next:'main' }
  ];
  if (typeof scr !== 'undefined' && scr.train) {
    scr.train.items = FULL26_RE7;
  }
  const lst = document.getElementById('re7-list');
  if (lst) {
    lst.style.maxHeight = '58vh';
    lst.style.overflowY = 'auto';
    lst.style.paddingRight = '6px';
  }
})();
})();
