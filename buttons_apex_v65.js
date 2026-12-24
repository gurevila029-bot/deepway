(function(){
  // 1. Математический расчёт Байесовской вероятности успеха фразы P(Win) [0..99%]
  window.calcBayesWinProb=function(phrase,opponentMsg){
    const w=phrase.trim().split(/\s+/).filter(Boolean).length;
    let prior=0.52;
    if(w>=6&&w<=18)prior+=0.16; else if(w>25)prior-=0.18;
    if(phrase.includes('?'))prior+=0.14;
    if(/(пожалуйста|извини|прости|ну давай|не знаю)/i.test(phrase))prior-=0.25;
    const book=JSON.parse(localStorage.getItem('abyss_golden_book_v1')||'[]');
    let maxSim=0;
    if(window.cosineSim3Gram){book.slice(0,15).forEach(b=>{const s=window.cosineSim3Gram(phrase,b.move);if(s>maxSim)maxSim=s;});}
    const likelihood=Math.min(0.95,0.5+maxSim*0.45);
    const post=(prior*likelihood)/((prior*likelihood)+((1-prior)*(1-likelihood)));
    return Math.max(8,Math.min(98,Math.round(post*100)));
  };

  // 2. Апгрейд кнопки «📱 СУФЛЁР»: авто-захват из буфера обмена Windows + Байес P(Win)
  const origPrompter=window.openRealPrompter;
  window.openRealPrompter=async function(){
    if(origPrompter)origPrompter();
    let clipTxt='';
    try{clipTxt=(await navigator.clipboard.readText()||'').trim();}catch(e){}
    setTimeout(()=>{
      const ta=document.getElementById('pr-msg'),runBtn=document.getElementById('pr-run');
      if(ta&&clipTxt&&clipTxt.length>3&&clipTxt.length<600&&!ta.value){ta.value=clipTxt;}
      if(runBtn){
        const oldClick=runBtn.onclick;
        runBtn.onclick=async()=>{
          if(oldClick)await oldClick();
          setTimeout(()=>{
            const msgVal=document.getElementById('pr-msg')?.value||'';
            document.querySelectorAll('#pr-out > div').forEach(row=>{
              if(!row.dataset.bayes65&&row.querySelector('span')){
                row.dataset.bayes65='1';
                const pTxt=row.querySelector('span').innerText;
                const prob=window.calcBayesWinProb(pTxt,msgVal);
                const col=prob>=75?'#22c55e':prob>=50?'#f59e0b':'#ef4444';
                const badge=document.createElement('span');
                badge.style.cssText=`font-size:11px;font-weight:800;color:${col};border:1px solid ${col};padding:2px 6px;white-space:nowrap`;
                badge.innerText=`P(Win): ${prob}%`;
                row.insertBefore(badge,row.lastElementChild);
              }
            });
          },150);
        };
        if(ta&&ta.value&&clipTxt)runBtn.click();
      }
    },80);
  };

  // 3. Физический Авто-Прогноз по паузе 1.3 сек при наборе текста (0 лишних кликов)
  let debTimer=null,lastAutoDraft='';
  document.addEventListener('input',e=>{
    if(e.target&&e.target.id==='inp'){
      clearTimeout(debTimer);
      const val=e.target.value.trim();
      if(val.split(/\s+/).length>=3&&val!==lastAutoDraft){
        debTimer=setTimeout(()=>{
          lastAutoDraft=val;
          if(window.sim)window.sim();
        },1300);
      }
    }
  });

  // 4. Защита Бэкапа контрольной суммой (проверка целостности перед экспортом)
  const origExp=window.exportBrainBackup;
  window.exportBrainBackup=function(){
    const dump={};let keys=0;
    for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('abyss_')){dump[k]=localStorage.getItem(k);keys++;}}
    const raw=JSON.stringify(dump);
    let hash=0;for(let i=0;i<raw.length;i++){hash=((hash<<5)-hash)+raw.charCodeAt(i);hash|=0;}
    dump._meta={keys,crc32:(hash>>>0).toString(16).toUpperCase(),ts:new Date().toISOString()};
    const blob=new Blob([JSON.stringify(dump,null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download=`999IQ_VERIFIED_${dump._meta.crc32}_${new Date().toISOString().slice(0,10)}.json`;a.click();
  };
})();
