window.onload = () => {
  document.querySelectorAll('style').forEach(s => { if (s.innerText.includes('apex-constellation') || s.innerText.includes('9 ЯДЕР ПРОФИЛЯ')) s.remove(); });
  const r = document.getElementById('right-col');
  const l = document.getElementById('left-col');
  const c = document.getElementById('center-col');
  const g = document.getElementById('main-grid');
  if (g && l && c && r) {
    g.style.cssText = 'display:grid !important; grid-template-columns:265px 1fr 295px !important; gap:6px !important; width:100% !important; max-width:100% !important; flex:1 !important; min-height:0 !important; padding:0 !important;';
    [l, c, r].forEach(el => el.style.cssText = 'display:flex !important; flex-direction:column !important; width:auto !important; height:100% !important; overflow-y:auto !important; min-height:0 !important;');
  }
};
