// === МОБИЛЬНЫЙ WI-FI МОСТ НА ТЕЛЕФОН (QR-КОД + АДАПТАЦИЯ ПОД СМАРТФОН) ===

// Если открыто с телефона по Wi-Fi (http://IP:8080), направляем озвучку на тот же хост
if (window.location.protocol.startsWith('http') && window.location.port === '8080') {
  window.speakWithAccent = async function(text, regionOrVoice = 'US', slow = false) {
    const cleanText = (text || '').replace(/^["«]|["»]$/g, '').trim();
    if (!cleanText) return;
    let voiceKey = regionOrVoice === 'GB' ? (localStorage.getItem('tts_voice_gb') || 'GB_SONIA') : (regionOrVoice === 'US' ? (localStorage.getItem('tts_voice_us') || 'US_AVA') : regionOrVoice);
    const url = `/speak?text=${encodeURIComponent(cleanText)}&voice=${voiceKey}&slow=${slow ? '1' : '0'}`;
    try {
      const a = new Audio(url);
      await a.play();
    } catch (e) {}
  };
}

// Адаптивный CSS для вертикального экрана смартфона
const mobStyle = document.createElement('style');
mobStyle.textContent = `
  @media (max-width: 820px) {
    body { overflow-y: auto !important; height: auto !important; }
    #os-nav-tabs { flex-wrap: wrap !important; padding: 6px 8px !important; }
    #os-nav-tabs .os-tab-group { flex-wrap: wrap !important; overflow-x: visible !important; }
    #cards-grid { grid-template-columns: repeat(2, 1fr) !important; }
    #left-col.page-visible { grid-template-columns: 1fr !important; }
    #main-grid { padding: 8px 10px !important; }
  }
`;
document.head.appendChild(mobStyle);

window.openMobileBridgeModal = async function() {
  let mod = document.getElementById('mobile-wifi-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'mobile-wifi-modal';
    mod.style.cssText = 'position:fixed;inset:0;z-index:998;background:rgba(4,4,8,0.88);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:20px;';
    mod.innerHTML = `
      <div style="width:480px;max-width:95vw;background:#0e0e14;border:2px solid #38bdf8;border-radius:14px;padding:22px 26px;text-align:center;box-shadow:0 25px 80px #000;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:14px;">
          <span style="font-size:14.5px;font-weight:900;color:#38bdf8;">📱 WI-FI МОСТ НА ТЕЛЕФОН (ИГРА В КАРМАНЕ)</span>
          <button onclick="document.getElementById('mobile-wifi-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:4px 10px;border-radius:5px;cursor:pointer;">✕</button>
        </div>
        <div style="font-size:12.5px;color:#d4d4d8;line-height:1.5;margin-bottom:14px;">
          1. Подключи смартфон к тому же <b>домашнему Wi-Fi</b>, что и компьютер.<br>
          2. Наведи камеру телефона на QR-код или введи адрес в браузере телефона:
        </div>
        <div id="qr-box-holder" style="background:#fff;padding:12px;border-radius:10px;display:inline-block;margin-bottom:12px;"></div>
        <div id="lan-url-display" style="font-family:Consolas,monospace;font-size:15px;font-weight:bold;color:#fbbf24;background:#14141c;border:1px solid #3f3f46;padding:10px;border-radius:8px;user-select:text;margin-bottom:10px;">Определяю Wi-Fi адрес...</div>
        <div style="font-size:11.5px;color:#10b981;">✔ На телефоне работают Старая записная книжка, Память Эббингауза, 9-я Тетрация и живые голоса США/UK!</div>
      </div>
    `;
    document.body.appendChild(mod);
  }

  mod.style.display = 'flex';
  let targetUrl = 'http://192.168.1.X:8080/index.html';
  try {
    const r = await fetch('http://127.0.0');
    const j = await r.json();
    if (j && j.url) targetUrl = j.url;
  } catch (e) {}

  document.getElementById('lan-url-display').innerText = targetUrl;
  const qrImgUrl = `https://qrserver.com{encodeURIComponent(targetUrl)}`;
  document.getElementById('qr-box-holder').innerHTML = `<img src="${qrImgUrl}" alt="QR-код для телефона" width="190" height="190" style="display:block;">`;
};

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('btn-mobile-wifi')) {
    const b = document.createElement('button');
    b.id = 'btn-mobile-wifi';
    b.className = 'os-tab';
    b.style.borderColor = '#38bdf8';
    b.style.color = '#7dd3fc';
    b.innerText = '📱 НА ТЕЛЕФОН';
    b.onclick = openMobileBridgeModal;
    grp.appendChild(b);
  }
}, 1150);

