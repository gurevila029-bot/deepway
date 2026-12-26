(function(){
const ALL17 = new Array(
  {n:"1. Аналитическое",desc:"Разбить задачу на части и найти слабую точку.",keys:new Array("разби","част","чек","поток","цифр","причин","анализ","детал")},
  {n:"2. Критическое",desc:"Проверить факты, найти ложь и скрытые риски.",keys:new Array("провер","факт","риск","документ","обман","доказ","сомн","лож")},
  {n:"3. Системное",desc:"Увидеть связь между всеми отделами и элементами.",keys:new Array("связ","систем","цепоч","горлыш","влия","сосед","отдел","последств")},
  {n:"4. Стратегическое",desc:"Спланировать на 5–10 ходов вперёд ради главной цели.",keys:new Array("вперед","год","цел","стратег","долгосроч","шаг","будущ","план")},
  {n:"5. Тактическое",desc:"Сделать самый точный ход прямо сейчас.",keys:new Array("сейчас","быстр","срок","конкрет","предлож","ход","шаг","вечер")},
  {n:"6. Латеральное",desc:"Обойти тупик нестандартно, сменив рамку задачи.",keys:new Array("нестандарт","обойт","зеркал","иначе","друго","рамк","хитр","смен")},
  {n:"7. Дивергентное",desc:"Придумать много разных вариантов и каналов.",keys:new Array("много","вариант","иде","канал","список","десят","разн","способ")},
  {n:"8. Конвергентное",desc:"Отсечь лишнее и оставить одно главное решение.",keys:new Array("отсеч","одно","главн","лишн","убра","выбра","идеал","остав")},
  {n:"9. Дедуктивное",desc:"Сделать точный вывод из общего правила.",keys:new Array("правил","вывод","закон","значит","следоват","общ","услов","логик")},
  {n:"10. Индуктивное",desc:"Найти закономерность по повторяющимся случаям.",keys:new Array("закономер","повтор","замет","статист","опыт","наблюд","тенденц","случа")},
  {n:"11. Абстрактное",desc:"Увидеть общую схему или модель без лишних деталей.",keys:new Array("схем","модел","обще","похож","суть","принцип","структур","формул")},
  {n:"12. Предметно-действенное",desc:"Проверить руками на реальном объекте или тесте.",keys:new Array("рук","живу","провер","тест","реальн","попроб","сдела","практик")},
  {n:"13. Алгоритмическое",desc:"Составить пошаговую инструкцию «если → то».",keys:new Array("шаг","инструкц","чек","поряд","если","алгоритм","список","этап")},
  {n:"14. Ассоциативное",desc:"Связать идеи через яркий образ или сравнение.",keys:new Array("образ","связ","сравн","похож","ассоциац","картин","ярк","пример")},
  {n:"15. Интуитивное",desc:"Опереться на внутренний опыт и чуйку, но перепроверить.",keys:new Array("опыт","чуйк","интуиц","сигнал","почувств","уточн","внутрен","насмотрен")},
  {n:"16. Рефлексивное",desc:"Посмотреть на свои ошибки и эмоции со стороны.",keys:new Array("сторон","ошиб","эмоц","пауз","подум","анализ","почему","себ")},
  {n:"17. Диалектическое",desc:"Объединить две крайности в новое сильное решение.",keys:new Array("объедин","оба","скорост","точност","баланс","совмест","крайност","фильтр")}
);
const CASES = new Array(
  {t:"У вас небольшой онлайн-сервис. Конкуренты снизили цены в 2 раза, а клиенты начали уходить и просить скидку.",ex:"Например, через Латеральное или Стратегическое: не снижать цену в минус, а дать быстрый результат за 1 день и гарантию возврата, отсекая тех, кто ищет только дешёвку."},
  {t:"В команде накопилось 25 мелких задач, сроки горят, все суетятся, но главный продукт стоит на месте.",ex:"Например, через Конвергентное + Системное: отсечь 20 второстепенных задач, найти главное узкое горлышко и бросить все силы на 1 ключевой узел."},
  {t:"Партнёр или клиент на словах соглашается на сделку, но третью неделю тянет время и придумывает отговорки.",ex:"Например, через Критическое + Тактическое: проверить скрытую причину сомнений, задать прямой вопрос о сроках и поставить чёткую границу до завтрашнего вечера."},
  {t:"Нужно за 7 дней освоить совершенно новый сложный навык с нуля и применить его в реальном деле.",ex:"Например, через Аналитическое + Алгоритмическое: разбить навык на 3 базовых блока (20% правил), составить пошаговый план на каждый день и сразу проверять на практике."}
);
function fuzzyHit(word, key){
  if(word.includes(key)||key.includes(word))return true;
  if(Math.abs(word.length-key.length)>2)return false;
  let diff=0;const len=Math.min(word.length,key.length);
  for(let i=0;i<len;i++)if(word.charAt(i)!==key.charAt(i))diff++;
  return diff<=2 && len>=4;
}
function mountArena17(){
  Array.from(document.querySelectorAll("div")).forEach(el=>{if((el.id||"").startsWith("arena17-")&&el.id!=="arena17-free-811")el.remove();});
  if(document.getElementById("arena17-free-811"))return;
  const trg=Array.from(document.querySelectorAll("div")).find(el=>(el.innerText||"").includes("КРИВАЯ НЕОБРАТИМОГО")&&el.offsetHeight>80&&el.offsetHeight<400);
  const host=trg?trg.parentNode:document.body;
  let cIdx=0,selIdx=0;
  const hud=document.createElement("div");hud.id="arena17-free-811";
  hud.style.cssText="max-width:880px;margin:14px auto;background:linear-gradient(155deg,#071124,#030814);border:1.5px solid #38bdf8;border-radius:20px;padding:20px;color:#f8fafc;box-shadow:0 14px 40px rgba(0,0,0,0.6)";
  function render(){
    const cs=CASES.at(cIdx%CASES.length);
    const lens=ALL17.at(selIdx);
    hud.innerHTML="";
    const top=document.createElement("div");top.style.cssText="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px";
    top.innerHTML="<span style=font-size:12px;font-weight:900;color:#fde047;letter-spacing:0.8px>🔮 АРЕНА 17 ВИДОВ МЫШЛЕНИЯ • СВОБОДНЫЙ РАЗБОР (БЕЗ ТАЙМЕРА)</span><span style=font-size:11.5px;color:#34d399;font-weight:800>СИТУАЦИЯ "+(cIdx+1)+" из "+CASES.length+"</span>";
    const qBox=document.createElement("div");qBox.style.cssText="background:#040a17;border:1px solid #1e3a5f;border-radius:14px;padding:15px;margin-bottom:12px";
    qBox.innerHTML="<div style=font-size:11px;font-weight:900;color:#38bdf8;margin-bottom:5px>📋 СИТУАЦИЯ ДЛЯ РЕШЕНИЯ:</div><div style=font-size:15.5px;font-weight:800;line-height:1.5;color:#fff>"+cs.t+"</div>";
    const pickLbl=document.createElement("div");pickLbl.style.cssText="font-size:11.5px;font-weight:900;color:#cbd5e1;margin-bottom:7px";
    pickLbl.innerText="1. Выбери сам, каким видом мышления будешь решать (нажми на любой из 17):";
    const grid=document.createElement("div");grid.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px";
    ALL17.forEach((x,i)=>{
      const b=document.createElement("button");b.type="button";
      const act=i===selIdx;
      b.style.cssText="padding:5px 10px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;border:1px solid "+(act?"#fde047":"#1e293b")+";background:"+(act?"rgba(253,224,71,0.18)":"#040a17")+";color:"+(act?"#fde047":"#94a3b8");
      b.innerText=x.n;
      b.onclick=()=>{selIdx=i;render();};
      grid.appendChild(b);
    });
    const descBox=document.createElement("div");descBox.style.cssText="background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.35);border-radius:10px;padding:9px 13px;font-size:12.5px;color:#7dd3fc;margin-bottom:10px";
    descBox.innerHTML="💡 <b>Выбрано: "+lens.n+"</b> — "+lens.desc;
    const ta=document.createElement("textarea");ta.rows=3;ta.placeholder="2. Напиши своими словами, как ты решишь эту задачу (опечатки не страшны — система поймёт смысл)...";
    ta.style.cssText="width:100%;background:#040a17;border:1.5px solid #38bdf8;color:#fff;padding:12px;border-radius:12px;font-size:14px;outline:none;margin-bottom:10px;resize:vertical";
    const act=document.createElement("div");act.style.cssText="display:flex;gap:8px;flex-wrap:wrap";
    const evalBtn=document.createElement("button");evalBtn.type="button";evalBtn.style.cssText="background:linear-gradient(90deg,#38bdf8,#34d399);border:none;color:#020612;padding:10px 18px;border-radius:10px;font-size:13px;font-weight:900;cursor:pointer";evalBtn.innerText="⚡ Проверить моё решение";
    const nxBtn=document.createElement("button");nxBtn.type="button";nxBtn.style.cssText="background:#0f172a;border:1px solid #334155;color:#cbd5e1;padding:10px 14px;border-radius:10px;font-size:12.5px;font-weight:800;cursor:pointer";nxBtn.innerText="Следующая задача ▶";
    act.append(evalBtn,nxBtn);
    const fb=document.createElement("div");fb.style.cssText="display:none;margin-top:12px;background:#0b172d;border:1px solid #34d399;border-radius:12px;padding:13px;font-size:13px;line-height:1.55";
    nxBtn.onclick=()=>{cIdx++;render();};
    evalBtn.onclick=()=>{
      const raw=(ta.value||"").toLowerCase().replace(/[^a-zа-яё0-9\s]/g," ").trim();
      const words=raw.split(/\s+/).filter(w=>w.length>=3);
      if(words.length<3){fb.style.display="block";fb.style.borderColor="#fb7185";fb.innerHTML="<b style=color:#fb7185>Напиши хотя бы одну полную мысль (3–5 слов), чтобы система оценила ход.</b>";return;}
      let hits=0;
      lens.keys.forEach(k=>{if(words.some(w=>fuzzyHit(w,k)))hits++;});
      const score=Math.min(100,Math.round(45+words.length*3+hits*16));
      const rp=score>=75?25:15;
      const prevRp=Number(localStorage.getItem("omega_earned_rp")||0);localStorage.setItem("omega_earned_rp",prevRp+rp);
      if(window.gainModuleMastery)window.gainModuleMastery("arena17",true,"Арена 17 Мышлений");
      fb.style.display="block";fb.style.borderColor="#34d399";
      fb.innerHTML="<div style=color:#34d399;font-weight:900;margin-bottom:5px>✔ Смысл распознан! Сила хода через «"+lens.n+"»: "+score+"% (+"+rp+" RP)</div><div style=color:#cbd5e1>"+(hits>0?"Отлично: ты точно попал в логику выбранного мышления (распознано "+hits+" смысловых опоры).":"Хороший практический ход! Чтобы усилить именно «"+lens.n+"», сделай ещё больший упор на: "+lens.desc.toLowerCase())+"</div><div style=color:#fde047;margin-top:6px><b>🧭 Ориентир 9999 IQ:</b> "+cs.ex+"</div>";
    };
    hud.append(top,qBox,pickLbl,grid,descBox,ta,act,fb);
  }
  render();if(trg)host.insertBefore(hud,trg);else host.appendChild(hud);
}
setInterval(mountArena17, 1500);

})();