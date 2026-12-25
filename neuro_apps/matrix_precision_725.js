(function(){
  let lvl=1,score=0,busy=false,targetSet=new Set(),found=0,rot=0;
  function rotIdx(idx,cols,deg){
    const r=Math.floor(idx/cols),c=idx%cols;
    if(deg===90)return c*cols+(cols-1-r);
    if(deg===-90)return (cols-1-c)*cols+r;
    return idx;
  }
  function run725(){
    const host=document.querySelector('[id*="grid"],[class*="grid"],.board')||[...document.querySelectorAll('div')].find(x=>x.querySelectorAll('button').length>=9&&x.querySelectorAll('button').length<=36);
    if(!host)return;
    busy=true;found=0;
    const cols=lvl>=7?5:(lvl>=4?4:3),tot=cols*cols;
    const cnt=lvl<=3?(lvl+2):(lvl<=6?(lvl+1):Math.min(12,lvl));
    const flashMs=Math.max(400,Math.round(1400/Math.pow(1+lvl*0.14,0.8)));
    rot=lvl>=7?(lvl%2===0?90:-90):(lvl>=4?90:0);
    const pool=[...Array(tot).keys()].sort(()=>Math.random()-0.5).slice(0,cnt);
    targetSet=new Set(pool.map(i=>rotIdx(i,cols,rot)));
    const topEl=[...document.querySelectorAll('div,span')].find(el=>el.children.length===0&&(el.innerText||'').startsWith('Уровень'));
    if(topEl)topEl.innerText='Уровень '+lvl+' (Сетка '+cols+'×'+cols+')';
    const subEl=[...document.querySelectorAll('div,span,p')].find(el=>el.children.length===0&&((el.innerText||'').toLowerCase().includes('узор')||(el.innerText||'').includes('ПОВОРОТ')));
    const rotTxt=rot===90?'🔄 <b>ПОВОРОТ 90° ВПРАВО ↻</b>':(rot===-90?'🔄 <b>ПОВОРОТ 90° ВЛЕВО ↺</b>':'👁️ <b>БЕЗ ПОВОРОТА</b>');
    if(subEl)subEl.innerHTML=rotTxt+' • ЗАПОМНИ ('+cnt+' шт.) • '+(flashMs/1000).toFixed(2)+'с';
    host.style.cssText='display:grid;grid-template-columns:repeat('+cols+',1fr);gap:10px;max-width:'+(cols*82)+'px;margin:14px auto';
    host.innerHTML='';
    const showSet=new Set(pool);
    for(let i=0;i<tot;i++){
      const b=document.createElement('button');b.type='button';
      const lit=showSet.has(i);
      b.style.cssText='aspect-ratio:1/1;border-radius:14px;border:1.5px solid '+(lit?'#34d399':'#1e3a5f')+';background:'+(lit?'#10b981':'#0b1528')+';box-shadow:'+(lit?'0 0 18px rgba(16,185,129,0.5)':'none')+';cursor:pointer';
      b.onpointerdown=()=>{
        if(busy||b.dataset.ok)return;
        if(targetSet.has(i)){
          b.dataset.ok='1';b.style.background='#10b981';b.style.borderColor='#34d399';b.style.boxShadow='0 0 18px rgba(16,185,129,0.55)';
          found++;score+=15*lvl;
          const scEl=[...document.querySelectorAll('div,span')].find(el=>el.children.length===0&&(el.innerText||'').startsWith('Очки:'));
          if(scEl)scEl.innerText='Очки: '+score;
          if(cnt>Number(localStorage.getItem('abyss_wm_span')||4))localStorage.setItem('abyss_wm_span',cnt);
          if(found>=cnt){busy=true;lvl++;setTimeout(run725,320);}
        }else{
          busy=true;b.style.background='#f43f5e';b.style.borderColor='#fb7185';
          [...host.children].forEach((k,idx)=>{if(targetSet.has(idx)){k.style.background='rgba(16,185,129,0.45)';k.style.borderColor='#34d399';}});
          lvl=Math.max(1,lvl-1);setTimeout(run725,750);
        }
      };
      host.appendChild(b);
    }
    setTimeout(()=>{
      [...host.children].forEach(b=>{b.style.background='#0b1528';b.style.borderColor='#1e3a5f';b.style.boxShadow='none';});
      if(subEl)subEl.innerHTML=(rot!==0?'<span style="color:#fde047">'+rotTxt+'</span> • ':'')+'НАЖМИ ('+cnt+' шт.)';
      busy=false;
    },flashMs);
  }
  window.addEventListener('load',()=>{let n=setInterval(()=>{},9999);while(n--)clearInterval(n);setTimeout(run725,80);});
})();