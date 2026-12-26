(function(){
  function rebuildCenter(){
    if(!location.pathname.endsWith("home_999.html") && !location.pathname.endsWith("index.html")) return;
    document.querySelectorAll(".m99-tag").forEach(function(sp){
      var p = (sp.parentElement && sp.parentElement.innerText) || "";
      if(!/Профайлер 15\/15|Хроно-Реактор Речи|Экзокортекс \+ Голос|Симулятор Фейнмана|Дворец Памяти|Арена 17 Мышления/.test(p)) sp.remove();
    });
    var inp = Array.from(document.querySelectorAll("input")).find(function(i){ return (i.placeholder||"").indexOf("Быстрый поиск") !== -1; });
    if(!inp) return;
    var searchWrap = inp.closest("div");
    var col = searchWrap.parentNode;
    var children = Array.from(col.children);
    for(var i=0; i<children.length; i++){
      var ch = children[i];
      if(ch === searchWrap || ch.id === "clean-hub-938") continue;
      var tx = ch.innerText || "";
      if(tx.indexOf("ПЛАН ДНЯ НА 5 МИНУТ") !== -1 || tx.indexOf("КОМАНДНЫЙ ЦЕНТР АРХИТЕКТОРА") !== -1 || tx.indexOf("Gf • Логика") !== -1){
        ch.style.setProperty("display", "none", "important");
      }
    }
    if(document.getElementById("clean-hub-938")) return;
    var v4 = window.getUnified4Vectors ? window.getUnified4Vectors() : {gf:7, gs:0, gwm:21.1, gc:15.9};
    var hub = document.createElement("div");
    hub.id = "clean-hub-938";
    hub.setAttribute("style", "display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0;font-family:inherit;");

    var left = document.createElement("div");
    left.setAttribute("style", "background:#071124;border:1px solid #1e3a5f;border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;");
    left.innerHTML = '<div style="font-size:11.5px;font-weight:800;color:#7dd3fc;letter-spacing:0.5px;">🗓️ ПЛАН ДНЯ НА 5 МИНУТ</div>' +
      '<div style="display:flex;flex-direction:column;gap:5px;font-size:12.5px;color:#e2e8f0;">' +
      '<a href="smart_lesson_999.html" style="color:#e2e8f0;text-decoration:none;padding:4px 8px;background:#0b172d;border-radius:7px;">1. Умный урок (1 сет) →</a>' +
      '<a href="memory_palace_999.html" style="color:#e2e8f0;text-decoration:none;padding:4px 8px;background:#0b172d;border-radius:7px;">2. Дворец Памяти (1 раунд) →</a>' +
      '<a href="duel_arena_999.html" style="color:#e2e8f0;text-decoration:none;padding:4px 8px;background:#0b172d;border-radius:7px;">3. Дуэль 1v1 по коду с другом →</a>' +
      '</div>' +
      '<div style="font-size:11.5px;color:#fde047;font-weight:700;">🎯 Фокус дня: Логика и Скорость (Gf + Gs)</div>';

    var right = document.createElement("div");
    right.setAttribute("style", "background:#091022;border:1px solid #334155;border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;");
    right.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:11.5px;font-weight:800;color:#fde047;">📊 4 ВЕКТОРА ИНТЕЛЛЕКТА</span><span style="font-size:11px;color:#34d399;font-weight:700;">LIVE</span></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;">' +
      '<div style="background:#040a17;padding:6px 9px;border-radius:8px;border:1px solid #1e293b;"><span style="color:#94a3b8;">Gf • Логика:</span> <b style="color:#38bdf8;">' + v4.gf + '%</b></div>' +
      '<div style="background:#040a17;padding:6px 9px;border-radius:8px;border:1px solid #1e293b;"><span style="color:#94a3b8;">Gs • Скорость:</span> <b style="color:#fb7185;">' + v4.gs + '%</b></div>' +
      '<div style="background:#040a17;padding:6px 9px;border-radius:8px;border:1px solid #1e293b;"><span style="color:#94a3b8;">Gwm • Память:</span> <b style="color:#34d399;">' + v4.gwm + '%</b></div>' +
      '<div style="background:#040a17;padding:6px 9px;border-radius:8px;border:1px solid #1e293b;"><span style="color:#94a3b8;">Gc • Синтез:</span> <b style="color:#c084fc;">' + v4.gc + '%</b></div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#cbd5e1;"><span>⏱️ Фокус-сессия: 90 мин</span><a href="brilliant_lab_999.html" style="color:#38bdf8;text-decoration:none;font-weight:800;">Тренировать →</a></div>';

    hub.appendChild(left);
    hub.appendChild(right);
    searchWrap.insertAdjacentElement("afterend", hub);
  }
  setTimeout(rebuildCenter, 120);
  setTimeout(rebuildCenter, 550);
})();
(function(){
  function finalPolish939(){
    var hub = document.getElementById("clean-hub-938");
    if(hub){
      hub.querySelectorAll(".m99-tag").forEach(function(e){ e.remove(); });
    }
    var rp = Number(localStorage.getItem("omega_earned_rp") || 0);
    var cl = JSON.parse(localStorage.getItem("omega_road_cleared_928") || "[]").length;
    var srs = JSON.parse(localStorage.getItem("omega_srs_queue_897") || "[]").filter(function(x){ return x.due <= Date.now() && x.st < 5; }).length;
    document.querySelectorAll("div,span").forEach(function(el){
      if(el.children.length <= 2 && el.offsetHeight < 42){
        var t = (el.innerText || "").trim();
        if(t.indexOf("ANTICHRIST") !== -1) el.innerText = "1. Личный рейтинг • " + rp + " RP";
        if(t.indexOf("ShadowMind") !== -1) el.innerText = "2. Пройдено уровней Карты • " + cl + " / 6";
        if(t.indexOf("Vector99") !== -1) el.innerText = "3. Эббингауз к повтору • " + srs;
      }
    });
  }
  setTimeout(finalPolish939, 180);
  setTimeout(finalPolish939, 750);
})();