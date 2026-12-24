// === 11-Е ИЗМЕРЕНИЕ 500X (9e9e9 IQ): БЕСКОНЕЧНЫЙ СПЛАВ ВСЕХ ИЗУЧЕННЫХ НАВЫКОВ + ИИ ===
let absorbedKnowledge = JSON.parse(localStorage.getItem('absorbed_knowledge_11d') || '[]');
let polymathCrystals = Number(localStorage.getItem('polymath_crystals_11d') || 0);

const defaultAbsorbedPool = [
  { id: "PHYS_V2", domain: "Физика (v²)", name: "Квадратичный рост импульса", rule: "Удвоение скорости давления увеличивает тормозной путь в 4 раза" },
  { id: "MATH_PCT", domain: "Математика", name: "Асимметрия процентов (-50%/+50%)", rule: "Уменьшение базы делает возврат невозможным без пересчёта (-25%)" },
  { id: "PSYCH_FOG", domain: "Психология", name: "Щит «Туман» и Вопрос «Как?»", rule: "Согласие с вероятностью + перевод ответственности ломают агрессию" },
  { id: "FACE_MICRO", domain: "Невербалика", name: "Асимметрия презрения", rule: "Односторонняя ухмылка выдаёт скрытое чувство превосходства" },
  { id: "MIRROR_180", domain: "Зазеркалье", name: "Ментальная ротация 180°", rule: "Взгляд на ситуацию вверх ногами отключает автопилот мозга" },
  { id: "LOGIC_HANLON", domain: "Логика", name: "Бритва Хэнлона", rule: "Не ищи злой умысел там, где сработала обычная невнимательность" },
  { id: "GAME_THEORY", domain: "Теория игр", name: "Выход из ложной дилеммы", rule: "Когда навязывают 2 плохих выбора — создай 3-й мета-вопросом" },
  { id: "THERMO_LAW", domain: "Термодинамика", name: "Закон охлаждения Ньютона", rule: "Чем выше накал эмоций, тем быстрее уходит энергия — пауза остужает конфликт" }
];

function saveAbsorbed11D() {
  localStorage.setItem('absorbed_knowledge_11d', JSON.stringify(absorbedKnowledge));
  localStorage.setItem('polymath_crystals_11d', polymathCrystals);
}

function absorbSkill11D(id, domain, name, rule) {
  if (!absorbedKnowledge.some(k => k.id === id)) {
    absorbedKnowledge.push({ id, domain, name, rule });
    saveAbsorbed11D();
  }
}

if (absorbedKnowledge.length < defaultAbsorbedPool.length) {
  defaultAbsorbedPool.forEach(item => absorbSkill11D(item.id, item.domain, item.name, item.rule));
}

// Авто-поглощение любых новых навыков из основной игры
if (typeof triggerHit === 'function') {
  const prevHit11D = triggerHit;
  triggerHit = function(isGood, msg) {
    if (isGood && curSc && curSc.name) {
      absorbSkill11D("SC_" + curSc.name.slice(0, 20), curSc.blockTitle || "Тактика", curSc.name, curSc.briefing || "Нестандартный контрудар");
    }
    prevHit11D(isGood, msg);
  };
}

let hybrid11DPhase = 0;
let hybrid11DMathAns = "75";

// Процедурный генератор гибридных сценариев (скрещивает 3 случайные науки + Зазеркалье + Математику)
function buildProcedural11DHybrid() {
  const shuf = [...absorbedKnowledge].sort(() => Math.random() - 0.5);
  const s1 = shuf[0], s2 = shuf[1], s3 = shuf[2] || defaultAbsorbedPool[0];

  const speedMult = [2, 3, 4][Math.floor(Math.random() * 3)];
  const mathAns = String(speedMult * speedMult);

  const mirrorTips = [
    "НЕ СТАЛКИВАЙСЯ В ЛОБ ПЕРЕНАПРАВЬ ИМПУЛЬС",
    "СПЕШКА ГЛАВНОЕ ОРУЖИЕ ЛЮБОГО МАНИПУЛЯТОРА",
    "КТО ЗАДАЕТ ВОПРОСЫ ТОТ ВЕДЕТ ДИАЛОГ",
    "ОТДЕЛИ ФАКТЫ ОТ ЭМОЦИЙ И ПРОВЕРЬ ЦИФРЫ"
  ];
  const tip180 = mirrorTips[Math.floor(Math.random() * mirrorTips.length)];

  const masks = ["КУКЛОВОД 11D", "ТЕХНО-ГАЗЛАЙТЕР", "АРХИТЕКТОР ПАРАДОКСОВ", "СИНТЕТИЧЕСКАЯ ТЕНЬ"];
  const bossName = masks[Math.floor(Math.random() * masks.length)];

  return {
    comboTitle: `СПЛАВ [${s1.domain} + ${s2.domain} + ${s3.domain}]`,
    boss: `${bossName} [КРИСТАЛЛОВ ПОЛИМАТА: ${polymathCrystals}]`,
    story: `СИНТЕЗ ТВОЕГО ОПЫТА (${absorbedKnowledge.length} НАВЫКОВ В ПАМЯТИ):\nДвижок объединил твои знания: «${s1.name}», «${s2.name}» и «${s3.name}».\n\nШАГ 1 (РАСЧЁТ + ЗАЗЕРКАЛЬЕ): Противник ускорил давление в ${speedMult} раза (во сколько раз вырос тормозной путь по формуле v²?) и зашифровал подсказку вверх ногами. Впиши число ответа в строку снизу!`,
    quote: `<div style="transform:rotate(180deg);text-align:center;font-size:16.5px;font-weight:900;color:#f0abfc;padding:8px;">${tip180}</div>`,
    mathAns: mathAns,
    best: [1, 2, 3],
    insight: `ФОРМУЛА ПЕРЕНОСА 11D: Объединив [${s1.domain}] и [${s2.domain}], ты перестал реагировать на автопилоте. Закон «${s1.rule}» работает и в физике, и в психологии конфликтов!`
  };
}

let active11DObj = null;

async function launch11thDimensionSynthesis() {
  if (!gameStarted) {
    document.getElementById('start-screen').style.display = 'none';
    gameStarted = true;
    isPaused = false;
  }

  active11DObj = buildProcedural11DHybrid();
  hybrid11DPhase = 1;
  hybrid11DMathAns = active11DObj.mathAns;
  st.bossHp = 100;
  timeLeft = 60;
  readingPause = true;

  curSc = {
    type: "dimension_11_500x",
    optic: "inv",
    blockTitle: `11-Е ИЗМЕРЕНИЕ 500X // ПОЛИМАТ (${absorbedKnowledge.length} НАВЫКОВ)`,
    name: active11DObj.comboTitle,
    boss: active11DObj.boss,
    story: active11DObj.story,
    quote: active11DObj.quote,
    best: active11DObj.best,
    briefing: active11DObj.insight,
    example: "«Похоже, ты пытаешься ускорить давление. Как именно изменятся факты, если мы проверим их спокойно?»"
  };

  document.getElementById('arena-sector').innerText = `${curSc.blockTitle} // ${curSc.name}`;
  document.getElementById('boss-tag').innerText = `СУБЪЕКТ: ${curSc.boss}`;
  document.getElementById('situation-story').innerText = curSc.story;
  document.getElementById('boss-direct-speech').innerHTML = curSc.quote;
  document.getElementById('analysis-feedback').innerHTML = `<span style="color:#f0abfc;font-weight:bold;">🌌 ЭТАП 1/2 (11D): Впиши точное число расчёта (v²) в строку снизу! (Таймер на паузе, пока читаешь)</span>`;
  updateUI();
}

const prevSend11D500x = sendCustomReply;
sendCustomReply = async function() {
  if (curSc && curSc.type === "dimension_11_500x" && hybrid11DPhase === 1) {
    const inp = document.getElementById('player-text');
    const txt = inp.value.trim();
    if (!txt) return;
    inp.value = '';

    if (txt === hybrid11DMathAns) {
      hybrid11DPhase = 2;
      st.bossHp = 50;
      timeLeft = 50;
      document.getElementById('situation-story').innerText = `ЭТАП 2/2 (НЕСТАНДАРТНЫЙ КОНТРУДАР 11D):\nРасчёт (${hybrid11DMathAns}x) подтверждён! Теперь противник сменил маску и давит ультиматумом: «Выбирай одно из двух прямо сейчас или уходи!»\n\nПримени любой нестандартный приём (Инверсный саботаж, Вопрос «Как?» или Щит «Туман») карточкой снизу!`;
      document.getElementById('boss-direct-speech').innerHTML = "«Я загнал тебя в угол! У тебя нет выхода!»";
      document.getElementById('analysis-feedback').innerHTML = `<span style="color:#38bdf8;font-weight:bold;">✔ РАСЧЁТ ПОДТВЕРЖДЁН! Теперь нанеси нестандартный удар карточкой снизу!</span>`;
      updateUI();
    } else {
      document.getElementById('analysis-feedback').innerHTML = `<span style="color:#ef4444;">✘ Неточное число! Вспомни формулу v² (если скорость выросла в N раз, путь растёт в N × N раз).</span>`;
    }
    return;
  }
  await prevSend11D500x();
};

const prevHit11D500x = triggerHit;
triggerHit = function(isGood, msg) {
  if (curSc && curSc.type === "dimension_11_500x" && hybrid11DPhase === 2) {
    if (isGood) {
      hybrid11DPhase = 0;
      st.bossHp = 0;
      st.hp = 100;
      polymathCrystals++;
      const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 1500;
      localStorage.setItem('singularity_iq_bonus', curSIQ);
      st.lat = Math.min(100, st.lat + 5);
      st.calc = Math.min(100, st.calc + 5);
      st.lie = Math.min(100, st.lie + 5);
      saveAbsorbed11D();
      saveSt();
      updateUI();
      document.getElementById('analysis-feedback').innerHTML = `<span style="color:#10b981;font-weight:900;">👑 КРИСТАЛЛ ПОЛИМАТА #${polymathCrystals} СОЗДАН! +1 500 S-IQ • ${curSc.briefing}</span>`;
      setTimeout(() => loadNextScene(), 3200);
      return;
    }
  }
  prevHit11D500x(isGood, msg);
};
