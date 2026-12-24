(function(){
  const s0=document.getElementById('apex-constellation-ui'); if(s0)s0.remove();
  const st=document.createElement('style');
  st.textContent=`
    :root{--accent:#ef4444;--accent-dim:#7f1d1d;--accent-glow:rgba(239,68,68,.45)}
    body.theme-plague{--accent:#f97316;--accent-dim:#7c2d12;--accent-glow:rgba(249,115,22,.45)}
    body.theme-abyss{--accent:#dc2626;--accent-dim:#450a0a;--accent-glow:rgba(220,38,38,.75)}
    body{background:radial-gradient(circle at 50% 45%,#16090d 0%,#050507 100%)!important;color:#f3f4f6!important;padding:8px!important;gap:8px!important;overflow:hidden!important}
    #os-nav-tabs{display:flex!important;background:#0b0b0f!important;border:1px solid var(--accent-dim)!important;padding:5px 12px!important;z-index:600!important}
    .os-tab{background:#14141a!important;border:1px solid #3f3f46!important;color:#e5e7eb!important;border-radius:2px!important}
    .os-tab.active,.os-tab:hover{background:var(--accent-dim)!important;border-color:var(--accent)!important;color:#fff!important;box-shadow:0 0 12px var(--accent-glow)!important}
    #top-bar{display:grid!important;grid-template-columns:310px 1fr 360px!important;height:76px!important;gap:8px!important;z-index:20!important}
    .tactical-panel{background:linear-gradient(180deg,#121218 0%,#08080b 100%)!important;border:1px solid #3a1d24!important;box-shadow:inset 0 0 24px rgba(0,0,0,.95)!important;position:relative!important}
    .tactical-panel::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:repeating-linear-gradient(-45deg,var(--accent-dim),var(--accent-dim) 6px,transparent 6px,transparent 12px);opacity:.85;pointer-events:none}
    #timer{font-family:Consolas,monospace!important;font-size:36px!important;font-weight:900!important;color:var(--accent)!important;text-shadow:0 0 16px var(--accent-glow)!important}
    #main-grid{display:grid!important;grid-template-columns:280px 1fr 310px!important;max-width:100%!important;padding:0!important;gap:8px!important;flex:1!important;min-height:0!important;overflow:hidden!important}
    #left-col,#center-col,#right-col{display:flex!important;flex-direction:column!important;width:auto!important;height:100%!important;padding:10px!important;border-radius:2px!important;overflow-y:auto!important}
    .mod-btn{background:linear-gradient(90deg,#171319 0%,#0e0e13 100%)!important;border:1px solid #451a24!important;border-left:3px solid var(--accent)!important;color:#f3f4f6!important;padding:8px 10px!important;font-weight:800!important}
    .mod-btn:hover{background:var(--accent-dim)!important;border-color:var(--accent)!important;box-shadow:0 0 15px var(--accent-glow)!important}
    #boss-visor-stage{position:relative;width:100%;height:175px;background:radial-gradient(circle at center,#260b12 0%,#050507 85%);border:1px solid var(--accent-dim);margin-bottom:6px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0}
    #boss-portrait-img{height:165px;width:auto;object-fit:contain;z-index:2;filter:contrast(1.15) drop-shadow(0 0 18px var(--accent-glow));animation:bBr 4s ease-in-out infinite}
    @keyframes bBr{0%,100%{transform:scale(1)}50%{transform:scale(1.03) translateY(-3px)}}
    #story-terminal{background:rgba(8,8,12,.94)!important;border:1px solid var(--accent-dim)!important;padding:10px 14px!important;min-height:110px!important}
    #boss-tag{color:var(--accent)!important;font-size:13px!important}
    #boss-direct-speech{background:rgba(127,29,29,.25)!important;border-left:4px solid var(--accent)!important;color:#fff!important;font-size:14px!important;padding:8px 12px!important}
    #cards-grid{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:8px!important}
    .tactic-card{background:linear-gradient(180deg,#1b1116 0%,#0c0a0e 100%)!important;border:1px solid var(--accent-dim)!important;border-top:3px solid var(--accent)!important;padding:8px 6px!important}
    .tactic-card:hover{border-color:var(--accent)!important;box-shadow:0 0 18px var(--accent-glow)!important}
    .card-title{color:#fff!important;font-size:11px!important;font-weight:900!important}
    #footer-bar{display:flex!important;background:#09090d!important;border-top:1px solid var(--accent-dim)!important}
    #cracks-svg{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:450;opacity:.75}
  `;
  document.head.appendChild(st);
  const cr=document.createElementNS('http://w3.org');
  cr.id='cracks-svg';cr.setAttribute('viewBox','0 0 1920 1080');cr.setAttribute('preserveAspectRatio','none');
  cr.innerHTML='<g stroke="rgba(255,255,255,0.24)" stroke-width="1.3" fill="none"><path d="M0,180 L95,210 L160,165 L230,235 L195,310 M95,210 L115,290 L65,360"/><path d="M1920,240 L1810,275 L1740,220 L1670,295 L1710,380"/><path d="M0,860 L110,820 L185,875 L250,810"/><path d="M1920,890 L1790,845 L1720,905 L1640,850"/></g>';
  document.body.appendChild(cr);
  const term=document.getElementById('story-terminal');
  if(term&&!document.getElementById('boss-visor-stage')){
    const sg=document.createElement('div');sg.id='boss-visor-stage';
    sg.innerHTML='<img id="boss-portrait-img" src="assets/boss_mask.png" onerror="this.style.display=\'none\';document.getElementById(\'sk-svg\').style.display=\'block\'"><svg id="sk-svg" style="display:none;height:150px;z-index:2" viewBox="0 0 200 200"><path d="M55,65 Q100,20 145,65 L152,125 Q100,175 48,125 Z" fill="#18181f" stroke="#ef4444" stroke-width="2.5"/><path d="M100,38 L100,158" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 3"/><ellipse cx="76" cy="92" rx="13" ry="8" fill="#050507" stroke="#ef4444" stroke-width="2"/><circle cx="76" cy="92" r="3.5" fill="#ef4444"/><ellipse cx="124" cy="92" rx="13" ry="8" fill="#050507" stroke="#ef4444" stroke-width="2"/><circle cx="124" cy="92" r="3.5" fill="#ef4444"/><path d="M74,132 Q100,148 126,132" fill="none" stroke="#ef4444" stroke-width="2.5"/></svg><svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4" viewBox="0 0 600 200" preserveAspectRatio="none"><circle cx="300" cy="100" r="86" fill="none" stroke="rgba(239,68,68,.45)" stroke-width="1.5" stroke-dasharray="18 8"/><path d="M210,30 L235,30 M210,30 L210,55 M390,30 L365,30 M390,30 L390,55 M210,170 L235,170 M210,170 L210,145 M390,170 L365,170 M390,170 L390,145" stroke="#ef4444" stroke-width="2.5" fill="none"/></svg>';
    term.parentNode.insertBefore(sg,term);
  }
})();
(function(){
  const ecg=document.getElementById('ecg-canvas');
  if(ecg){const c=ecg.getContext('2d');let x=0,ly=20;setInterval(()=>{c.fillStyle='rgba(5,5,7,.14)';c.fillRect(0,0,ecg.width,ecg.height);c.strokeStyle=getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#ef4444';c.lineWidth=1.8;c.beginPath();c.moveTo(x,ly);x+=3;const p=x%45,y=p===15?5:p===18?36:p===21?12:20+(Math.random()-.5)*3;c.lineTo(x,y);c.stroke();ly=y;if(x>=ecg.width){x=0;ly=20}},45)}
  const r=document.getElementById('radar-canvas');
  if(r){const rc=r.getContext('2d');function dr(){const w=r.width,h=r.height,cx=w/2,cy=h/2+4,R=54;rc.clearRect(0,0,w,h);const ac=getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#ef4444';for(let s=1;s<=3;s++){const rd=(R/3)*s;rc.beginPath();for(let i=0;i<5;i++){const a=(Math.PI*2*i)/5-Math.PI/2,px=cx+Math.cos(a)*rd,py=cy+Math.sin(a)*rd;i===0?rc.moveTo(px,py):rc.lineTo(px,py)}rc.closePath();rc.strokeStyle='rgba(255,255,255,.14)';rc.stroke()}const v=[.85,.9,.82,.95,.88];rc.beginPath();for(let i=0;i<5;i++){const a=(Math.PI*2*i)/5-Math.PI/2,px=cx+Math.cos(a)*(R*v[i]),py=cy+Math.sin(a)*(R*v[i]);i===0?rc.moveTo(px,py):rc.lineTo(px,py)}rc.closePath();rc.fillStyle='rgba(239,68,68,.28)';rc.fill();rc.strokeStyle=ac;rc.lineWidth=2;rc.stroke();rc.fillStyle='#d1d5db';rc.font='bold 9px Consolas';rc.fillText('РИСК',cx-12,cy-R-6);rc.fillText('РАСЧЁТ',cx+R-10,cy-10);rc.fillText('ПРЯМОТА',cx+R-24,cy+R+6);rc.fillText('ХОЛОД',cx-R-20,cy+R+6);rc.fillText('ТРИАДА',cx-R-26,cy-10)}setInterval(dr,1500);dr()}
  const g=document.querySelector('#os-nav-tabs .os-tab-group');
  if(g&&!document.getElementById('th-btn')){const t=['','theme-plague','theme-abyss'],l=['СТИЛЬ: v3.0 ТРИАДА','СТИЛЬ: v4.0 ЧУМА','СТИЛЬ: v5.0 БЕЗДНА'];let idx=0;const b=document.createElement('button');b.id='th-btn';b.className='os-tab';b.innerText=l[0];b.onclick=()=>{document.body.classList.remove('theme-plague','theme-abyss');idx=(idx+1)%t.length;if(t[idx])document.body.classList.add(t[idx]);b.innerText=l[idx]};g.appendChild(b)}
})();
