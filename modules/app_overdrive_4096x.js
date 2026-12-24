// === СИНГУЛЯРНОСТЬ ОМЕГА 4096X: ПЕРВЫЕ ПРИНЦИПЫ (ДО АТОМОВ), ВТОРОЙ ХОД И 17 РЕЖИМОВ УМА ===
const thinkingLenses4096X = [
  { name: "Латеральное (Взлом шаблона)", tip: "Запрети прямой спор — обойди условие сбоку или переверни его в свою пользу." },
  { name: "Инверсное (От обратного)", tip: "Подумай, что гарантированно провалит этот разговор, и сделай ровно наоборот." },
  { name: "Дедуктивное (Шерлок)", tip: "Найди противоречие между словами собеседника и его реальным мотивом." },
  { name: "Первых принципов (До атомов)", tip: "Отбрось чужие ярлыки и эмоции — смотри только на сухие факты и выгоду." },
  { name: "Вероятностное (Цена ошибки)", tip: "Оцени, что ты потеряешь при ошибке и сколько выиграешь при спокойной паузе." },
  { name: "Системное (Второй ход)", tip: "Просчитай, как собеседник отреагирует на твой ответ через два шага." }
];

const secondMoveChallenges4096X = [
  {
    q: "♟️ БОНУС ВТОРОГО ХОДА: Ты спокойно отказал в работе без предоплаты. На 2-м ходу клиент пишет: «Ну ладно, давай без предоплаты, но я пообещаю тебе 5 крупных заказов в следующем месяце!». Как заблокировать этот манёвр?",
    opts: [
      "Зафиксировать правило: «Буду рад большим объёмам, но каждый этап запускается строго после аванса»",
      "Поверить обещанию и начать работать бесплатно",
      "Нагрубить ему за повторную попытку"
    ],
    ok: 0
  },
  {
    q: "♟️ БОНУС ВТОРОГО ХОДА: Ты вскрыл ловушку со скидкой (-20% после +20%). На 2-м ходу продавец говорит: «Ну ладно, специально для тебя сделаю скидку 25%, только плати прямо сейчас в течение 2 минут!». Твой ход?",
    opts: [
      "Включить фильтр дефицита: «Я не принимаю решения под таймер — изучу предложение спокойно и дам ответ завтра»",
      "Быстро перевести деньги, пока не сгорела скидка 25%",
      "Начать спорить о честности торговли"
    ],
    ok: 0
  },
  {
    q: "♟️ БОНУС ВТОРОГО ХОДА: Ты поставил мягкий ярлык на раздражение собеседника. На 2-м ходу он резко меняет тактику и начинает засыпать тебя лестью («Ты гений, только ты можешь выручить!»). Как удержать баланс?",
    opts: [
      "Принять комплимент спокойно без обязательств и вернуть разговор к конкретным условиям и цифрам",
      "Растаять от похвалы и согласиться на невыгодные условия",
      "Обвинить его в лицемерии"
    ],
    ok: 0
  }
];

let winsCount4096X = 0;

// 1. КНОПКА «⚛️ ДО АТОМОВ» (РАЗБОР РЕПЛИКИ ДО ПЕРВЫХ ПРИНЦИПОВ)
function injectFirstPrinciplesBtn4096X() {
  const row = document.getElementById('input-row');
  if (!row || document.getElementById('btn-atoms-4096x')) return;

  const btn = document.createElement('button');
  btn.id = 'btn-atoms-4096x';
  btn.type = 'button';
  btn.innerText = '⚛️ ДО АТОМОВ';
  btn.title = 'Разложить реплику противника до первых принципов (отсечь эмоциональную шелуху)';
  btn.style.cssText = 'padding:0 12px;background:#141419;border:1px solid #3f3f46;border-radius:8px;color:#10b981;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;';
  btn.onclick = () => {
    const story = document.getElementById('situation-story')?.innerText || '';
    const quote = document.getElementById('boss-direct-speech')?.innerText || '';
    const fb = document.getElementById('analysis-feedback');
    if (fb) {
      fb.innerHTML = `
        <div style="background:#081c15;border-left:3px solid #10b981;padding:8px 12px;border-radius:5px;color:#a7f3d0;font-size:12.5px;line-height:1.45;">
          <b>⚛️ СКЕЛЕТ ПЕРВЫХ ПРИНЦИПОВ (БЕЗ ЭМОЦИЙ И ВОДЫ):</b><br>
          • <b>Сухой факт:</b> Субъект пытается получить ресурс, уступку или твою эмоциональную реакцию без равного обмена.<br>
          • <b>Твоя опора:</b> Ты ничего не должен доказывать. Выдержи паузу и верни ему ответственность вопросом «Как?» или выбором из двух «Да».
        </div>
      `;
    }
  };
  row.insertBefore(btn, document.getElementById('send-text-btn'));
}

// 2. ЖИВАЯ ЛИНЗА ИЗ 17 РЕЖИМОВ МЫШЛЕНИЯ В КАЖДОМ РАУНДЕ
if (typeof prepareScenarioRender === 'function') {
  const prevPrep4096X = prepareScenarioRender;
  prepareScenarioRender = function() {
    prevPrep4096X();
    const oldLens = document.getElementById('thinking-lens-4096x');
    if (oldLens) oldLens.remove();

    const lens = thinkingLenses4096X[Math.floor(Math.random() * thinkingLenses4096X.length)];
    const term = document.getElementById('story-terminal');
    if (term) {
      const div = document.createElement('div');
      div.id = 'thinking-lens-4096x';
      div.style.cssText = 'background:#161412;border:1px solid #78350f;color:#fde68a;padding:4px 10px;border-radius:6px;font-size:11px;margin-bottom:6px;';
      div.innerHTML = `🧭 <b>РЕЖИМ УМА: ${lens.name.toUpperCase()}</b> — ${lens.tip}`;
      term.insertBefore(div, term.firstChild);
    }
  };
}

// 3. БОНУС ВТОРОГО ХОДА ПОСЛЕ ПОБЕДЫ + АВТО-ЗАПИСЬ АКСИОМЫ В КНИЖКУ
if (typeof triggerHit === 'function') {
  const prevHit4096X = triggerHit;
  triggerHit = function(isGood, msg) {
    prevHit4096X(isGood, msg);
    if (isGood) {
      winsCount4096X++;
      if (winsCount4096X % 2 === 0) {
        const ch = secondMoveChallenges4096X[Math.floor(Math.random() * secondMoveChallenges4096X.length)];
        const shuf = ch.opts.map((t, i) => ({ t, isOk: i === ch.ok })).sort(() => Math.random() - 0.5);
        setTimeout(() => {
          const fb = document.getElementById('analysis-feedback');
          if (fb) {
            fb.innerHTML += `
              <div id="second-move-box-4096x" style="margin-top:8px;padding:10px 12px;background:#17130d;border:1px solid #f59e0b;border-radius:7px;">
                <div style="font-size:12.5px;font-weight:bold;color:#fde68a;margin-bottom:8px;">${ch.q}</div>
                <div style="display:flex;flex-direction:column;gap:5px;">
                  ${shuf.map(o => `<button onclick="resolveSecondMove4096X(${o.isOk})" style="padding:7px 10px;background:#1c1917;border:1px solid #57534e;border-radius:5px;color:#fff;font-size:11.5px;text-align:left;cursor:pointer;">${o.t}</button>`).join('')}
                </div>
              </div>
            `;
          }
        }, 450);
      }

      if (winsCount4096X % 5 === 0 && typeof notebookPages !== 'undefined' && typeof saveVintageNotebook === 'function') {
        const lastP = notebookPages[notebookPages.length - 1];
        const axiom = `Аксиома #${winsCount4096X / 5}: Спокойная пауза и вопрос «Как?» сильнее любого давления в лоб.`;
        if (lastP && !lastP.leftNote.includes(axiom)) {
          lastP.leftNote += `\n\n📜 [${axiom}]`;
          saveVintageNotebook();
        }
      }
    }
  };
}

window.resolveSecondMove4096X = function(isOk) {
  const box = document.getElementById('second-move-box-4096x');
  if (!box) return;
  if (isOk) {
    const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 220;
    localStorage.setItem('singularity_iq_bonus', curSIQ);
    box.innerHTML = `<span style="color:#10b981;font-weight:bold;font-size:12.5px;">✔ ВТОРОЙ ХОД ПРОСЧИТАН И ЗАБЛОКИРОВАН! +220 S-IQ!</span>`;
  } else {
    box.innerHTML = `<span style="color:#ef4444;font-weight:bold;font-size:12.5px;">✘ На 2-м ходу ты поддался повторному давлению! Всегда удерживай рамку до конца.</span>`;
  }
};

setTimeout(() => {
  injectFirstPrinciplesBtn4096X();
}, 750);
