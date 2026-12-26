(function(){
  function lockCards(){
    document.querySelectorAll(".m99-tag").forEach(function(sp){
      var p = (sp.parentElement && sp.parentElement.innerText) || "";
      if(!/Профайлер 15\/15|Хроно-Реактор Речи|Экзокортекс \+ Голос|Симулятор Фейнмана|Дворец Памяти|Арена 17 Мышления/.test(p)) sp.remove();
    });
    var divs = document.querySelectorAll("div");
    for(var i=0; i<divs.length; i++){
      var el = divs[i];
      var tx = el.innerText || "";
      if(tx.indexOf("ПЛАН ДНЯ НА 5 МИНУТ") === 0 && el.offsetHeight > 80 && el.offsetHeight < 350){
        el.style.setProperty("background", "linear-gradient(145deg,#081226,#040814)", "important");
        el.style.setProperty("border", "1.5px solid #1e3a5f", "important");
        el.style.setProperty("border-radius", "16px", "important");
        el.style.setProperty("padding", "14px 18px", "important");
        el.style.setProperty("margin-top", "12px", "important");
      }
      if(tx.indexOf("КОМАНДНЫЙ ЦЕНТР АРХИТЕКТОРА") !== -1 && tx.indexOf("Пробить Ядро") !== -1 && el.offsetHeight > 120 && el.offsetHeight < 420){
        el.style.setProperty("background", "linear-gradient(145deg,#121024,#060814)", "important");
        el.style.setProperty("border", "1.5px solid #854d0d", "important");
        el.style.setProperty("border-radius", "16px", "important");
        el.style.setProperty("padding", "14px 18px", "important");
        el.style.setProperty("margin-top", "12px", "important");
      }
    }
  }
  setInterval(lockCards, 200);
})();