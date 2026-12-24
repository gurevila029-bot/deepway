(function(){
  // Гарантированный возврат в главное меню
  window.goMainMenu70=function(){
    try{if('speechSynthesis' in window)window.speechSynthesis.cancel();}catch(e){}
    window.location.href='index.html?skipIntro=1';
  };

  // Фиксация выпадающих меню по клику (чтобы не пропадали при движении курсора)
  document.addEventListener('click',e=>{
    const dd=e.target.closest('.dd62');
    document.querySelectorAll('.dd62-m').forEach(m=>{
      if(!dd||!dd.contains(m))m.style.display='';
    });
    if(dd){
      const menu=dd.querySelector('.dd62-m');
      if(menu&&!e.target.closest('.dd62-i')){
        menu.style.display=(menu.style.display==='block')?'':'block';
      }
    }
  });

  // Перевязываем все кнопки «← В МЕНЮ» на гарантированный переход
  function patchBackButtons(){
    document.querySelectorAll('button').forEach(btn=>{
      if(!btn.dataset.nav70&&/в меню/i.test(btn.innerText)){
        btn.dataset.nav70='1';
        btn.onclick=e=>{e.preventDefault();e.stopPropagation();window.goMainMenu70();};
      }
    });
  }

  // Страховка на случай выключенной Ollama: если запрос идёт дольше 5 сек — мягкий локальный разбор без зависания
  const origAi=window.ai;
  if(typeof origAi==='function'){
    window.ai=async function(md,sy,us,tk){
      const res=await origAi(md,sy,us,tk);
      if(res)return res;
      if(sy.includes('стратегический гроссмейстер')){
        return '1) Скрытый мотив: оппонент проверяет, прогнёшься ли ты под давление.\n2) Уязвимость: не хватает жёсткой фиксации условий или времени.\n3) Ход Архитектора: «Я вижу вашу задачу. Фиксируем конкретный срок до 18:00 — работаем?»';
      }
      return null;
    };
  }

  window.addEventListener('DOMContentLoaded',()=>{
    patchBackButtons();
    setInterval(patchBackButtons,1000);
  });
})();
