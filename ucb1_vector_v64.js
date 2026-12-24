(function(){
  const UCB_KEY='abyss_ucb1_stats_v64';
  const ld=()=>JSON.parse(localStorage.getItem(UCB_KEY)||'{"total":1,"plays":{}}');
  const sv=x=>localStorage.setItem(UCB_KEY,JSON.stringify(x));

  // Алгоритм UCB1 (Upper Confidence Bound) для оптимального выбора следующего навыка
  window.pickOptimalModeUCB1=function(){
    const st=JSON.parse(localStorage.getItem('abyss_17_real_v2')||'{"sk":{}}');
    const ucb=ld(),ms=window.M17||[];
    if(!ms.length)return null;
    let best=ms[0],maxScore=-1;
    ms.forEach(m=>{
      const skill=(typeof st.sk[m[0]]==='number'?st.sk[m[0]]:2.0)/100;
      const ni=ucb.plays[m[0]]||1;
      const score=(1-skill)+0.45*Math.sqrt(Math.log(Math.max(2,ucb.total))/ni);
      if(score>maxScore){maxScore=score;best=m;}
    });
    return {mode:best,ucbScore:maxScore.toFixed(3)};
  };

  // Косинусное сходство строк по 3-граммам символов (устойчиво к падежам и окончаниям)
  window.cosineSim3Gram=function(s1,s2){
    const grams=s=>{const t='  '+s.toLowerCase().replace(/[^а-яёa-z0-9\s]/gi,'')+'  ';const m={};for(let i=0;i<t.length-2;i++){const g=t.slice(i,i+3);m[g]=(m[g]||0)+1;}return m;};
    const v1=grams(s1),v2=grams(s2);
    let dot=0,n1=0,n2=0;
    for(const k in v1){n1+=v1[k]*v1[k];if(v2[k])dot+=v1[k]*v2[k];}
    for(const k in v2){n2+=v2[k]*v2[k];}
    return(n1&&n2)?dot/(Math.sqrt(n1)*Math.sqrt(n2)):0;
  };

  // Переводим кнопку «ВЫЖИВАНИЕ» на математический подбор UCB1 вместо случайного выбора
  const origSurv=window.startSurvivalRun;
  window.startSurvivalRun=function(){
    if(origSurv)origSurv();
    const pick=window.pickOptimalModeUCB1();
    if(pick&&pick.mode&&window.openM){
      window.openM(pick.mode);
      const ch=document.getElementById('chat');
      if(ch)ch.innerHTML+=`<div style="background:#0c1424;border-left:4px solid #38bdf8;padding:7px;color:#bae6fd;font-size:11.5px">🧮 <b>АЛГОРИТМ UCB1:</b> Выбран режим «${pick.mode[1]}» (Индекс приоритета: ${pick.ucbScore})</div>`;
    }
  };

  // Учёт сыгранных партий для формулы UCB1
  const origOpen=window.openM;
  if(typeof origOpen==='function'){
    window.openM=function(m){
      const ucb=ld();ucb.total=(ucb.total||1)+1;
      if(m&&m[0])ucb.plays[m[0]]=(ucb.plays[m[0]]||0)+1;
      sv(ucb);origOpen(m);
    };
  }
})();
