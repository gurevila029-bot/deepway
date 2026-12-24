(function(){
  window.generateIqPassportPng586 = () => {
    const cv = document.createElement('canvas');
    cv.width = 900; cv.height = 520;
    const ctx = cv.getContext('2d');
    const isArch = localStorage.getItem('abyss_architect_999') === '1';
    const nick = (localStorage.getItem('abyss_nickname_375') || 'ИГРОК DEEPWAY').replace(/<[^>]*>/g, '');
    const bid = localStorage.getItem('abyss_battle_id_375') || 'ID-1000';
    const b = window.getBeyondOmegaTelemetry ? window.getBeyondOmegaTelemetry() : { kalmanIq: '100.0', bitsPerSec: '2.5', vecPcts: [{val:50},{val:50},{val:50},{val:50}] };
    const rp = JSON.parse(localStorage.getItem('abyss_leagues_ach_344') || '{"rp":0}').rp || 0;

    // Фон и неоновая рамка
    const grad = ctx.createLinearGradient(0, 0, 900, 520);
    grad.addColorStop(0, '#050814'); grad.addColorStop(1, '#111833');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 900, 520);

    ctx.strokeStyle = isArch ? '#fbbf24' : '#38bdf8';
    ctx.lineWidth = 5; ctx.strokeRect(18, 18, 864, 484);

    // Шапка паспорта
    ctx.fillStyle = isArch ? '#fde047' : '#38bdf8';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(isArch ? '👑 DEEPWAY // ОФИЦИАЛЬНЫЙ ПАСПОРТ АРХИТЕКТОРА 9999 IQ' : '⚡ DEEPWAY // НЕЙРО-ПАСПОРТ ИНТЕЛЛЕКТА 999 IQ', 46, 62);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(nick + '  [' + bid + ']', 46, 112);

    // Главные метрики
    ctx.fillStyle = '#131c36';
    ctx.fillRect(46, 140, 255, 130); ctx.fillRect(322, 140, 255, 130); ctx.fillRect(598, 140, 255, 130);

    ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 15px sans-serif';
    ctx.fillText('ИНДЕКС КАЛМАНА', 66, 172);
    ctx.fillText('СКОРОСТЬ МОЗГА', 342, 172);
    ctx.fillText('БОЕВОЙ РЕЙТИНГ', 618, 172);

    ctx.fillStyle = '#34d399'; ctx.font = 'bold 42px sans-serif';
    ctx.fillText(b.kalmanIq + ' IQ', 66, 232);
    ctx.fillStyle = '#c084fc';
    ctx.fillText(b.bitsPerSec + ' бит/с', 342, 232);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(rp + ' RP', 618, 232);

    // 4 оси интеллекта
    const axes = [
      { n: 'Gf • Логика и анализ', v: b.vecPcts?.[0]?.val || 50, c: '#38bdf8' },
      { n: 'Gs • Скорость отклика', v: b.vecPcts?.[1]?.val || 50, c: '#34d399' },
      { n: 'Gwm • Рабочая память', v: b.vecPcts?.[2]?.val || 50, c: '#c084fc' },
      { n: 'Gc • Знания и словарь', v: b.vecPcts?.[3]?.val || 50, c: '#fbbf24' }
    ];
    axes.forEach((ax, i) => {
      const y = 305 + i * 38;
      ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 15px sans-serif';
      ctx.fillText(ax.n + ' (' + ax.v + '%)', 46, y + 14);
      ctx.fillStyle = '#1e293b'; ctx.fillRect(320, y, 533, 16);
      ctx.fillStyle = ax.c; ctx.fillRect(320, y, Math.round(533 * (ax.v / 100)), 16);
    });

    // Подвал с ссылкой на игру
    ctx.fillStyle = '#64748b'; ctx.font = 'bold 15px sans-serif';
    ctx.fillText('Проверь свой интеллект без скачивания:  https://github.io', 46, 482);

    const a = document.createElement('a');
    a.href = cv.toDataURL('image/png');
    a.download = 'DEEPWAY_PASSPORT_' + bid + '.png';
    a.click();
    alert('📸 Твой визуальный Паспорт Интеллекта (' + b.kalmanIq + ' IQ) сохранён в Загрузки как картинка PNG! Можешь отправить её в Telegram или ВК.');
  };

  window.shareChallenge542 = window.generateIqPassportPng586;
})();