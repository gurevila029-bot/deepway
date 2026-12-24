(function(){
  const SIEGE_KEY = 'abyss_boss_siege_v83';
  const TABOO_POOL = ['просто', 'ну', 'потому что', 'извини', 'как бы', 'наверное', 'пожалуйста', 'не знаю'];

  function loadSiege() {
    return JSON.parse(localStorage.getItem(SIEGE_KEY) || '{"level":1,"pastTactics":[],"weakMoves":[],"trophies":[]}');
  }
  function saveSiege(s) { localStorage.setItem(SIEGE_KEY, JSON.stringify(s)); }

  let activeSiege = null;

  function renderSiegeHud() {
    if (!activeSiege) return;
    let hud = document.getElementById('siege-hud-83');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'siege-hud-83';
      hud.style.cssText = 'margin-top:10px;background:#0a0b12;border:1px solid #dc2626;padding:12px;border-radius:4px;font-size:12.5px;';
      const sitBox = document.getElementById('as')?.parentNode;
      if (sitBox) sitBox.parentNode.insertBefore(hud, sitBox.nextSibling);
    }
    const s = activeSiege;
    hud.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:8px;flex-wrap:wrap;gap:8px">
        <div><span style="background:#7f1d1d;color:#fecaca;padding:2px 8px;font-weight:800;font-size:11px">УРОВЕНЬ БОССА: ${s.level}</span> <b style="color:#f87171;font-size:14px;margin-left:6px">${s.bossName}</b></div>
        <div style="color:#fbbf24;font-weight:800">ОСАДА: РАУНД ${s.round} / 7</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-top:8px;font-size:11.5px;color:#cbd5e1">
        <div><b>Психотип:</b> ${s.archetype}</div>
        <div><b>Скрытая цель:</b> ${s.hiddenGoal}</div>
        <div style="color:#fca5a5"><b>🚫 Табу-слово боя:</b> «${s.taboo}» (штраф при вводе)</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px">
        <div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:#f87171"><span>🛡️ ЗАЩИТА БОССА</span><span>${s.bossHp}%</span></div>
          <div style="height:6px;background:#1f1216;margin-top:3px"><div style="height:100%;width:${s.bossHp}%;background:#ef4444;transition:width 0.3s"></div></div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:#38bdf8"><span>🧠 ТВОЯ ВЫДЕРЖКА</span><span>${s.playerHp}%</span></div>
          <div style="height:6px;background:#0f172a;margin-top:3px"><div style="height:100%;width:${s.playerHp}%;background:#0ea5e9;transition:width 0.3s"></div></div>
        </div>
      </div>
    `;
  }
  window.startBossSiege83 = async function(isRevenge = false) {
    const db = loadSiege();
    const lvl = db.level || 1;
    const taboo = TABOO_POOL[(lvl + Date.now()) % TABOO_POOL.length];
    const reqScore = Math.min(8.5, Number((5.6 + (lvl - 1) * 0.35).toFixed(1)));
    const memNote = (isRevenge && db.pastTactics.length) ? `Игрок уже пробовал: [${db.pastTactics.slice(-2).join('; ')}] — закрой эти лазейки!` : '';

    activeSiege = {
      level: lvl, round: 1, bossHp: 100, playerHp: 100, taboo, reqScore,
      bossName: `Генерация Босса Ур.${lvl}...`, archetype: 'Адаптивный стратег', hiddenGoal: 'Перехват контроля',
      history: []
    };

    const modeObj = ['arc', `💀 ОСАДА БОССА // УРОВЕНЬ ${lvl}`, `Порог раунда: ${reqScore}/10`, 'Подготовка досье противника...', 'Обнулить защиту Босса за 7 раундов без потери выдержки.', 'ФОРМУЛА: [Холодный факт] + [Отсутствие табу-слов] + [Точный вопрос/условие]'];
    if (window.openM) window.openM(modeObj);
    renderSiegeHud();

    const model = lvl >= 4 ? 'qwen2.5-coder:14b' : 'qwen2.5:3b';
    if (window.ai) {
      const r = await window.ai(model,
        `Создай уникального, хитрого Босса-оппонента Уровня ${lvl} (сложность ${lvl}/10) для жёстких жизненных переговоров или допроса. ${memNote} Ответь строго в 5 строках:\nИМЯ: (титул и имя Босса)\nПСИХОТИП: (его стиль в 4 словах)\nЦЕЛЬ: (его скрытый мотив в 5 словах)\nСИТУАЦИЯ: (жёсткая вводная и первый удар от 1-го лица, 2-3 предложения)\nЗАДАЧА: (что должен сделать игрок)`,
        `Босс Ур.${lvl}`, 210
      );
      if (r && activeSiege) {
        const getL = p => (r.split('\n').find(x => x.toUpperCase().startsWith(p)) || '').replace(new RegExp('^' + p + '\\s*', 'i'), '').trim();
        activeSiege.bossName = getL('ИМЯ:') || `Архитектор Тени (Ур.${lvl})`;
        activeSiege.archetype = getL('ПСИХОТИП:') || 'Холодный манипулятор';
        activeSiege.hiddenGoal = getL('ЦЕЛЬ:') || 'Продавить на невыгодные условия';
        const sit = getL('СИТУАЦИЯ:') || '«У нас нет времени на долгие разговоры. Либо принимаешь мои условия сейчас, либо мы закрываем тему навсегда.»';
        const goal = getL('ЗАДАЧА:') || 'Выдержать 7-раундовую осаду и обнулить защиту Босса.';
        document.getElementById('as').innerText = sit;
        document.getElementById('ag').innerHTML = `🎯 <b>ЦЕЛЬ ОСАДЫ (Порог раунда ≥${reqScore}/10):</b> ${goal}`;
        renderSiegeHud();
      }
    }
  };

  const origGo = window.go;
  window.go = async function() {
    if (!activeSiege) return origGo ? origGo() : null;
    const inp = document.getElementById('inp'), ch = document.getElementById('chat');
    const txt = inp.value.trim(); if (!txt) return; inp.value = '';
    const s = activeSiege;

    const usedTaboo = txt.toLowerCase().includes(s.taboo);
    const vocab = JSON.parse(localStorage.getItem('abyss_vocab_999') || '[]');
    const usedStrong = vocab.some(v => txt.toLowerCase().includes((v.split('→')[1] || '').trim().slice(0, 12).toLowerCase()) && v.length > 5);

    ch.innerHTML += `<div style="background:#141419;padding:8px;border-right:3px solid #60a5fa;text-align:right"><div style="font-size:10.5px;color:#fbbf24">ОСАДА УР.${s.level} • РАУНД ${s.round}/7</div><b>[ТЫ]:</b> ${txt}${usedTaboo ? `<div style="color:#ef4444;font-size:11px">🚫 ИСПОЛЬЗОВАНО ТАБУ-СЛОВО «${s.taboo}»!</div>` : ''}</div>`;
    const box = document.createElement('div');
    box.style.cssText = 'background:#11090c;padding:10px;border-left:3px solid #ef4444;font-size:13px;line-height:1.45';
    box.innerHTML = '<i>⚡ Босс просчитывает контр-удар...</i>';
    ch.appendChild(box); ch.scrollTop = ch.scrollHeight;

    s.history.push(`Игрок (Р${s.round}): ${txt}`);
    const phaseNote = s.bossHp <= 30 ? 'У тебя осталось мало защиты! Включи режим ВА-БАНК или предложи отравленный компромисс с подвохом!' : (s.level >= 3 && (s.round === 3 || s.round === 5)) ? 'Вбрось ВНЕЗАПНОЕ КРИТИЧЕСКОЕ СОБЫТИЕ посреди спора (новый факт или жёсткий лимит времени)!' : 'Держи оборону и бей в уязвимости игрока.';
    const sys = `Ты Босс Уровня ${s.level} (${s.bossName}, ${s.archetype}). Скрытая цель: ${s.hiddenGoal}. ${phaseNote} История: [${s.history.slice(-4).join(' | ')}]. Оцени ход игрока строго (порог ${s.reqScore}/10). Ответь в 4 строках:\nОЦЕНКА: X/10 — (жёсткая реплика Босса от 1-го лица)\nАНАЛИЗ: (где игрок просел или пробил защиту)\nСЛОВАРЬ: (замена слабого слова: было -> стало)\nТРОФЕЙ: (1 коронный приём Босса в 1 фразе)`;

    const mdl = (s.round >= 6 || s.level >= 4) ? 'qwen2.5-coder:14b' : 'qwen2.5:3b';
    let r = window.ai ? await window.ai(mdl, sys, txt, 200) : null;
    if (!r) r = `ОЦЕНКА: 6.0/10 — «Неплохая попытка, но этого мало, чтобы сдвинуть меня с места. Что дальше?»\nАНАЛИЗ: Позиция удержана, но не хватает давления.\nСЛОВАРЬ: «давай / сделаем» → «Фиксируем этот регламент»\nТРОФЕЙ: «Тот, кто спешит, всегда платит вдвое.»`;

    const sc = parseFloat((r.match(/(\d+(?:[.,]\d+)?)\s*\/\s*10/) || [0, 5.5])[1].replace(',', '.'));
    const dmg = sc >= s.reqScore ? Math.round((sc - s.reqScore + 1.5) * 14 * (usedStrong ? 1.4 : 1)) : 0;
    const selfDmg = (sc < s.reqScore ? Math.round((s.reqScore - sc + 1) * 16) : 0) + (usedTaboo ? 15 : 0);

    s.bossHp = Math.max(0, s.bossHp - dmg);
    s.playerHp = Math.max(0, s.playerHp - selfDmg);
    renderSiegeHud();

    const db = loadSiege();
    db.pastTactics.push(txt.slice(0, 60));
    if (db.pastTactics.length > 10) db.pastTactics.shift();

    let endHtml = '';
    if (s.bossHp <= 0 || (s.round >= 7 && s.bossHp < s.playerHp)) {
      db.level = s.level + 1;
      const trophy = (r.split('\n').find(x => x.startsWith('ТРОФЕЙ:')) || '').replace(/^ТРОФЕЙ:\s*/, '');
      if (trophy) {
        const vb = JSON.parse(localStorage.getItem('abyss_vocab_999') || '[]');
        vb.unshift(`[ТРОФЕЙ БОССА УР.${s.level}] ${trophy}`);
        localStorage.setItem('abyss_vocab_999', JSON.stringify(vb));
      }
      if (window.updateElo63) window.updateElo63('arc', 9.5, 1300 + s.level * 60);
      saveSiege(db);
      endHtml = `<div style="margin-top:8px;padding:8px;background:#064e3b;color:#d1fae5">🏆 <b>БОСС ПОВЕРЖЕН!</b> Открыт <b>Уровень ${db.level}</b>. Коронный приём Босса добавлен в Словарь и Суфлёр. <button class="btn" style="margin-left:8px" onclick="window.startBossSiege83(false)">⚔️ СЛЕДУЮЩИЙ УРОВЕНЬ (${db.level})</button></div>`;
      activeSiege = null;
    } else if (s.playerHp <= 0 || s.round >= 7) {
      db.weakMoves.unshift(txt);
      saveSiege(db);
      if (window.updateElo63) window.updateElo63('arc', 3.0, 1200);
      endHtml = `<div style="margin-top:8px;padding:8px;background:#450a0a;color:#fecaca">💀 <b>ОСАДА ПРОИГРАНА (Ур.${s.level}).</b> Босс запомнил твою тактику и ждёт реванша! <button class="btn" style="margin-left:8px" onclick="window.startBossSiege83(true)">🔄 РЕВАНШ (БОСС ПОМНИТ ХОДЫ)</button></div>`;
      activeSiege = null;
    } else {
      s.round++;
      endHtml = `<div style="margin-top:6px;font-size:11.5px;color:#fbbf24">⚔️ Урон по Боссу: -${dmg}% | Потеря выдержки: -${selfDmg}% • Переход к Раунду ${s.round}/7</div>`;
    }

    box.innerHTML = `<div>${r.replace(/\n/g, '<br>')}</div>${endHtml}`;
    ch.scrollTop = ch.scrollHeight;
  };

  setInterval(() => {
    const menus = document.querySelectorAll('#neat-hub-62 .dd62-m');
    if (menus[0] && !menus[0].dataset.siege83) {
      menus[0].dataset.siege83 = '1';
      const lvl = loadSiege().level || 1;
      const item = document.createElement('div');
      item.className = 'dd62-i';
      item.innerHTML = `<span style="color:#f87171;font-weight:800">👑 Осада Босса (Уровень ${lvl})</span><span style="color:#fbbf24;font-size:10px">7 РАУНДОВ</span>`;
      item.onclick = () => window.startBossSiege83(false);
      menus[0].insertBefore(item, menus[0].firstChild);
    }
  }, 800);
})();
