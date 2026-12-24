window.MODES_17_DATA = [
  {id:'lat',n:'1. Латеральный взлом',q:'Надзиратель требует пароль, которого у тебя нет. Как сломать шаблон?',a:'Спросить: «Какой протокол ты нарушишь, оставив меня в заражённом отсеке?»',b:'Оправдываться и просить поверить'},
  {id:'sys',n:'2. Системный синтез',q:'Свет мигает каждые 40 сек, замок щёлкает при скачке. Вывод?',a:'Дёрнуть гермодверь в момент перезагрузки реле',b:'Бить стекло двери стулом'},
  {id:'ded',n:'3. Дедукция Шерлока',q:'Надзиратель говорит, что никого не было 14 ч, но на терминале свежий отчёт.',a:'Он лжёт или шлюзом управляют удалённо прямо сейчас',b:'Терминал сломался сам'},
  {id:'inv',n:'4. Инверсия',q:'Что гарантированно провалит допрос у манипулятора?',a:'Эмоциональная защита, спешка и попытки оправдаться',b:'Паузы и короткие вопросы «Как?»'},
  {id:'cld',n:'5. Холодный расчёт',q:'Враг кричит, что осталось 10 сек до пуска газа. Первый шаг?',a:'Замедлить дыхание и проверить реальные признаки газа',b:'Сразу согласиться на все условия'},
  {id:'gam',n:'6. Теория игр (2-й ход)',q:'Если раскрыть Надзирателю, что ты нашёл код 0451, что он сделает?',a:'Сменит код удалённо — вводить нужно молча, отвлекая его',b:'Сразу радостно откроет дверь'},
  {id:'met',n:'7. Мета-позиция',q:'Враг ставит выбор: «Либо признаёшь вину, либо ты предатель».',a:'Вскрыть ложную дилемму и уход от сути вопроса',b:'Выбрать меньшее из двух зол'},
  {id:'fbi',n:'8. Эмпатия ФБР',q:'Надзиратель боится наказания Архитектора за открытие шлюза.',a:'Ярлык: «Похоже, ты боишься, что вину за прорыв повесят на тебя»',b:'Назвать его трусом'},
  {id:'sof',n:'9. Рентген софизмов',q:'«Все, кто сомневается в протоколе, уже заражены». Что это?',a:'Порочный круг / отравление источника',b:'Честный статистический факт'},
  {id:'frt',n:'10. Первые принципы',q:'Что физически удерживает электромагнитную гермодверь?',a:'Подача 24В на катушку замка',b:'Авторитет Надзирателя'},
  {id:'bay',n:'11. Байес (Обновление)',q:'В отчёте «1 выживший», но в соседнем посту тёплая кружка.',a:'Пересчитать вероятность: в секторе есть второй человек',b:'Игнорировать кружку'},
  {id:'occ',n:'12. Бритва Оккама',q:'Микрофон в шлюзе шипит и прерывается. Простейшая причина?',a:'Окисленный контакт или наводка кабеля',b:'Шифр параллельной реальности'},
  {id:'neg',n:'13. Негативная визуализация',q:'Зачем заранее продумать провал взлома шлюза?',a:'Подготовить запасной отход и убрать панику при тревоге',b:'Чтобы заранее сдаться'},
  {id:'mem',n:'14. Дворец памяти',q:'Как запомнить код 04-51-89 за 3 секунды без записи?',a:'Привязать образы цифр к 3 точкам камеры (дверь, лампа, стол)',b:'Повторить про себя без образов'},
  {id:'sni',n:'15. Снайперская сжатость',q:'Какой ответ сильнее при давлении?',a:'«Назови условие открытия шлюза. Сейчас.»',b:'«Ну я вообще-то не хотел нарушать...»'},
  {id:'par',n:'16. Суперпозиция',q:'Голос в динамике может быть союзником или ловушкой ИИ.',a:'Проверять каждый его совет контрольным вопросом',b:'Сразу полностью довериться'},
  {id:'arc',n:'17. Архитектура реальности',q:'Как перехватить сценарий допроса Надзирателя?',a:'«Я проверяю готовность сектора к утечке. Доложи по форме»',b:'Молча ждать его вопросов'}
];
(function(){
  const K='abyss_17_real_v2', td=new Date().toISOString().slice(0,10);
  let st=JSON.parse(localStorage.getItem(K)||'{"sk":{},"dl":{},"days":1,"ld":""}');
  if(st.ld&&st.ld!==td)st.days++; st.ld=td; if(!st.dl[td])st.dl[td]={};
  window.MODES_17_DATA.forEach(m=>{if(typeof st.sk[m.id]!=='number')st.sk[m.id]=2.0});
  const rk=p=>p<15?['СЛАБЫЙ','#9ca3af']:p<30?['УЧЕНИК','#60a5fa']:p<48?['ПРАКТИК','#34d399']:p<60?['ТАКТИК (1 МЕС)','#fbbf24']:p<80?['СТРАТЕГ','#f97316']:p<95?['МАСТЕР ЯДЕР','#ec4899']:['АРХИТЕКТОР','#ef4444'];
  const gain=p=>p<20?1.4:p<35?0.9:p<50?0.55:p<65?0.25:p<80?0.12:0.05;
  const avg=()=>Number((Object.values(st.sk).reduce((a,b)=>a+b,0)/17).toFixed(1));
  function save(){localStorage.setItem(K,JSON.stringify(st));if(window.GameBrainMemory){window.GameBrainMemory.data.thinkingAvg=avg();window.GameBrainMemory.data.thinkingRank=rk(avg())[0];}}
  const css=document.createElement('style');
  css.textContent='#v17-btn{position:fixed;top:8px;right:14px;z-index:999;background:#140c10;border:1px solid #ef4444;color:#fff;padding:6px 11px;font:800 11px Consolas;cursor:pointer}#v17-mod{display:none;position:fixed;inset:0;background:rgba(4,4,6,.96);z-index:1200;padding:18px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas}#v17-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:10px;margin-top:12px}.v17-c{background:#0d0c11;border:1px solid #3f1d24;border-left:4px solid #ef4444;padding:10px}.v17-b{height:7px;background:#1c1917;margin:6px 0}.v17-f{height:100%;background:#ef4444}';
  document.head.appendChild(css);
  const btn=document.createElement('button');btn.id='v17-btn';document.body.appendChild(btn);
  const mod=document.createElement('div');mod.id='v17-mod';
  mod.innerHTML='<div style="max-width:1280px;margin:0 auto"><div style="display:flex;justify-content:space-between;border-bottom:1px solid #7f1d1d;padding-bottom:8px"><div><b style="color:#ef4444;font-size:16px">17 ВИДОВ МЫШЛЕНИЯ // РЕАЛИСТИЧНАЯ ШКАЛА</b><div id="v17-sum" style="font-size:12px;margin-top:3px"></div></div><button onclick="document.getElementById(\'v17-mod\').style.display=\'none\'" style="background:#7f1d1d;color:#fff;border:1px solid #ef4444;padding:5px 12px;cursor:pointer">✕ ЗАКРЫТЬ</button></div><div id="v17-dr" style="display:none;background:#160b10;border:1px solid #ef4444;padding:12px;margin-top:10px"></div><div id="v17-g"></div></div>';
  document.body.appendChild(mod);
  function draw(){
    const a=avg(),[rn,cl]=rk(a);
    btn.innerHTML=`🧠 17 МЫШЛЕНИЙ: <span style="color:${cl}">${rn} (${a}%)</span>`;
    document.getElementById('v17-sum').innerHTML=`СРЕДНИЙ УРОВЕНЬ: <b style="color:${cl}">${a}% — ${rn}</b> | День практики: ${st.days} (За 30 дней ≈ 48–52%, Архитектор 95%+ ≈ 1 год)`;
    const g=document.getElementById('v17-g');g.innerHTML='';
    window.MODES_17_DATA.forEach(m=>{
      const v=st.sk[m.id],[mr,mc]=rk(v),sp=gain(v),c=document.createElement('div');c.className='v17-c';
      c.innerHTML=`<div style="display:flex;justify-content:space-between;font-size:12px"><b>${m.n}</b><b style="color:${mc}">${v.toFixed(1)}%</b></div><div class="v17-b"><div class="v17-f" style="width:${v}%"></div></div><div style="display:flex;justify-content:space-between;font-size:10px"><span style="color:${mc}">${mr}</span><button style="background:#1a0f14;color:#fff;border:1px solid #ef4444;padding:3px 7px;cursor:pointer">⚡ КЕЙС (+${sp}%)</button></div>`;
      c.querySelector('button').onclick=()=>{
        const dr=document.getElementById('v17-dr'),gt=st.dl[td][m.id]||0;dr.style.display='block';
        » ИСЧЕРПАН.</b> Мозгу нужен сон (кривая Эббингауза).`;return;}
        const flip=Math.random()>.5;
        dr.innerHTML=`<div style="color:#ef4444;font-size:11px;font-weight:800">КЕЙС: ${m.n} (Сегодня: ${gt.toFixed(1)}% / 2.0%)</div><div style="margin:6px 0;font-weight:700">${m.q}</div><button id="o1" style="display:block;width:100%;text-align:left;margin:4px 0;padding:6px;background:#120c10;color:#fff;border:1px solid #57534e;cursor:pointer">➤ ${flip?m.a:m.b}</button><button id="o2" style="display:block;width:100%;text-align:left;margin:4px 0;padding:6px;background:#120c10;color:#fff;border:1px solid #57534e;cursor:pointer">➤ ${flip?m.b:m.a}</button>`;
        const ans=ok=>{if(ok){const s=gain(st.sk[m.id]);st.sk[m.id]=Number(Math.min(100,st.sk[m.id]+s).toFixed(2));st.dl[td][m.id]=Number((gt+s).toFixed(2));dr.innerHTML=`<b style="color:#34d399">✔ ВЕРНО! +${s}% (Итого: ${st.sk[m.id]}%)</b>`;}else{st.sk[m.id]=Number(Math.max(0,st.sk[m.id]-0.2).toFixed(2));dr.innerHTML=`<b style="color:#ef4444">✘ ОШИБКА! Откат -0.2% (Итого: ${st.sk[m.id]}%)</b>`;}save();draw();};
        document.getElementById('o1').onclick=()=>ans(flip);
        document.getElementById('o2').onclick=()=>ans(!flip);
      };
      g.appendChild(c);
    });
  }
  btn.onclick=()=>{draw();mod.style.display='block'};
  save();draw();
})();

