if(!document.body.innerText.includes('ВЫБЕРИТЕ МОДУЛЬ') && !document.body.innerText.includes('СТРУП-КОНФЛИКТ')) { /* wait */ }
(function(){
  const ALL_APPS = [
    {n:'00. 🧠 17 ВИДОВ МЫШЛЕНИЯ (ПРОКАЧКА)', tag:'ЭВОЛЮЦИЯ', desc:'Реалистичная шкала развития от Слабого (2%) до Архитектора (100%) с дневным лимитом +2%/сутки.', act:()=>{const b=document.getElementById('v17-btn');if(b)b.click();}},
    {n:'01. СТРУП-КОНФЛИКТ OVERDRIVE', tag:'ПСИХО-СТРЕСС', url:'stroop_trainer.html', desc:'Подавление когнитивного конфликта при цветовой и смысловой перегрузке.'},
    {n:'02. ДВОЙНОЙ / 5-КАНАЛЬНЫЙ N-BACK', tag:'ПАМЯТЬ', url:'nback_trainer.html', desc:'Расширение рабочей памяти по 5 каналам одновременно (клетка, цифра, звук, цвет, смысл).'},
    {n:'03. РЕАКТОР АССОЦИАЦИЙ 24', tag:'ЛАТЕРАЛ', url:'associations_reactor_24.html', desc:'Тренировка мгновенных связей, переговоров и слога США.'},
    {n:'04. ЛИЧНАЯ АКАДЕМИЯ 23', tag:'ЛОГИКА', url:'personal_academy_23.html', desc:'Жёсткая проверка мышления без скидок и обучение через эффект Зейгарник.'},
    {n:'05. ПОЛИМАТ-ТРЕНАЖЁР 11D', tag:'СИНТЕЗ', url:'polymath_trainer_11d.html', desc:'Комбинированный режим: Струп + шум + устный счёт + логика.'},
    {n:'06. СИМУЛЯТОР ПЕРЕГОВОРОВ И ПОЛИГРАФ', tag:'ВЛИЯНИЕ', url:'negotiation_sim.html', desc:'Живой диалог на 6 ходов с детектором стресса и слепыми зонами.'},
    {n:'07. ДВОРЕЦ ПАМЯТИ PRO (10D)', tag:'МНЕМОНИКА', url:'memory_palace_pro.html', desc:'Загрузка многомерной матрицы образов за 10 секунд.'},
    {n:'08. ДОСКА ШЕРЛОКА (ДЕДУКЦИЯ)', tag:'ДЕДУКЦИЯ', url:'sherlock_board.html', desc:'Связывание улик, мотивов и скрытых противоречий.'},
    {n:'09. СКОРОЧТЕНИЕ RSVP (×5)', tag:'СКОРОСТЬ', url:'speed_reading_rsvp.html', desc:'Подача текста на сверхскорости с подавлением субвокализации.'},
    {n:'10. ЦЕПНЫЕ ЗАГАДКИ И ШЛЮЗЫ', tag:'ВЗЛОМ', url:'chain_riddles.html', desc:'Многошаговое декодирование и удержание буфера в уме.'},
    {n:'11. ТРИ ПУТИ (НЕЙРО-ГИБКОСТЬ)', tag:'ГИБКОСТЬ', url:'three_ways_trainer.html', desc:'Поиск трёх принципиально разных выходов из одного тупика.'},
    {n:'12. МЕТА-АУДИТ ОШИБОК', tag:'КОНТРОЛЬ', url:'audit_trainer.html', desc:'Выявление когнитивных искажений и эмоциональных крючков.'},
    {n:'13. ЛАБОРАТОРИЯ МАТЕМАТИКИ И ФИЗИКИ', tag:'ПЕРВЫЕ ПРИНЦИПЫ', url:'math_physics_lab.html', desc:'Решение задач через фундаментальные законы и расчёт.'},
    {n:'14. ГОЛОСОВОЙ ТРЕНЕР И ВЫЖИМКА', tag:'РЕЧЬ', url:'voice_life_trainer.html', desc:'Сжатие смысла за 6 секунд и тренировка уверенной подачи.'},
    {n:'15. НЕЙРО-ГРАФИК И БУСТ ×2', tag:'АНАЛИТИКА', url:'neuro_chart.html', desc:'Динамика прогресса за 30 дней и фиксация дневного результата.'},
    {n:'16. МИКРО-ЛИЦА (ДЕТЕКЦИЯ ЛЖИ)', tag:'ПРОФАЙЛИНГ', url:'microexpressions_lab.html', desc:'Распознавание скрытых эмоций по микровспышкам за доли секунды.'},
    {n:'17. СИНГУЛЯРНОСТЬ 9 999 999', tag:'ЭКЗАМЕН', url:'singularity_trainer.html', desc:'Комплексное испытание всех когнитивных ядер на пределе.'},
    {n:'18. 10-Е ИЗМЕРЕНИЕ', tag:'ХАОС', url:'dimension_10_singularity.html', desc:'Нелинейные парадоксы и выход за рамки стандартной логики.'},
    {n:'19. АНТИ-СКАМ ЩИТ', tag:'ЗАЩИТА', url:'cyber_scam_lab.html', desc:'8 законов защиты от социальной инженерии и манипуляций.'},
    {n:'20. ЭНЦИКЛОПЕДИЯ 999', tag:'БАЗА', url:'encyclopedia_999.html', desc:'Справочник по психологии, логике и научным моделям.'},
    {n:'21. ВНЕ МАТРИЦЫ (ЗЕРКАЛО 180°)', tag:'ИНВЕРСИЯ', url:'reality_glitch_999.html', desc:'Чтение и декодирование перевёрнутого и зеркального текста Да Винчи.'}
  ];

  // Поднимаем кнопку 17 мышлений поверх меню кассеты
  setInterval(()=>{
    const b=document.getElementById('v17-btn');
    if(b){b.style.zIndex='99999';b.style.top='42px';b.style.right='22px';}
    const m=document.getElementById('v17-mod');
    if(m)m.style.zIndex='100000';
  },400);

  // Расширяем список модулей в VHS-меню
  setInterval(()=>{
    const backBtn=[...document.querySelectorAll('button,div')].find(el=>el.innerText&&el.innerText.trim().startsWith('← НАЗАД')&&el.parentElement);
    if(backBtn&&!document.getElementById('full-21-injected')){
      const box=backBtn.parentElement;
      box.id='full-21-injected';
      box.style.maxHeight='68vh';
      box.style.overflowY='auto';
      box.style.paddingRight='6px';
      const tpl=box.children[0]?box.children[0].cloneNode(true):null;
      box.innerHTML='';
      ALL_APPS.forEach(app=>{
        const row=document.createElement('div');
        row.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:11px 14px;margin-bottom:6px;background:#0a0a0d;border:1px solid #3f1d24;cursor:pointer;color:#e5e7eb;font-family:Consolas,monospace;font-size:13px;';
        row.innerHTML=`<span>${app.n}</span><span style="border:1px solid #7f1d1d;color:#ef4444;padding:2px 7px;font-size:10px;">${app.tag}</span>`;
        row.onmouseenter=()=>{row.style.borderColor='#ef4444';row.style.background='#180c10';};
        row.onmouseleave=()=>{row.style.borderColor='#3f1d24';row.style.background='#0a0a0d';};
        row.onclick=()=>{
          if(app.act)return app.act();
          if(typeof openInnerApp==='function')return openInnerApp(app.url,app.n);
          window.open(app.url,'_blank');
        };
        box.appendChild(row);
      });
      box.appendChild(backBtn);
    }
  },350);
})();

