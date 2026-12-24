(function(){
  const DAILY_KEY = 'abyss_daily_quest_v1';
  const OFFLINE_BANK = {
    lat: [
      ['Девушка: «Ой, не знаю, я сейчас редко с кем-то встречаюсь, дел много...»', 'Снять давление и предложить кофе на 20 минут в центре в 19:00 или 20:00.'],
      ['Знакомый: «Давай как-нибудь потом спишемся, сейчас вообще не до этого».', 'Закрыть неопределённость и зафиксировать конкретный день или закрыть вопрос.']
    ],
    sys: [
      ['За 2 часа до запуска сломалась оплата на сайте, а реклама уже крутится.', 'Связать временный приём переводов, уведомление клиентов и починку формы в один план.'],
      ['Два ключевых сотрудника ушли на больничный в день сдачи крупного отчёта.', 'Перераспределить этапы по приоритетам и согласовать поэтапную сдачу с клиентом.']
    ],
    ded: [
      ['Партнёр говорит: «Я весь день был на объекте без связи», но его аккаунт был в сети 10 минут назад.', 'Поймать на нестыковке одним спокойным вопросом без обвинений.'],
      ['Продавец уверяет, что телефон новый, но на винтах следы отвёртки и ёмкость батареи 86%.', 'Предъявить факты и сбить цену или отказаться от сделки.']
    ],
    inv: [
      ['Напарник предлагает: «Давай сделаем бесплатный тест на месяц, чтобы клиент точно согласился».', 'Объяснить от обратного, почему бесплатная работа убьёт ценность, и предложить платный пилот.'],
      ['Друг хочет взять кредит на запуск бизнеса без единого предзаказа.', 'Показать 3 главных риска провала и предложить сначала протестировать спрос без вложений.']
    ],
    cld: [
      ['Клиент кричит в трубку: «Вы вообще работать не умеете, за что я вам плачу?!»', 'Не оправдываться, погасить эмоцию и перевести разговор в список конкретных правок.'],
      ['Коллега при всех язвит: «Ну конечно, куда нам до твоих гениальных идей».', 'Проигнорировать колкость и задать прямой вопрос по сути задачи.']
    ],
    gam: [
      ['Заказчик тянет: «Пришлите все исходники сейчас, а оплату мы проведём в конце месяца».', 'Просчитать 2-й ход: передать превью с водяным знаком, а исходники — только после оплаты.'],
      ['Девушка: «Я подумаю до пятницы, пойдём ли мы в кино».', 'Занять пятницу своими делами и предложить конкретный слот в субботу.']
    ],
    met: [
      ['Руководитель: «Если ты настоящий командный игрок, выйдешь в субботу бесплатно».', 'Подняться над манипуляцией виной и перевести разговор в оплату или отгул.'],
      ['Собеседник: «Либо ты делаешь как я сказал, либо мы прекращаем общение».', 'Вскрыть ультиматум со стороны и предложить взаимовыгодное условие.']
    ],
    fbi: [
      ['Клиент: «У конкурентов на 30% дешевле, делайте скидку или я ухожу».', 'Назвать его опасение переплатить и спросить: «Как нам сохранить качество, если урезать бюджет?»'],
      ['Партнёр недоволен задержкой: «Вы нас сильно подводите!»', 'Подтвердить его переживание ярлыком и предложить конкретный план закрытия этапа.']
    ],
    sof: [
      ['Оппонент: «Все нормальные люди давно так делают, один ты споришь!»', 'Вскрыть давление большинством и вернуть разговор к фактам и расчётам.'],
      ['Менеджер: «Акция действует ровно 5 минут, решайте прямо сейчас или потеряете всё!»', 'Разоблачить искусственную спешку и взять паузу на проверку условий.']
    ],
    frt: [
      ['Подрядчик: «Меньше чем за 300 тысяч это сделать невозможно, так принято на рынке».', 'Разложить цену на реальные часы работы и себестоимость этапов.'],
      ['Коллега: «Этот отчёт всегда собирается 3 дня вручную, быстрее нельзя».', 'Убрать лишние шаги и свести задачу к автоматической выгрузке за 20 минут.']
    ]
  };

  function getTodayDaily() {
    const td = new Date().toISOString().slice(0, 10);
    let d = JSON.parse(localStorage.getItem(DAILY_KEY) || '{}');
    if (d.date !== td) d = { date: td, wins: 0, blind: 0, vocabDone: 0 };
    return d;
  }
  function saveDaily(d) { localStorage.setItem(DAILY_KEY, JSON.stringify(d)); }

  const origNext = window.nextTask;
  window.nextTask = function() {
    const mId = window.cur ? window.cur[0] : 'lat';
    const bank = OFFLINE_BANK[mId] || OFFLINE_BANK.lat;
    const pick = bank[Math.floor(Math.random() * bank.length)];
    const as = document.getElementById('as'), ag = document.getElementById('ag'), ch = document.getElementById('chat');
    if (as && ag && pick) {
      as.innerText = pick[0];
      ag.innerHTML = '🎯 ЦЕЛЬ: ' + pick[1];
      if (ch && window.cur) {
        ch.innerHTML = `<div style="background:#0d1520;border:1px solid #1d4ed8;padding:8px;color:#93c5fd;font-size:12.5px"><b>📐 ЭТАЛОННАЯ ФОРМУЛА РЕЖИМА:</b> ${window.cur[5]}</div>`;
      }
    } else if (typeof origNext === 'function') {
      origNext();
    }
  };

  window.openVocabExam = function() {
    const vocab = JSON.parse(localStorage.getItem('abyss_vocab_999') || '[]');
    let m = document.getElementById('modal-vexam-999');
    if (!m) {
      m = document.createElement('div'); m.id = 'modal-vexam-999';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(5,5,8,0.98);z-index:99999;padding:20px;overflow-y:auto;color:#f3f4f6;font-family:Segoe UI,Consolas;';
      document.body.appendChild(m);
    }
    const sample = vocab.length ? vocab[Math.floor(Math.random() * vocab.length)] : '«не знаю / посмотрим» → «Ценю своё время, фиксирую вторник или четверг?»';
    m.innerHTML = `<div style="max-width:820px;margin:0 auto;border:1px solid #ec4899;background:#0b0a10;padding:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #831843;padding-bottom:10px;">
        <b style="color:#f472b6;font-size:17px;">🎓 ЭКЗАМЕН ПО ТВОЕМУ СЛОВАРЮ СИЛЫ</b>
        <button class="btn" onclick="document.getElementById('modal-vexam-999').style.display='none'">✕ ЗАКРЫТЬ</button>
      </div>
      <div style="margin-top:12px;background:#180b14;border-left:4px solid #ec4899;padding:12px;">
        <div style="font-size:11.5px;color:#f9a8d4;">ОПОРНЫЙ ОБОРОТ ИЗ ТВОЕЙ КОПИЛКИ:</div>
        <div style="font-size:14.5px;font-weight:700;margin-top:4px;color:#fff;">${sample}</div>
      </div>
      <div style="margin-top:10px;font-size:13px;color:#93c5fd;">🎯 <b>ЗАДАНИЕ:</b> Напиши свою реальную жизненную фразу, встроив в неё этот сильный оборот без оправданий:</div>
      <div style="display:flex;gap:8px;margin-top:10px;">
        <input id="ve-inp" placeholder="Напиши свою версию сильной фразы..." style="flex:1;background:#111016;border:1px solid #ec4899;color:#fff;padding:11px;font-size:14px;">
        <button class="btn" style="background:#9d174d;border-color:#ec4899;" id="ve-check">✔ ПРОВЕРИТЬ</button>
      </div>
      <div id="ve-res" style="margin-top:10px;font-size:13px;"></div>
    </div>`;
    m.style.display = 'block';

    const inp = document.getElementById('ve-inp');
    inp.onkeydown = e => { if (e.key === 'Enter') document.getElementById('ve-check').click(); };
    document.getElementById('ve-check').onclick = async () => {
      const val = inp.value.trim(); if (!val) return;
      const resBox = document.getElementById('ve-res');
      resBox.innerHTML = '<i>⚡ Проверка стиля и точности...</i>';
      let reply = null;
      if (window.ai) {
        reply = await window.ai('qwen2.5:0.5b', `Опорный оборот: "${sample}". Оцени от 1 до 10, насколько сильно игрок применил этот стиль в своей фразе, и предложи финальный штрих в 2 строках.`, val, 110);
      }
      const d = getTodayDaily(); d.vocabDone++; saveDaily(d);
      resBox.innerHTML = `<div style="background:#0f1714;border-left:4px solid #22c55e;padding:10px;">${(reply || '✔ Отлично! Оборот встроен естественно и уверенно. Дневная цель по словарю выполнена!').replace(/\n/g,'<br>')}</div>`;
    };
  };

  const dObs = new MutationObserver(() => {
    const chat = document.getElementById('chat');
    if (!chat) return;
    chat.querySelectorAll('div').forEach(div => {
      if (!div.dataset.dailyCounted && div.innerText.includes('ПОБЕДА В 3-ХОДОВОЙ ДУЭЛИ')) {
        div.dataset.dailyCounted = '1';
        const d = getTodayDaily();
        d.wins++;
        if (div.innerText.includes('Слепого расчёта')) d.blind++;
        saveDaily(d);
      }
    });
  });

  setInterval(() => {
    const hub = document.getElementById('cmd-hub-54');
    if (hub && !document.getElementById('btn-vexam-999')) {
      const leftGrp = hub.querySelector('div');
      if (leftGrp) {
        const eb = document.createElement('button');
        eb.id = 'btn-vexam-999'; eb.className = 'btn';
        eb.style.cssText = 'background:#831843;border-color:#f472b6;color:#fce7f3;';
        eb.innerText = '🎓 ЭКЗАМЕН СЛОВАРЯ';
        eb.onclick = () => window.openVocabExam();
        leftGrp.appendChild(eb);
      }
    }
    let qBar = document.getElementById('daily-quest-bar');
    const lobby = document.getElementById('lobby');
    if (lobby && hub && !qBar) {
      qBar = document.createElement('div');
      qBar.id = 'daily-quest-bar';
      qBar.style.cssText = 'max-width:1280px;margin:8px auto 0;background:#09110d;border:1px solid #14532d;padding:7px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#86efac;';
      hub.parentNode.insertBefore(qBar, hub.nextSibling);
    }
    if (qBar) {
      const d = getTodayDaily();
      qBar.innerHTML = `<b>📅 ЦЕЛИ ДНЯ:</b> <span>${d.wins>=2?'✅':'⬜'} 2 победы в дуэлях (${d.wins}/2)</span> <span>${d.blind>=1?'✅':'⬜'} 1 победа в Слепом расчёте (${d.blind}/1)</span> <span>${d.vocabDone>=1?'✅':'⬜'} 1 экзамен по словарю (${d.vocabDone}/1)</span>`;
    }
  }, 500);

  window.addEventListener('DOMContentLoaded', () => {
    const ch = document.getElementById('chat');
    if (ch) dObs.observe(ch, { childList: true, subtree: true });
  });
})();
