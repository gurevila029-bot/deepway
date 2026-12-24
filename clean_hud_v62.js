(function(){
  const R={m:[['⚡ Тотальный Штурм (5 мышлений)','startTotalStorm','Alt+1'],['🌀 Омега-Квест','startDynamicOmegaQuest','Alt+2'],['💀 Босс-Битва (×3)','startBossHybrid','Alt+3'],['🔥 Выживание','startSurvivalRun','Alt+4'],['⚖️ Допрос','startCrossInterrogation','Alt+5'],['🎯 Анти-Баг','trainWeaknessBug','Alt+6']],b:[['🕸️ Радар & IQ','openRadar999',''],['📚 Словарь Силы','openVocab999',''],['🎓 Экзамен Словаря','openVocabExam',''],['📖 Золотая Книга','openGoldenBook',''],['📜 Боевой Плейбук','exportBattlePlaybook',''],['🧬 Эво-Аудит','runAutoEvolution','']]};
  const s=document.createElement('style');s.textContent='.dd62{position:relative;display:inline-block}.dd62-m{display:none;position:absolute;top:100%;left:0;min-width:250px;background:#0d0b14;border:1px solid #6366f1;z-index:99999;box-shadow:0 10px 25px #000}.dd62:hover .dd62-m{display:block}.dd62-i{padding:8px 12px;font-size:12px;color:#e5e7eb;cursor:pointer;display:flex;justify-content:space-between;border-bottom:1px solid #1f1b2e}.dd62-i:hover{background:#1e1b4b;color:#fff}';document.head.appendChild(s);
  window.renderCleanHub62=function(){const oh=document.getElementById('cmd-hub-54');if(!oh)return;oh.style.display='none';let n=document.getElementById('neat-hub-62');if(!n){n=document.createElement('div');n.id='neat-hub-62';n.style.cssText='max-width:1280px;margin:10px auto 0;background:#0b0a10;border:1px solid #3f1d24;padding:9px 14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px';oh.parentNode.insertBefore(n,oh);}const iq=window.calcHarmonicIQ63?window.calcHarmonicIQ63().iq:118;const st=oh.lastElementChild?oh.lastElementChild.outerHTML:'';const mk=arr=>arr.map(([l,f,h])=>`<div class="dd62-i" onclick="if(window['${f}'])window['${f}'](false)"><span>${l}</span><span style="color:#6b7280;font-size:10px">${h}</span></div>`).join('');n.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><div class="dd62"><button class="btn" style="background:#3b0764;border-color:#a855f7;color:#f3e8ff">🎮 БОЕВЫЕ РЕЖИМЫ ▾</button><div class="dd62-m">${mk(R.m)}</div></div><div class="dd62"><button class="btn" style="background:#1e1b4b;border-color:#6366f1;color:#e0e7ff">🧠 БАЗА И АНАЛИТИКА (${iq} IQ) ▾</button><div class="dd62-m" style="border-color:#a855f7">${mk(R.b)}</div></div><button class="btn" style="background:#14532d;border-color:#22c55e;color:#dcfce7" onclick="if(window.openRealPrompter)window.openRealPrompter()">📱 СУФЛЁР</button><button class="btn" style="background:#1e293b;border-color:#64748b" onclick="if(window.exportBrainBackup)window.exportBrainBackup()" oncontextmenu="event.preventDefault();if(window.importBrainBackup)window.importBrainBackup()">💾 БЭКАП</button></div><div>${st}</div>`;};
  document.addEventListener('keydown',e=>{if(e.altKey&&e.key>='1'&&e.key<='6'){e.preventDefault();const it=R.m[parseInt(e.key,10)-1];if(it&&window[it[1]])window[it[1]]();}});
  window.addEventListener('DOMContentLoaded',()=>setTimeout(window.renderCleanHub62,500));
})();
(function(){
  const st=document.createElement('style');
  st.textContent='#neat-hub-62 .dd62{padding-bottom:6px;margin-bottom:-6px}#neat-hub-62 .dd62-m{top:calc(100% - 2px)!important;padding-top:4px}';
  document.head.appendChild(st);

  const origRender=window.renderCleanHub62;
  if(typeof origRender==='function'){
    window.renderCleanHub62=function(){
      if(document.querySelector('#neat-hub-62:hover')||document.querySelector('.dd62-m[style*="block"]'))return;
      origRender();
    };
  }
})();
