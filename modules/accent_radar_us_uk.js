// === СТУДИЯ ЖЕНСКИХ НЕЙРО-ГОЛОСОВ 5X (6 НОСИТЕЛЕЙ + ОЗВУЧКА СВОЕГО ТЕКСТА + SHADOWING) ===
let activeNeuralAudio = null;
let selectedVoiceUS = localStorage.getItem('tts_voice_us') || 'US_AVA';
let selectedVoiceGB = localStorage.getItem('tts_voice_gb') || 'GB_SONIA';
let autoSpeakEnRu = localStorage.getItem('tts_auto_enru') === '1';

window.speakWithAccent = async function(text, regionOrVoice = 'US', slow = false) {
  const cleanText = (text || '').replace(/^["«]|["»]$/g, '').trim();
  if (!cleanText) return;

  if (activeNeuralAudio) {
    activeNeuralAudio.pause();
    activeNeuralAudio = null;
  }

  let voiceKey = regionOrVoice;
  if (regionOrVoice === 'US') voiceKey = selectedVoiceUS;
  else if (regionOrVoice === 'GB') voiceKey = selectedVoiceGB;

  const url = `http://127.0.0{encodeURIComponent(cleanText)}&voice=${voiceKey}&slow=${slow ? '1' : '0'}`;
  try {
    const audio = new Audio(url);
    activeNeuralAudio = audio;
    await audio.play();
  } catch (e) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(cleanText);
      u.lang = voiceKey.startsWith('GB') ? 'en-GB' : 'en-US';
      u.rate = slow ? 0.68 : 0.94;
      window.speechSynthesis.speak(u);
    }
  }
};

// Запись своего голоса на 4 секунды и мгновенное воспроизведение для сравнения с носителем (Shadowing)
window.recordShadowingVoice = async function(btnEl) {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks = [];
    if (btnEl) { btnEl.innerText = '🔴 ГОВОРИ (4с)...'; btnEl.style.borderColor = '#ef4444'; }

    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      if (btnEl) { btnEl.innerText = '▶️ СЛУШАЮ ТЕБЯ...'; btnEl.style.borderColor = '#10b981'; }
      const blob = new Blob(chunks, { type: 'audio/webm' });
      const playback = new Audio(URL.createObjectURL(blob));
      playback.onended = () => {
        if (btnEl) { btnEl.innerText = '🎤 СРАВНИТЬ СВОЙ ГОЛОС'; btnEl.style.borderColor = '#52525b'; }
      };
      playback.play();
    };

    rec.start();
    setTimeout(() => { if (rec.state === 'recording') rec.stop(); }, 4000);
  } catch (e) {
    alert('Разреши доступ к микрофону в окне браузера, чтобы записывать и сравнивать своё произношение!');
  }
};

if (typeof prepareScenarioRender === 'function') {
  const prevPrepAccent5x = prepareScenarioRender;
  prepareScenarioRender = function() {
    prevPrepAccent5x();
    setTimeout(() => {
      const speechEl = document.getElementById('boss-direct-speech');
      if (!speechEl) return;
      const italicEl = speechEl.querySelector('i');
      if (italicEl && !speechEl.querySelector('.accent-bar-usuk')) {
        const oldSingle = speechEl.querySelector('.btn-tts-us');
        if (oldSingle) oldSingle.remove();

        const cleanEn = italicEl.innerText.replace(/^["«]|["»]$/g, '').trim();
        const safeEn = cleanEn.replace(/`/g, '').replace(/"/g, '&quot;').replace(/'/g, "\\'");
        const bar = document.createElement('div');
        bar.className = 'accent-bar-usuk';
        bar.style.cssText = 'margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;';
        bar.innerHTML = `
          <button type="button" onclick="speakWithAccent('${safeEn}', 'US', false)" style="padding:3px 9px;background:#0c4a6e;border:1px solid #38bdf8;border-radius:4px;color:#e0f2fe;font-size:10.5px;font-weight:bold;cursor:pointer;">🇺🇸 США (НОСИТЕЛЬ)</button>
          <button type="button" onclick="speakWithAccent('${safeEn}', 'GB', false)" style="padding:3px 9px;background:#3f1d2e;border:1px solid #fb7185;border-radius:4px;color:#ffe4e6;font-size:10.5px;font-weight:bold;cursor:pointer;">🇬🇧 БРИТАНИЯ (UK)</button>
          <button type="button" onclick="speakWithAccent('${safeEn}', 'US', true)" style="padding:3px 8px;background:#18181b;border:1px solid #52525b;border-radius:4px;color:#d4d4d8;font-size:10.5px;font-weight:bold;cursor:pointer;">🐢 МЕДЛЕННО</button>
          <button type="button" onclick="recordShadowingVoice(this)" style="padding:3px 8px;background:#141419;border:1px solid #52525b;border-radius:4px;color:#a7f3d0;font-size:10.5px;font-weight:bold;cursor:pointer;">🎤 СРАВНИТЬ СВОЙ ГОЛОС</button>
        `;
        italicEl.parentNode.appendChild(bar);

        if (autoSpeakEnRu) {
          speakWithAccent(cleanEn, 'US', false);
        }
      }
    }, 90);
  };
}

function openAccentTrainerModal() {
  let mod = document.getElementById('accent-trainer-modal');
  if (mod) mod.remove();

  mod = document.createElement('div');
  mod.id = 'accent-trainer-modal';
  mod.style.cssText = 'position:fixed;inset:32px;z-index:985;background:#09090d;border:2px solid #38bdf8;border-radius:12px;padding:18px 22px;display:flex;flex-direction:column;max-width:920px;margin:auto;max-height:620px;box-shadow:0 25px 80px #000;';
  mod.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:10px;">
      <span style="font-size:14.5px;font-weight:900;color:#38bdf8;">🎙️ СТУДИЯ НЕЙРО-ГОЛОСОВ 5X: 6 НОСИТЕЛЕЙ + ТВОЙ ТЕКСТ + SHADOWING</span>
      <button onclick="document.getElementById('accent-trainer-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ</button>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;background:#121218;border:1px solid #27272a;padding:10px;border-radius:8px;margin-bottom:10px;align-items:center;">
      <div style="font-size:11.5px;color:#7dd3fc;">
        <b>🇺🇸 Голос США:</b>
        <select onchange="selectedVoiceUS=this.value;localStorage.setItem('tts_voice_us',this.value)" style="background:#09090d;color:#fff;border:1px solid #38bdf8;border-radius:4px;padding:3px 6px;margin-left:4px;">
          <option value="US_AVA" ${selectedVoiceUS==='US_AVA'?'selected':''}>Ava (Тёплый, живой)</option>
          <option value="US_EMMA" ${selectedVoiceUS==='US_EMMA'?'selected':''}>Emma (Энергичный)</option>
          <option value="US_JENNY" ${selectedVoiceUS==='US_JENNY'?'selected':''}>Jenny (Деловой мягкий)</option>
        </select>
      </div>
      <div style="font-size:11.5px;color:#fda4af;">
        <b>🇬🇧 Голос Британии:</b>
        <select onchange="selectedVoiceGB=this.value;localStorage.setItem('tts_voice_gb',this.value)" style="background:#09090d;color:#fff;border:1px solid #fb7185;border-radius:4px;padding:3px 6px;margin-left:4px;">
          <option value="GB_SONIA" ${selectedVoiceGB==='GB_SONIA'?'selected':''}>Sonia (Лондонский)</option>
          <option value="GB_LIBBY" ${selectedVoiceGB==='GB_LIBBY'?'selected':''}>Libby (Современный)</option>
          <option value="GB_MAISIE" ${selectedVoiceGB==='GB_MAISIE'?'selected':''}>Maisie (Чёткий)</option>
        </select>
      </div>
      <label style="font-size:11px;color:#fde68a;cursor:pointer;font-weight:bold;">
        <input type="checkbox" ${autoSpeakEnRu?'checked':''} onchange="autoSpeakEnRu=this.checked;localStorage.setItem('tts_auto_enru',this.checked?'1':'0')"> Авто-озвучка на Арене
      </label>
    </div>

    <div style="display:flex;gap:8px;margin-bottom:12px;">
      <input id="custom-tts-inp" placeholder="Впиши любую свою английскую фразу, чтобы услышать, как её скажет носитель..." style="flex:1;background:#121218;border:1px solid #3f3f46;border-radius:7px;color:#fff;padding:9px 12px;font-size:13px;user-select:text;">
      <button onclick="speakWithAccent(document.getElementById('custom-tts-inp').value, 'US', false)" style="padding:0 14px;background:#0c4a6e;border:1px solid #38bdf8;border-radius:7px;color:#fff;font-weight:bold;font-size:11.5px;cursor:pointer;">🇺🇸 США</button>
      <button onclick="speakWithAccent(document.getElementById('custom-tts-inp').value, 'GB', false)" style="padding:0 14px;background:#3f1d2e;border:1px solid #fb7185;border-radius:7px;color:#fff;font-weight:bold;font-size:11.5px;cursor:pointer;">🇬🇧 UK</button>
    </div>

    <div id="accent-phrases-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding-right:4px;"></div>
  `;
  document.body.appendChild(mod);

  const phrases = [
    {
      en: "Better water, better party, later today.",
      usNote: "🇺🇸 США: «БЭ-дэр УО-дэр, БЭ-дэр ПАР-ди» (звук T между гласными превращается в мягкое Д, звук R чётко слышен).",
      ukNote: "🇬🇧 Британия: «БЭ-та УО-та, БЭ-та ПА-ти» (звонкое Т, а звук R на конце слогов исчезает)."
    },
    {
      en: "Sounds good to me — it's definitely worth a shot, just keep it simple.",
      usNote: "🇺🇸 США: плавное деловое произношение Кремниевой долины.",
      ukNote: "🇬🇧 Британия: классический британский ритм без раскатистого R."
    },
    {
      en: "Fair enough, no rush at all. Let's touch base on Monday!",
      usNote: "🇺🇸 США: слитное «at all» звучит как «э-дол».",
      ukNote: "🇬🇧 Британия: раздельное чёткое «эт ол»."
    },
    {
      en: "Can you pass me that glass of water, please?",
      usNote: "🇺🇸 США: широкий открытый звук Э в словах «Can, pass, glass».",
      ukNote: "🇬🇧 Британия: глубокое долгое А в словах «pass, glass»."
    },
    {
      en: "Bottom line, our AI responds in ten seconds and saves you hours every week.",
      usNote: "🇺🇸 США: чёткий ударный ритм деловой презентации.",
      ukNote: "🇬🇧 Британия: спокойная лондонская дикция с чёткими согласными."
    }
  ];

  const list = document.getElementById('accent-phrases-list');
  list.innerHTML = phrases.map(p => `
    <div style="background:#121218;border:1px solid #27272a;border-radius:8px;padding:11px 14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;flex-wrap:wrap;">
        <span style="font-size:14px;font-weight:800;color:#fff;">"${p.en}"</span>
        <div style="display:flex;gap:5px;">
          <button onclick="speakWithAccent(\`${p.en}\`, 'US', false)" style="padding:4px 9px;background:#0c4a6e;border:1px solid #38bdf8;border-radius:5px;color:#fff;font-size:10.5px;font-weight:bold;cursor:pointer;">🇺🇸 США</button>
          <button onclick="speakWithAccent(\`${p.en}\`, 'GB', false)" style="padding:4px 9px;background:#3f1d2e;border:1px solid #fb7185;border-radius:5px;color:#fff;font-size:10.5px;font-weight:bold;cursor:pointer;">🇬🇧 UK</button>
          <button onclick="speakWithAccent(\`${p.en}\`, 'US', true)" style="padding:4px 7px;background:#18181b;border:1px solid #52525b;border-radius:5px;color:#d4d4d8;font-size:10.5px;cursor:pointer;">🐢</button>
          <button onclick="recordShadowingVoice(this)" style="padding:4px 8px;background:#141419;border:1px solid #52525b;border-radius:5px;color:#a7f3d0;font-size:10.5px;font-weight:bold;cursor:pointer;">🎤 СРАВНИТЬ</button>
        </div>
      </div>
      <div style="font-size:11px;color:#7dd3fc;">${p.usNote}</div>
      <div style="font-size:11px;color:#fda4af;margin-top:2px;">${p.ukNote}</div>
    </div>
  `).join('');
}

setTimeout(() => {
  const grp = document.querySelector('#os-nav-tabs .os-tab-group');
  if (grp && !document.getElementById('btn-accent-studio')) {
    const b = document.createElement('button');
    b.id = 'btn-accent-studio';
    b.className = 'os-tab';
    b.style.borderColor = '#38bdf8';
    b.style.color = '#7dd3fc';
    b.innerText = '🎙️ АКЦЕНТЫ США/UK';
    b.onclick = openAccentTrainerModal;
    grp.appendChild(b);
  }
}, 900);


