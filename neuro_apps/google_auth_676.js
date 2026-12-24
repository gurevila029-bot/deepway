(function(){
  const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  sc.onload=()=>{
    const sb=window.supabase.createClient('https://civmcalromhxxominvve.supabase.co','sb_publishable_NpSdAxNaQhBwFupz5i8nag_QEkxM6Re');
    window._sb676=sb;
    sb.auth.getSession().then(({data:{session}})=>{
      const btn=document.getElementById('login-pill-676');
      if(session&&session.user&&btn)btn.innerText='☁️ '+session.user.email;
    });
  };
  document.head.appendChild(sc);
  const gSvg='<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';
  window.openClassicAuth676=()=>{
    const m=document.createElement('div');
    m.style.cssText='position:fixed;inset:0;background:rgba(2,6,18,0.86);backdrop-filter:blur(8px);z-index:9999999;display:flex;align-items:center;justify-content:center;padding:16px;';
    m.innerHTML='<div style="background:#0b1324;border:1px solid #1e293b;border-radius:20px;padding:28px 24px;max-width:380px;width:100%;text-align:center;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.65);position:relative"><button type="button" onclick="this.parentNode.parentNode.remove()" style="position:absolute;top:14px;right:16px;background:none;border:none;color:#64748b;font-size:18px;cursor:pointer">✕</button><div style="font-size:11px;font-weight:800;letter-spacing:1.5px;color:#38bdf8;margin-bottom:6px">DEEPWAY ACCOUNT</div><h3 style="margin:0 0 8px;font-size:20px;font-weight:800">Войти в аккаунт</h3><p style="font-size:13px;color:#94a3b8;line-height:1.45;margin:0 0 20px">Сохраните свой IQ, уровни и достижения в облаке — прогресс нельзя удалить или потерять.</p><button type="button" id="go-g676" style="width:100%;display:flex;align-items:center;justify-content:center;gap:10px;background:#ffffff;border:1px solid #dadce0;color:#1f2937;padding:11px 16px;border-radius:999px;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.3)">'+gSvg+'<span>Продолжить с Google</span></button></div>';
    document.body.appendChild(m);
    document.getElementById('go-g676').onclick=()=>{if(window._sb676)window._sb676.auth.signInWithOAuth({provider:'google',options:{redirectTo:'https://gurevila029-bot.github.io/deepway/home_999.html'}});};
  };
  function addPill(){
    if(document.getElementById('login-pill-676'))return;
    const b=document.createElement('button');b.id='login-pill-676';b.type='button';
    b.style.cssText='position:fixed;top:12px;right:72px;z-index:999999;background:rgba(15,23,42,0.95);border:1px solid rgba(56,189,248,0.55);color:#e0f2fe;padding:6px 16px;border-radius:999px;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,0.5)';
    b.innerText='Войти';b.onclick=openClassicAuth676;document.body.appendChild(b);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addPill);else addPill();
})();