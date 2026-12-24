(function(){
  const KEY_STORE = 'abyss_gemini_api_key_v95';
  const MDL_STORE = 'abyss_gemini_model_v95';

  window.getCloudKey = () => (localStorage.getItem(KEY_STORE) || '').trim();
  window.getCloudModel = () => localStorage.getItem(MDL_STORE) || 'auto';

  window.callCloudUniversal = async function(sysPrompt, userPrompt, jsonMode = false) {
    const key = window.getCloudKey();
    if (!key) return null;

    // 1. Ветка GROQ API (ключи gsk_...) — огромная модель Llama 3.3 70B (0.3 сек)
    if (key.startsWith('gsk_')) {
      const groqUrl = 'https://api.groq.' + 'com/openai/v1/chat/completions';
      const body = {
        model: 'llama-3.3-70b-versatile',
        temperature: 0.65,
        max_tokens: 450,
        messages: [
          { role: 'system', content: sysPrompt },
          { role: 'user', content: userPrompt }
        ]
      };
      if (jsonMode) body.response_format = { type: 'json_object' };
      try {
        const r = await fetch(groqUrl, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key }, body: JSON.stringify(body) });
        if (!r.ok) return null;
        const data = await r.json();
        return data.choices?.[0]?.message?.content?.trim() || null;
      } catch (e) { return null; }
    }

    // 2. Ветка GOOGLE GEMINI API (ключи AIza...)
    const mdl = window.getCloudModel().startsWith('gemini') ? window.getCloudModel() : 'gemini-2.5-flash-lite';
    const gemUrl = 'https://generativelanguage.' + `https://googleapis.com{mdl}:generateContent?key=${encodeURIComponent(key)}`;
    const gBody = {
      systemInstruction: { parts: [{ text: sysPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 450 }
    };
    if (jsonMode) gBody.generationConfig.responseMimeType = 'application/json';
    try {
      const r = await fetch(gemUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(gBody) });
      if (!r.ok) return null;
      const data = await r.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
    } catch (e) { return null; }
  };

  const origAi = window.ai;
  window.ai = async function(md, sy, us, tk) {
    if (window.getCloudKey()) {
      const ans = await window.callCloudUniversal(sy, us, false);
      if (ans) return ans;
    }
    return origAi ? await origAi(md, sy, us, tk) : null;
  };

  const origFetch = window.fetch;
  window.fetch = async function(url, opts) {
    if (String(url || '').includes('11434/api/chat') && window.getCloudKey() && opts && opts.body) {
      try {
        const p = JSON.parse(opts.body);
        const sysMsg = (p.messages?.find(m => m.role === 'system') || {}).content || '';
        const usrMsg = (p.messages?.find(m => m.role === 'user') || {}).content || '';
        const txt = await window.callCloudUniversal(sysMsg, usrMsg, p.format === 'json');
        if (txt) return new Response(JSON.stringify({ message: { content: txt } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      } catch (e) {}
    }
    return origFetch.apply(this, arguments);
  };

  window.openCloudSettings95 = function() {
    let m = document.getElementById('modal-cloud-95');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-cloud-95';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(4,5,8,0.96);z-index:99999;display:flex;align-items:center;justify-content:center;color:#f3f4f6;font-family:Segoe UI,Consolas';
      document.body.appendChild(m);
    }
    const curKey = window.getCloudKey();
    m.innerHTML = `<div style="width:520px;max-width:94vw;border:1px solid #f97316;background:#0a0d14;padding:22px;border-radius:6px;box-shadow:0 0 40px rgba(249,115,22,0.25)">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:10px">
        <b style="color:#fb923c;font-size:16px">⚡ ОБЛАЧНЫЙ МОЗГ (GROQ 70B / GEMINI) + OLLAMA</b>
        <button class="btn" onclick="document.getElementById('modal-cloud-95').style.display='none'">✕</button>
      </div>
      <div style="font-size:12px;color:#94a3b8;margin-top:10px;line-height:1.45">
        Вставь бесплатный ключ <b>Groq API</b> (начинается на <code>gsk_...</code> — подключает огромную модель <b>Llama 3.3 70B</b> со скоростью 0.3 сек) или ключ <b>Google Gemini</b> (<code>AIza...</code>).<br>
        • Система сама определит платформу по ключу. Если очистить — работает локальная <b>Ollama</b>.
      </div>
      <input id="cl-key-inp" type="password" value="${curKey}" placeholder="gsk_... или AIzaSy..." style="width:100%;box-sizing:border-box;margin-top:10px;background:#111521;border:1px solid #f97316;color:#fff;padding:10px;font-size:13.5px">
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="btn" style="flex:1;background:#ea580c;border-color:#fb923c;padding:10px" id="cl-save">✔ СОХРАНИТЬ И АКТИВИРОВАТЬ</button>
        <button class="btn" style="background:#450a0a;border-color:#ef4444;padding:10px" id="cl-clear">ОЧИСТИТЬ (ТОЛЬКО OLLAMA)</button>
      </div>
    </div>`;
    m.style.display = 'flex';
    document.getElementById('cl-save').onclick = () => { localStorage.setItem(KEY_STORE, document.getElementById('cl-key-inp').value.trim()); m.style.display = 'none'; updateCloudBtn(); };
    document.getElementById('cl-clear').onclick = () => { localStorage.removeItem(KEY_STORE); m.style.display = 'none'; updateCloudBtn(); };
  };

  function updateCloudBtn() {
    const b = document.getElementById('btn-cloud-95');
    if (!b) return;
    const k = window.getCloudKey();
    b.innerText = k ? (k.startsWith('gsk_') ? '⚡ GROQ 70B: АКТИВЕН' : '☁️ GEMINI: АКТИВЕН') : '🔑 API-КЛЮЧ (70B ОБЛАКО)';
    b.style.background = k ? '#9a3412' : '#1e293b';
    b.style.borderColor = k ? '#fb923c' : '#64748b';
  }

  setInterval(() => {
    const neat = document.getElementById('neat-hub-62');
    if (neat && !document.getElementById('btn-cloud-95')) {
      const left = neat.querySelector('div');
      if (left) {
        const b = document.createElement('button'); b.id = 'btn-cloud-95'; b.className = 'btn';
        b.onclick = () => window.openCloudSettings95();
        left.appendChild(b);
        updateCloudBtn();
      }
    }
  }, 600);
})();
