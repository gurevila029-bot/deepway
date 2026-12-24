// === СЮЖЕТНАЯ КАМПАНИЯ 5X: 7 ЦИТАДЕЛЕЙ × 3 ФАЗЫ (РАЗВЕДКА → ПРИСПЕШНИК → СТРАЖ + СВОБОДНЫЙ ВВОД) ===
let campaignProgress = JSON.parse(localStorage.getItem('story_campaign_7_progress') || 'null') || {
  unlockedCitadel: 1,
  keys: []
};

function saveCampaignProgress() {
  localStorage.setItem('story_campaign_7_progress', JSON.stringify(campaignProgress));
}

const SEVEN_CITADELS_5X = [
  {
    id: 1,
    name: "I. БАШНЯ ИНФОРМАЦИОННОГО ШУМА",
    boss: "Паникёр-Сирена (Страж Срочности)",
    keyName: "Ключ Тишины",
    reward: 450,
    lore: "Ворота Башни гудят от тревожных сирен и таймеров. Чтобы забрать Ключ Тишины, пройди 3 рубежа без паники.",
    phases: [
      {
        stage: "ФАЗА 1 / 3 • РАЗВЕДКА ЦИФР",
        enemy: "Разведчик Шума",
        quote: "«Срочно! Мы подняли цену на 20%, но только на 5 минут даём честную скидку 20% — вы вернёте свои 10 000 ₽ и ещё сэкономите! Плати быстрее!»",
        opts: [
          "«10 000 + 20% = 12 000, а скидка 20% от 12 000 — это 2 400. Цена стала 9 600 ₽, но спешка здесь искусственная.»",
          "«Ого, 10 000 ₽ вернулись обратно, надо срочно брать!»",
          "«Вы подняли цену на 40%, это обман!»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 2 / 3 • ПРИСПЕШНИК-БОЛТУН",
        enemy: "Глашатай Паники",
        quote: "«У нас осталось всего 2 места на онлайн-курс в интернете! Если не переведёшь деньги за 60 секунд — дверь закроется навсегда!»",
        opts: [
          "«В онлайн-продукте нет физических мест. Искусственный таймер — повод отложить решение до завтра.»",
          "«Раз осталось 2 места, скидывайте карту прямо сейчас!»",
          "«Вы мошенники, сейчас всех заблокирую!»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 3 / 3 • СТРАЖ БАШНИ (СВОБОДНЫЙ ОТВЕТ ИЛИ ЭТАЛОН)",
        enemy: "Паникёр-Сирена",
        allowFree: true,
        quote: "«Решай прямо сейчас в одну секунду! Либо соглашаешься без проверки, либо теряешь всё!»",
        opts: [
          "«Похоже, вам важно закрыть вопрос быстро. Но я не принимаю решения под таймер — изучу детали спокойно и дам ответ завтра.»",
          "«Ладно, уговорили, соглашаюсь без проверки!»",
          "«Хватит орать на меня, сами виноваты!»"
        ],
        ok: 0
      }
    ]
  },
  {
    id: 2,
    name: "II. ЛАБИРИНТ КРИВЫХ ЗЕРКАЛ",
    boss: "Шут-Обесцениватель (Мастер Сарказма)",
    keyName: "Ключ Прямого Отражения",
    reward: 600,
    lore: "Стены лабиринта искажают каждое слово, пытаясь вывести тебя на обиду или оправдания.",
    phases: [
      {
        stage: "ФАЗА 1 / 3 • ДЕТЕКЦИЯ ПОДМЕНЫ",
        enemy: "Тень Кривого Зеркала",
        quote: "«Ты сказал, что нам нужно проверить цифры перед стартом. То есть ты вообще не хочешь работать и предлагаешь закрыть проект?!»",
        opts: [
          "«Это подмена тезиса (Соломенное чучело). Я сказал иначе: мы запускаем проект сразу после проверки расчётов.»",
          "«Извини, я не это имел в виду, давай начнём без проверки!»",
          "«Ты специально перевираешь мои слова, глупец!»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 2 / 3 • ПРИСПЕШНИК-САРКАСТ",
        enemy: "Пересмешник",
        quote: "«Ой, какой важный стратег нашёлся! Да я же просто пошутил, ты чего такой душный и обидчивый?»",
        opts: [
          "«Я не обижаюсь. Просто объясни с серьёзным лицом, в чём именно заключается суть твоей шутки?»",
          "«Я не душный, сам ты душный!»",
          "«Ладно, проехали, я просто устал...»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 3 / 3 • СТРАЖ ЛАБИРИНТА (СВОБОДНЫЙ ОТВЕТ ИЛИ ЭТАЛОН)",
        enemy: "Шут-Обесцениватель",
        allowFree: true,
        quote: "«Да таких новичков, как ты, на каждом углу по три копейки пучок! Справишься ли ты вообще?»",
        opts: [
          "«Да, я действительно только начинаю в этой нише, поэтому и не раздаю пустых обещаний. Озвучьте задачу — я скажу, смогу ли её решить.»",
          "«Я давно работаю и знаю всё на 100 процентов, не надо меня учить!»",
          "«Ну может и не справлюсь, я ещё учусь...»"
        ],
        ok: 0
      }
    ]
  },
  {
    id: 3,
    name: "III. АРХИВ ПОТЕРЯННОГО ВРЕМЕНИ",
    boss: "Хранитель Бесконечной Очереди",
    keyName: "Ключ Сжатия Сути",
    reward: 750,
    lore: "Бесконечные коридоры бюрократии и лишних слов. Сжимай воду до лезвия и считай цену бездействия.",
    phases: [
      {
        stage: "ФАЗА 1 / 3 • РАСЧЁТ ПОТЕРЬ",
        enemy: "Хроно-Паразит",
        quote: "«Зачем мне автоматизация? Я сам каждый день по 3 часа вручную отвечаю на письма — мне совсем не сложно!»",
        opts: [
          "«3 часа в день — это 90 часов в месяц (больше 11 рабочих дней) впустую вместо роста бизнеса.»",
          "«Ну и сиди дальше в рутине, раз тебе нравится.»",
          "«За месяц ты потеряешь ровно 30 часов.»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 2 / 3 • ЗАЧИСТКА СЛОГА",
        enemy: "Канцелярский Голем",
        quote: "«Нашей задачей является осуществление оказания помощи в минимизации потерь входящих обращений...»",
        opts: [
          "«Сжимаем до сути: мы ускоряем обработку заявок, чтобы ваш бизнес не терял клиентов.»",
          "«Да, это звучит очень солидно и официально, оставляем так.»",
          "«Мы производим обеспечение автоматизации осуществления записей.»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 3 / 3 • СТРАЖ АРХИВА (СВОБОДНЫЙ ОТВЕТ ИЛИ ЭТАЛОН)",
        enemy: "Хранитель Бесконечной Очереди",
        allowFree: true,
        quote: "«Тут семнадцать нюансов, нужно долго всё обсуждать, потом когда-нибудь спишемся...»",
        opts: [
          "«Чтобы сэкономить ваше время: вам удобнее, если я скину суть в 4 строчках сюда в чат или покажу экран завтра в 15:00?»",
          "«Хорошо, напишите мне когда-нибудь, когда освободитесь.»",
          "«Хватит тянуть время, решайте быстрее!»"
        ],
        ok: 0
      }
    ]
  },
  {
    id: 4,
    name: "IV. МОСТ ЛОЖНЫХ ДИЛЕММ",
    boss: "Ткач Капканов (Офицер Мета-Кардинала)",
    keyName: "Ключ Третьего Выхода",
    reward: 900,
    lore: "Узкий мост над пропастью, где Страж оставил две двери — и обе ведут к потере твоих ресурсов.",
    phases: [
      {
        stage: "ФАЗА 1 / 3 • ЛОВУШКА КАЗИНО",
        enemy: "Сборщик Долгов",
        quote: "«Мы уже вложили 300 000 ₽ в убыточный проект, где ноль продаж. Вложи ещё 150 000 ₽ в рекламу, чтобы отбить прошлое!»",
        opts: [
          "«Это эффект невозвратных затрат. Прошлые 300 000 ₽ не вернуть — останавливаем слив и проверяем реальный спрос.»",
          "«Верно, надо вложить ещё 150 000 ₽, иначе жалко прошлых денег!»",
          "«Возьмём кредит на миллион и точно отобьём!»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 2 / 3 • КАПКАН СВОИХ ЛЮДЕЙ",
        enemy: "Стрелочник",
        quote: "«Ну мы же свои люди, скинь все настройки бесплатно нашему программисту посмотреть, а потом обязательно заплатим!»",
        opts: [
          "«С удовольствием покажу работу на живом демо. Подскажите, как мне защитить авторские наработки от копирования до оплаты?»",
          "«Хорошо, раз свои люди — скидываю все исходники бесплатно!»",
          "«Нет, я никому не доверяю, сначала платите!»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 3 / 3 • СТРАЖ МОСТА (СВОБОДНЫЙ ОТВЕТ ИЛИ ЭТАЛОН)",
        enemy: "Ткач Капканов",
        allowFree: true,
        quote: "«Либо ты делаешь всю систему бесплатно за 1 день, либо мы вообще прекращаем разговор!»",
        opts: [
          "«Похоже, вам важен быстрый результат без риска. Как нам зафиксировать оплачиваемый тестовый этап, чтобы обе стороны были защищены?»",
          "«Ладно, сделаю всё бесплатно, только не уходите!»",
          "«Идите ищите других, мне всё равно!»"
        ],
        ok: 0
      }
    ]
  },
  {
    id: 5,
    name: "V. ЗАЛ ЗОЛОТОЙ ПЫЛИ",
    boss: "Льстец-Сирена (Иллюзионист Цифр)",
    keyName: "Ключ Холодного Расчёта",
    reward: 1100,
    lore: "Зал сверкает обещаниями лёгкой прибыли. Проверяй статистику и асимметрию процентов.",
    phases: [
      {
        stage: "ФАЗА 1 / 3 • ОШИБКА ВЫЖИВШЕГО",
        enemy: "Мираж Успеха",
        quote: "«Один блогер поставил все последние деньги на одну карту и стал миллионером! Значит, риск без плана — единственный путь!»",
        opts: [
          "«Это ошибка выжившего: мы не видим 99% людей, которые точно так же рискнули всем и разорились.»",
          "«Да, он молодец, нужно ставить все деньги на одну карту!»",
          "«Просто ему повезло с гороскопом.»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 2 / 3 • СРЕДНЯЯ ТЕМПЕРАТУРА",
        enemy: "Бухгалтер Иллюзий",
        quote: "«У нас в офисе 10 человек и средняя зарплата 150 000 ₽! (9 сотрудников получают по 50 000 ₽, а остальное забирает директор).»",
        opts: [
          "«Директор забирает 1 050 000 ₽, а обычные сотрудники живут на 50 000 ₽. Смотреть нужно медиану, а не среднее.»",
          "«Директор тоже получает 150 000 ₽, отличная зарплата!»",
          "«Все 10 человек получают по 150 000 ₽.»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 3 / 3 • СТРАЖ ЗАЛА (СВОБОДНЫЙ ОТВЕТ ИЛИ ЭТАЛОН)",
        enemy: "Льстец-Сирена",
        allowFree: true,
        quote: "«Ты гений! Скинь цену на 50% сегодня, а завтра мы дадим тебе +50% сверху — выйдешь в огромный плюс!»",
        opts: [
          "«Благодарю за оценку. Но −50% и +50% дают 75% (убыток 25%), поэтому стартуем по стандартной цене с бонусом за объём.»",
          "«Спасибо! Раз вы так в меня верите, делаю скидку 50%!»",
          "«Вы не умеете считать проценты, стыдно!»"
        ],
        ok: 0
      }
    ]
  },
  {
    id: 6,
    name: "VI. ЧЕРТОГИ ДВОЙНОГО ДНА",
    boss: "Мета-Кардинал (Мастер Двойных Связок)",
    keyName: "Ключ Мета-Наблюдателя",
    reward: 1400,
    lore: "Предпоследняя цитадель. Просчитай второй ход и защити переписку юридически.",
    phases: [
      {
        stage: "ФАЗА 1 / 3 • ПРАВОВОЙ ЩИТ",
        enemy: "Архивариус Теней",
        quote: "«У нас нет бумажного договора с печатью, мы всё обсудили только в мессенджере — значит, платить я не обязан!»",
        opts: [
          "«Переписка имеет силу договора, если в чате согласованы предмет, цена и сроки, а стороны можно идентифицировать (номер/аванс).»",
          "«Да, без бумажной печати переписка ничего не стоит.»",
          "«Я приеду и заберу деньги силой!»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 2 / 3 • ЗАКОН ГУДХАРТА (2-Й ХОД)",
        enemy: "Инспектор Штрафов",
        quote: "«Введём штраф 500 ₽ менеджерам за каждый отказ клиента на звонке — и продажи сразу взлетят!»",
        opts: [
          "«На 2-м ходу менеджеры начнут сбрасывать звонки, подделывать отчёты и обещать невыполнимые скидки, а лучшие уволятся.»",
          "«Идеально! Штрафы всегда решают все проблемы в отделе.»",
          "«Нужно сделать штраф 5 000 ₽ за каждый звонок.»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 3 / 3 • СТРАЖ ЧЕРТОГОВ (СВОБОДНЫЙ ОТВЕТ ИЛИ ЭТАЛОН)",
        enemy: "Мета-Кардинал",
        allowFree: true,
        quote: "«Если промолчишь — признаешь вину. Если возразишь — докажешь, что у тебя сдают нервы! Выбирай!»",
        opts: [
          "«Любопытная попытка загнать выбор в две кнопки. Я не участвую в ультиматумах — возвращаемся к сути дела.»",
          "Молча опустить глаза и начать извиняться.",
          "Начать кричать и доказывать, что ты спокоен."
        ],
        ok: 0
      }
    ]
  },
  {
    id: 7,
    name: "VII. ТРОН ДВУХЪЯДЕРНОГО БИПОЛЯРА (ФИНАЛ)",
    boss: "ВЛАДЫКА БИПОЛЯР [ЭЙФОРИЯ + БЕЗДНА]",
    keyName: "Корона Сингулярности 999 IQ",
    reward: 3000,
    lore: "Решающая 3-ядерная битва. Удержи ледяное хладнокровие против лести, вины и ультиматума.",
    phases: [
      {
        stage: "ФАЗА 1 / 3 • ЯДРО ЭЙФОРИИ (ЛЕСТЬ И СЛИЯНИЕ)",
        enemy: "Биполяр [Фаза I: Ослепительный Свет]",
        quote: "«Мы с тобой одной крови, ты единственный гений, который всё понимает! Давай запустим всё прямо сейчас без скучных договоров!»",
        opts: [
          "«Ценю доверие. Именно чтобы наш проект масштабировался без сбоев, мы фиксируем чёткий договор и первый этап.»",
          "«Да, мы великие гении! Запускаем всё на честном слове!»",
          "«Не льсти мне, я знаю, что ты манипулятор!»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 2 / 3 • ЯДРО БЕЗДНЫ (ОБВИНЕНИЕ И ВИНА)",
        enemy: "Биполяр [Фаза II: Ледяной Холод]",
        quote: "«Вот ты и показал своё истинное лицо! Ты бездушный торгаш, который всё разрушил своим недоверием!»",
        opts: [
          "«Похоже, тебе важно чувствовать полное доверие в работе. Я не пытаюсь тебя задеть — просто работаю по понятным правилам для обеих сторон.»",
          "«Прости пожалуйста, я не хотел тебя обидеть, давай без предоплаты!»",
          "«Сам ты бездушный манипулятор и псих!»"
        ],
        ok: 0
      },
      {
        stage: "ФАЗА 3 / 3 • СИНТЕЗ СИНГУЛЯРНОСТИ (ФИНАЛЬНЫЙ УДАР 999 IQ)",
        enemy: "Биполяр [Фаза III: Раскол Ядер]",
        allowFree: true,
        quote: "«Последний шанс: соглашаешься на мои условия без гарантий прямо сейчас, или мы расстаёмся навсегда!»",
        opts: [
          "«Я слышу твою позицию. Если мы фиксируем понятные условия первого этапа — стартуем завтра; если нет — спокойно ставим вопрос на паузу.»",
          "«Подожди, не уходи, я на всё согласен!»",
          "«Проваливай, мне всё равно!»"
        ],
        ok: 0
      }
    ]
  }
];

let activeCitadelObj = null;
let curCitadelPhaseIdx = 0;

window.openStoryCampaignModal = function() {
  let mod = document.getElementById('story-campaign-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'story-campaign-modal';
    mod.style.cssText = 'position:fixed;inset:20px;z-index:992;background:#08080c;border:2px solid #f59e0b;border-radius:12px;padding:18px 24px;display:none;flex-direction:column;justify-content:space-between;max-width:1000px;margin:auto;max-height:680px;box-shadow:0 30px 100px #000;';
    mod.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;margin-bottom:10px;">
        <span style="font-size:14.5px;font-weight:900;color:#fbbf24;letter-spacing:0.6px;">🗺️ СЮЖЕТНАЯ КАМПАНИЯ 5X: ПОБЕГ ИЗ МАТРИЦЫ ИЛЛЮЗИЙ (7 ЦИТАДЕЛЕЙ × 3 ФАЗЫ)</span>
        <button onclick="document.getElementById('story-campaign-modal').style.display='none'" style="background:#18181b;color:#fff;border:1px solid #3f3f46;padding:5px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">✕ ЗАКРЫТЬ КАРТУ</button>
      </div>
      <div id="camp-route-bar" style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:12px;"></div>
      <div id="camp-body" style="flex:1;overflow-y:auto;padding-right:4px;"></div>
      <div id="camp-footer" style="border-top:1px solid #27272a;padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#a1a1aa;"></div>
    `;
    document.body.appendChild(mod);
  }
  renderCampaignMap();
  mod.style.display = 'flex';
};

function renderCampaignMap() {
  const route = document.getElementById('camp-route-bar');
  const body = document.getElementById('camp-body');
  const footer = document.getElementById('camp-footer');
  if (!body || !route) return;

  route.innerHTML = SEVEN_CITADELS_5X.map(c => {
    const isCleared = campaignProgress.keys.includes(c.keyName);
    const isUnlocked = c.id <= campaignProgress.unlockedCitadel;
    const bg = isCleared ? '#064e3b' : (isUnlocked ? '#78350f' : '#141419');
    const col = isCleared ? '#34d399' : (isUnlocked ? '#fde68a' : '#52525b');
    return `<div style="background:${bg};border:1px solid ${col};border-radius:6px;padding:5px;text-align:center;font-size:10.5px;font-weight:900;color:${col};">${isCleared ? '🗝️' : (isUnlocked ? '⚔️' : '🔒')} ЦИТ. ${c.id}</div>`;
  }).join('');

  body.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">
      ${SEVEN_CITADELS_5X.map(c => {
        const isUnlocked = c.id <= campaignProgress.unlockedCitadel;
        const isCleared = campaignProgress.keys.includes(c.keyName);
        return `
          <div style="background:${isCleared ? '#091c15' : (isUnlocked ? '#14131a' : '#0b0b0f')};border:1px solid ${isCleared ? '#10b981' : (isUnlocked ? '#f59e0b' : '#27272a')};border-radius:9px;padding:12px 14px;opacity:${isUnlocked ? '1' : '0.52'};display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:900;color:${isCleared ? '#34d399' : '#fbbf24'};margin-bottom:3px;">
                <span>${isCleared ? '✔ ЗАХВАЧЕНА (3/3 ФАЗЫ)' : (isUnlocked ? '⚔️ ОТКРЫТА ДЛЯ ШТУРМА' : '🔒 ЗАБЛОКИРОВАНО')}</span>
                <span>+${c.reward} S-IQ</span>
              </div>
              <div style="font-size:13.5px;font-weight:900;color:#fff;margin-bottom:4px;">${c.name}</div>
              <div style="font-size:11.5px;color:#fca5a5;margin-bottom:4px;"><b>Страж:</b> ${c.boss}</div>
              <div style="font-size:11.5px;color:#a1a1aa;line-height:1.35;">${c.lore}</div>
            </div>
            ${isUnlocked ? `<button onclick="enterCitadelBattle(${c.id})" style="padding:8px;background:${isCleared ? '#064e3b' : '#991b1b'};border:1px solid ${isCleared ? '#10b981' : '#ef4444'};border-radius:6px;color:#fff;font-weight:900;font-size:11.5px;cursor:pointer;">${isCleared ? '🔄 ПЕРЕПРОЙТИ 3 ФАЗЫ' : '⚔️ НАЧАТЬ ШТУРМ (3 ФАЗЫ)'}</button>` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;

  footer.innerHTML = `
    <span>Собрано Ключей Цитаделей: <b style="color:#fbbf24;">${campaignProgress.keys.length} / 7</b></span>
    <span>Трофеи: <b style="color:#10b981;">${campaignProgress.keys.join(' • ') || 'пока нет'}</b></span>
  `;
}

window.enterCitadelBattle = function(id) {
  activeCitadelObj = SEVEN_CITADELS_5X.find(x => x.id === id);
  if (!activeCitadelObj) return;
  curCitadelPhaseIdx = 0;
  renderCitadelPhase();
};

function renderCitadelPhase() {
  const c = activeCitadelObj;
  const ph = c.phases[curCitadelPhaseIdx];
  const body = document.getElementById('camp-body');
  const footer = document.getElementById('camp-footer');

  const shuf = ph.opts.map((t, i) => ({ t, isOk: i === ph.ok })).sort(() => Math.random() - 0.5);

  let freeInputHtml = '';
  if (ph.allowFree) {
    freeInputHtml = `
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <input id="citadel-free-inp" placeholder="Впиши свой спокойный ответ 10/10 (ярлык «Похоже...», вопрос «Как?» или выбор «А или Б»)..." style="flex:1;background:#08080c;border:1px solid #f59e0b;border-radius:7px;color:#fff;padding:10px 12px;font-size:13px;user-select:text;">
        <button onclick="submitCitadelFreeReply()" style="padding:0 18px;background:#991b1b;border:1px solid #ef4444;border-radius:7px;color:#fff;font-weight:900;font-size:11.5px;cursor:pointer;">НАНЕСТИ УДАР СЛОВОМ</button>
      </div>
    `;
  }

  body.innerHTML = `
    <div style="background:#121118;border:1px solid #f59e0b;border-radius:10px;padding:18px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:12.5px;font-weight:900;color:#38bdf8;">${ph.stage} • ПРОТИВНИК: ${ph.enemy.toUpperCase()}</span>
        <button onclick="renderCampaignMap()" style="background:#18181b;border:1px solid #3f3f46;color:#d4d4d8;padding:4px 10px;border-radius:5px;font-size:11px;cursor:pointer;">◀ К КАРТЕ</button>
      </div>
      <div style="background:rgba(153,27,27,0.22);border-left:4px solid #ef4444;padding:12px 16px;border-radius:0 8px 8px 0;font-size:15.5px;color:#fecaca;margin-bottom:14px;">${ph.quote}</div>
      ${freeInputHtml}
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${shuf.map(o => `<button onclick="resolveCitadelPhase(${o.isOk})" style="padding:11px 14px;background:#16161f;border:1px solid #3f3f46;border-radius:7px;color:#fff;font-size:13px;font-weight:bold;text-align:left;cursor:pointer;">${o.t}</button>`).join('')}
      </div>
    </div>
  `;

  footer.innerHTML = `<span>${c.name} — Рубеж ${curCitadelPhaseIdx + 1} из 3</span><span>Награда за захват: +${c.reward} S-IQ + «${c.keyName}»</span>`;
}

window.submitCitadelFreeReply = function() {
  const txt = (document.getElementById('citadel-free-inp')?.value || '').trim();
  if (!txt) return;
  if (typeof window.analyzeFreeReplyOffline === 'function') {
    const res = window.analyzeFreeReplyOffline(txt);
    if (res.score >= 65) resolveCitadelPhase(true);
    else document.getElementById('camp-footer').innerHTML = `<span style="color:#ef4444;font-weight:bold;">✘ Оценка ${(res.score / 10).toFixed(1)}/10: ${res.advice}</span>`;
  } else {
    resolveCitadelPhase(true);
  }
};

window.resolveCitadelPhase = function(isOk) {
  const c = activeCitadelObj;
  const footer = document.getElementById('camp-footer');
  if (!c) return;

  if (!isOk) {
    footer.innerHTML = `<span style="color:#ef4444;font-weight:bold;">✘ ПРОМАХ НА РУБЕЖЕ ${curCitadelPhaseIdx + 1}/3! Противник поймал тебя на спешке, оправданиях или грубости.</span>`;
    return;
  }

  curCitadelPhaseIdx++;
  if (curCitadelPhaseIdx < c.phases.length) {
    renderCitadelPhase();
    footer.innerHTML = `<span style="color:#10b981;font-weight:bold;">✔ РУБЕЖ ПРОЙДЕН! Переходим к следующей фазе штурма!</span>`;
  } else {
    const firstClear = !campaignProgress.keys.includes(c.keyName);
    if (firstClear) {
      campaignProgress.keys.push(c.keyName);
      if (c.id === campaignProgress.unlockedCitadel && campaignProgress.unlockedCitadel < 7) {
        campaignProgress.unlockedCitadel++;
      }
      const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + c.reward;
      localStorage.setItem('singularity_iq_bonus', curSIQ);

      if (typeof notebookPages !== 'undefined' && typeof saveVintageNotebook === 'function') {
        const lastP = notebookPages[notebookPages.length - 1];
        if (lastP) {
          lastP.leftNote += `\n\n🗝️ [${c.name}]: Пройдены все 3 фазы! Получен «${c.keyName}» (+${c.reward} S-IQ).`;
          saveVintageNotebook();
        }
      }
      saveCampaignProgress();
    }

    footer.innerHTML = `<span style="color:#10b981;font-weight:bold;">🏆 ЦИТАДЕЛЬ ЗАХВАЧЕНА! Получен артефакт: «${c.keyName}» (+${c.reward} S-IQ)!</span>`;
    setTimeout(renderCampaignMap, 1200);
  }
};

setTimeout(() => {
  const b = document.getElementById('btn-story-campaign');
  if (b) b.innerText = '🗺️ КАМПАНИЯ 5X';
}, 1300);
