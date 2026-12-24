(function(){
  const RANKS=[
    [130,'УРОВЕНЬ I: НАБЛЮДАТЕЛЬ','Базовый анализ ситуаций и поиск логических связей.','#94a3b8'],
    [180,'УРОВЕНЬ II: АНАЛИТИК','Отсечение лишних эмоций и контроль базовых рамок.','#38bdf8'],
    [260,'УРОВЕНЬ III: ТАКТИК','Точный расчёт на 2 хода вперёд и вскрытие противоречий.','#34d399'],
    [380,'УРОВЕНЬ IV: СТРАТЕГ','Управление динамикой диалога и перехват инициативы.','#fbbf24'],
    [520,'УРОВЕНЬ V: МЕНТАЛИСТ','Чтение скрытых мотивов и бескомпромиссная точность речи.','#f97316'],
    [700,'УРОВЕНЬ VI: ГРОССМЕЙСТЕР','Безупречная логика под любым давлением времени.','#ec4899'],
    [880,'УРОВЕНЬ VII: ТЕХНОКРАТ РАЗУМА','Абсолютное хладнокровие и синтез всех 17 моделей мышления.','#a855f7'],
    [999,'УРОВЕНЬ VIII: АРХИТЕКТОР 999 IQ','Высший когнитивный ранг. Полное владение всеми инструментами.','#ef4444']
  ];

  let sortMode='weak';

  window.openPsychoRank66=function(){
    let m=document.getElementById('modal-psycho-66');
    if(!m){m=document.createElement('div');m.id='modal-psycho-66';m.style.cssText='position:fixed;inset:0;background:rgba(4,5,8,0.97);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas,sans-serif';document.body.appendChild(m);}

    const h=window.calcHarmonicIQ63?window.calcHarmonicIQ63():{iq:118,harmonicPct:'2.00',avgElo:1000,dueCount:17};
    const db=JSON.parse(localStorage.getItem('abyss_math_core_v63')||'{"elo":{},"sm2":{}}');
    const stSk=JSON.parse(localStorage.getItem('abyss_17_real_v2')||'{"sk":{}}').sk||{};
    const bugs=JSON.parse(localStorage.getItem('abyss_bug_stats_v1')||'{}');
    const coldBlood=Math.max(15,Math.min(100,Math.round(100-Object.values(bugs).reduce((a,b)=>a+b,0)*3+JSON.parse(localStorage.getItem('abyss_golden_book_v1')||'[]').length*2)));
    const bookLen=JSON.parse(localStorage.getItem('abyss_golden_book_v1')||'[]').length,bestSurv=localStorage.getItem('abyss_survival_best_v1')||'0';
    const rank=RANKS.find(r=>h.iq<=r[0])||RANKS[RANKS.length-1],nextRank=RANKS[Math.min(RANKS.length-1,RANKS.indexOf(rank)+1)];
    const progToNext=rank===nextRank?100:Math.min(100,Math.max(5,Math.round(((h.iq-(rank[0]-100))/(nextRank[0]-(rank[0]-100)))*100)));

    let list=[...(window.M17||[])].map(item=>{
      const elo=db.elo[item[0]]||1000,pct=typeof stSk[item[0]]==='number'?stSk[item[0]]:2.0,sm=db.sm2[item[0]],isDue=!sm||sm.nextDue<=Date.now();
      return {raw:item,elo,pct,isDue};
    });
    if(sortMode==='weak')list.sort((a,b)=>a.elo-b.elo||a.pct-b.pct);
    else if(sortMode==='strong')list.sort((a,b)=>b.elo-a.elo||b.pct-a.pct);
    else if(sortMode==='due')list=list.filter(x=>x.isDue);

    const rows=list.map(x=>`<div onclick="document.getElementById('modal-psycho-66').style.display='none';if(window.openM)window.openM(window.M17.find(m=>m[0]==='${x.raw[0]}'))" style="display:grid;grid-template-columns:1.9fr 0.7fr 0.7fr 1fr;padding:9px 12px;border-bottom:1px solid #18181b;font-size:12.5px;align-items:center;cursor:pointer;transition:background 0.15s" onmouseover="this.style.background='#14151f'" onmouseout="this.style.background='transparent'">
      <span style="color:#f4f4f5;font-weight:600">${x.raw[1]}</span>
      <span style="color:#fbbf24;font-weight:800;font-family:Consolas">ELO ${x.elo}</span>
      <span style="color:#34d399;font-family:Consolas">${x.pct.toFixed(1)}%</span>
      <span style="color:${x.isDue?'#f87171':'#4ade80'};font-size:11px;font-weight:700">${x.isDue?'⚡ ПОРА ПОВТОРИТЬ':'✔ ЗАКРЕПЛЕНО'}</span>
    </div>`).join('');

    m.innerHTML=`<div style="max-width:980px;margin:0 auto;border:1px solid #27272a;background:#090a0f;padding:22px;box-shadow:0 20px 50px rgba(0,0,0,0.85);border-radius:6px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid #27272a;padding-bottom:14px;flex-wrap:wrap;gap:12px">
        <div>
          <div style="font-size:11px;color:#818cf8;letter-spacing:2px;font-weight:800">КОГНИТИВНЫЙ ПРОФИЛЬ // ДОСЬЕ АРХИТЕКТОРА</div>
          <div style="font-size:24px;font-weight:900;color:${rank[3]};margin-top:4px">${rank[1]}</div>
          <div style="font-size:12.5px;color:#9ca3af;margin-top:3px">${rank[2]}</div>
        </div>
        <button class="btn" style="background:#18181b;border-color:#3f3f46;padding:8px 14px" onclick="document.getElementById('modal-psycho-66').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:16px">
        <div style="background:#0f111a;border:1px solid #1e293b;border-left:4px solid #6366f1;padding:12px;border-radius:4px"><div style="font-size:10.5px;color:#a5b4fc;font-weight:700">ИНДЕКС ИНТЕЛЛЕКТА</div><div style="font-size:28px;font-weight:900;color:#fff;margin-top:2px">${h.iq} <span style="font-size:13px;color:#64748b">/ 999 IQ</span></div><div style="height:4px;background:#1e293b;margin-top:6px"><div style="height:100%;width:${progToNext}%;background:#6366f1"></div></div><div style="font-size:10.5px;color:#64748b;margin-top:4px">До ранга «${nextRank[1]}»: ${progToNext}%</div></div>
        <div style="background:#0f111a;border:1px solid #1e293b;border-left:4px solid #f59e0b;padding:12px;border-radius:4px"><div style="font-size:10.5px;color:#fde68a;font-weight:700">СРЕДНИЙ РЕЙТИНГ ЭЛО</div><div style="font-size:28px;font-weight:900;color:#fbbf24;margin-top:2px">${h.avgElo}</div><div style="font-size:10.5px;color:#94a3b8;margin-top:5px">Гармонический уровень: <b>${h.harmonicPct}%</b></div></div>
        <div style="background:#0f111a;border:1px solid #1e293b;border-left:4px solid #06b6d4;padding:12px;border-radius:4px"><div style="font-size:10.5px;color:#a5f3fc;font-weight:700">ИНДЕКС ХЛАДНОКРОВИЯ</div><div style="font-size:28px;font-weight:900;color:#22d3ee;margin-top:2px">${coldBlood}%</div><div style="font-size:10.5px;color:#94a3b8;margin-top:5px">Точность речи без оправданий</div></div>
        <div style="background:#0f111a;border:1px solid #1e293b;border-left:4px solid #10b981;padding:12px;border-radius:4px"><div style="font-size:10.5px;color:#a7f3d0;font-weight:700">РЕКОРД ВЫЖИВАНИЯ</div><div style="font-size:28px;font-weight:900;color:#34d399;margin-top:2px">${bestSurv}</div><div style="font-size:10.5px;color:#94a3b8;margin-top:5px">Ходов в Золотой Книге: <b>${bookLen}</b></div></div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:8px">
        <span style="font-size:11.5px;color:#9ca3af">💡 Нажми на любую строку в таблице, чтобы сразу запустить тренировку этого навыка:</span>
        <div style="display:flex;gap:6px">
          <button class="btn" style="padding:5px 10px;font-size:11px;background:${sortMode==='weak'?'#312e81':'#18181b'};border-color:#4f46e5" id="srt-weak">📉 Сначала слабые</button>
          <button class="btn" style="padding:5px 10px;font-size:11px;background:${sortMode==='strong'?'#312e81':'#18181b'};border-color:#4f46e5" id="srt-strong">📈 Сначала сильные</button>
          <button class="btn" style="padding:5px 10px;font-size:11px;background:${sortMode==='due'?'#7f1d1d':'#18181b'};border-color:#ef4444" id="srt-due">⚡ Пора повторить (${h.dueCount})</button>
        </div>
      </div>

      <div style="margin-top:8px;border:1px solid #27272a;background:#0c0d12;border-radius:4px;overflow:hidden">
        <div style="padding:9px 12px;background:#14161f;color:#a5b4fc;font-size:11.5px;font-weight:800;display:grid;grid-template-columns:1.9fr 0.7fr 0.7fr 1fr"><span>ВЕТКА МЫШЛЕНИЯ</span><span>РЕЙТИНГ ЭЛО</span><span>ПРОГРЕСС</span><span>СТАТУС SM-2</span></div>
        <div style="max-height:280px;overflow-y:auto">${rows||'<div style="padding:16px;color:#9ca3af">Все навыки закреплены по расписанию SM-2!</div>'}</div>
      </div>
    </div>`;
    m.style.display='block';
    document.getElementById('srt-weak').onclick=()=>{sortMode='weak';window.openPsychoRank66();};
    document.getElementById('srt-strong').onclick=()=>{sortMode='strong';window.openPsychoRank66();};
    document.getElementById('srt-due').onclick=()=>{sortMode='due';window.openPsychoRank66();};
  };

  setInterval(()=>{const b=document.getElementById('btn-psycho-rank');if(b)b.innerText='📊 РЕЙТИНГ / ДОСЬЕ';},600);
})();
