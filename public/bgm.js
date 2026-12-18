(function(){
  var a=new Audio('/lagu.mp3');
  a.loop=true;
  a.volume=0.6;
  a.preload='auto';

  var btn=document.createElement('button');
  btn.textContent='🎵 Putar lagu';
  btn.style.cssText='position:fixed;bottom:16px;right:16px;z-index:99999;padding:10px 16px;border:0;border-radius:999px;background:rgba(0,0,0,.6);color:#fff;font-size:14px;cursor:pointer;';

  var ev=['pointerup','click','touchend','keydown'];
  function off(){
    ev.forEach(function(e){document.removeEventListener(e,go,true)});
    if(btn.parentNode) btn.parentNode.removeChild(btn);
  }
  function go(){ a.play().then(off).catch(function(){}); }

  ev.forEach(function(e){document.addEventListener(e,go,true)});
  btn.addEventListener('click',function(e){e.stopPropagation();go();});

  function add(){ document.body.appendChild(btn); }
  if(document.body) add(); else document.addEventListener('DOMContentLoaded',add);
})();
