(function(){
  const TWIN_KEY = 'abyss_twin_memory_v1';
  const FACTS_KEY = 'abyss_twin_facts_v1';

  function getPhrases() {
    return JSON.parse(localStorage.getItem(TWIN_KEY) || '[]');
  }
  function saveUserPhrase(txt) {
    if (!txt || txt.length < 2 || txt.toLowerCase().startsWith('не знаю')) return;
    const arr = getPhrases();
    if (!arr.includes(txt)) {
      arr.unshift(txt);
      if (arr.length > 80) arr.pop();
      localStorage.setItem(TWIN_KEY, JSON.stringify(arr));
    }
  }

  // Автоматически перехватываем все твои сообщения в основном чате, чтобы Двойник учился на них
  const chatObs = new MutationObserver(() => {
    document.querySelectorAll('#chat div[style*="text-align:right"]').forEach(div => {
      if (!div.dataset.twinLearned) {
        div.dataset.twinLearned = '1';
        const clean = div.innerText.replace(/^\[ТЫ\]:\s*/, '').trim();
        saveUserPhrase(clean);
      }
    });
  });

  window.openTwinModal = function() {
    let m = document.getElementById('modal-twin-999');
    if (!m) {
      m = document.createElement('div');
      m.id = 'modal-twin-999';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(5,5,8,0.98);z-index:99999;padding:18px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas;';
      document.body.appendChild(m);
    }
    const phrases = getPhrases();
    const facts = localStorage.getItem(FACTS_KEY) || '';
    const syncPct = Math.min(100, Math.round(phrases.length * 2.5 + (facts.length > 10 ? 20 : 0)));

    m.innerHTML = `<div style="max-width:960px;margin:0 auto;border:1px solid #06b6d4;background:#090d12;padding:18px;box-shadow:0 0 25px rgba(6,182,212,0.25);">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #155e75;padding-bottom:10px;">
        <div>
          <b style="color:#22d3ee;font-size:17px;">🪞 МОЙ ДВОЙНИК // КЛОН ТВОЕЙ МАНЕРЫ ОБЩЕНИЯ</b>
          <div style="font-size:11.5px;color:#67e8f9;margin-top:2px;">Синхронизация стиля: <b>${syncPct}%</b> | Изучено твоих фраз: <b>${phrases.length}</b> (говорит ТОЛЬКО на твоей базе)</div>
        </div>
        <button class="btn" onclick="document.getElementById('modal-twin-999').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:14px;margin-top:12px;">
        <div style="background:#0c131a;border:1px solid #164e63;padding:12px;display:flex;flex-direction:column;gap:8px;">
          <b style="color:#38bdf8;font-size:13px;">🧠 БАЗА ЗНАНИЙ И СЛОВЕЧЕК (ТОЛЬКО ТО, ЧТО ЗНАЕШЬ ТЫ):</b>
          <div style="font-size:11px;color:#9ca3af;">Впиши сюда свои факты, правила, любимые слова и убеждения. Двойник не будет использовать ничего за пределами этого списка:</div>
          <textarea id="twin-facts" rows="7" placeholder="Например: Я не терплю воду и долгие уговоры. Мои главные темы: нейросети, тактика, быстрые решения. Люблю короткие, прямые фразы..." style="width:100%;box-sizing:border-box;background:#06090d;border:1px solid #0891b2;color:#fff;padding:8px;font-size:12.5px;">${facts}</textarea>
          <button class="btn" style="background:#0e7490;border-color:#22d3ee;" id="twin-save-facts">💾 СОХРАНИТЬ В МОЗГ ДВОЙНИКА</button>
          <div style="font-size:11px;color:#67e8f9;margin-top:4px;"><b>Последние запомненные твои фразы:</b><br><span style="color:#9ca3af">${phrases.slice(0, 6).join(' • ') || 'Пока пусто — пиши в чат, и он запомнит!'}</span></div>
        </div>

        <div style="background:#06090d;border:1px solid #164e63;padding:12px;display:flex;flex-direction:column;">
          <b style="color:#22d3ee;font-size:13px;margin-bottom:6px;">💬 СПАРРИНГ С САМИМ СОБОЙ (100% ТВОЙ СТИЛЬ):</b>
          <div id="twin-chat" style="flex:1;min-height:240px;max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:8px;background:#040608;border:1px solid #1e293b;">
            <div style="color:#9ca3af;font-size:12px;">Напиши что-нибудь своему Двойнику — он ответит твоими же словами, длиной фраз и логикой.</div>
          </div>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <input id="twin-inp" placeholder="Напиши своему двойнику..." style="flex:1;background:#0c131a;border:1px solid #06b6d4;color:#fff;padding:10px;font-size:13.5px;">
            <button class="btn" style="background:#0e7490;border-color:#22d3ee;" id="twin-send">ОТПРАВИТЬ</button>
          </div>
        </div>
      </div>
    </div>`;
    m.style.display = 'block';

    document.getElementById('twin-save-facts').onclick = function() {
      localStorage.setItem(FACTS_KEY, document.getElementById('twin-facts').value);
      this.innerText = '✔ ЗАГРУЖЕНО В ДВОЙНИКА!';
      setTimeout(() => { this.innerText = '💾 СОХРАНИТЬ В МОЗГ ДВОЙНИКА'; }, 1500);
    };

    const tInp = document.getElementById('twin-inp');
    const tChat = document.getElementById('twin-chat');
    tInp.onkeydown = (e) => { if (e.key === 'Enter') document.getElementById('twin-send').click(); };

    document.getElementById('twin-send').onclick = async () => {
      const msg = tInp.value.trim();
      if (!msg) return;
      tInp.value = '';
      saveUserPhrase(msg);
      tChat.innerHTML += `<div style="background:#0f172a;padding:7px;border-right:3px solid #38bdf8;text-align:right"><b>[ТЫ]:</b> ${msg}</div>`;
      const rid = 'tw' + Date.now();
      tChat.innerHTML += `<div id="${rid}" style="background:#08161c;padding:8px;border-left:3px solid #22d3ee"><i>⚡ Двойник подбирает твои словечки...</i></div>`;
      tChat.scrollTop = tChat.scrollHeight;

      const curPhrases = getPhrases().slice(0, 25).join(' | ');
      const curFacts = document.getElementById('twin-facts').value.trim();

      const sysTwin = `Ты — цифровой ДВОЙНИК пользователя. Твоя задача — на 100% копировать его манеру речи, длину предложений, лексику, сленг и логику.
ЖЕСТКОЕ ПРАВИЛО:
1. Говори ТОЛЬКО на основе его базы знаний и примеров его фраз ниже. Не выдумывай посторонних фактов, книжных советов и канцеляризмов!
2. Повторяй его стиль построения фраз (коротко, прямо, без воды, с его интонацией).
ПРИМЕРЫ ЕГО РЕАЛЬНЫХ ФРАЗ: [${curPhrases || msg}]
БАЗА ЗНАНИЙ ПОЛЬЗОВАТЕЛЯ: [${curFacts || 'Опирайся только на его фразы выше'}]`;

      let reply = null;
      if (window.streamOllama) {
        reply = await window.streamOllama('qwen2.5:0.5b', sysTwin, msg, (part) => {
          document.getElementById(rid).innerHTML = `<b>[🪞 ДВОЙНИК]:</b> ${part}`;
          tChat.scrollTop = tChat.scrollHeight;
        }, 90);
      } else if (window.ai) {
        reply = await window.ai('qwen2.5:0.5b', sysTwin, msg, 90);
      }
      document.getElementById(rid).innerHTML = `<b>[🪞 ДВОЙНИК]:</b> ${reply || msg}`;
      tChat.scrollTop = tChat.scrollHeight;
    };
  };

  setInterval(() => {
    const radarBtn = document.getElementById('btn-radar-999');
    if (radarBtn && !document.getElementById('btn-twin-999')) {
      const tb = document.createElement('button');
      tb.id = 'btn-twin-999';
      tb.className = 'btn';
      tb.style.cssText = 'background:#083344;border-color:#06b6d4;color:#cffafe;';
      tb.innerText = '🪞 МОЙ ДВОЙНИК';
      tb.onclick = () => window.openTwinModal();
      radarBtn.parentNode.insertBefore(tb, radarBtn);
    }
  }, 400);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) chatObs.observe(ch, { childList: true, subtree: true });
  });
})();
