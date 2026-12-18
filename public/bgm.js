(function(){
  var a=document.getElementById('bgm');
  if(!a) return;
  a.volume=0.6;
  var ev=['pointerup','click','touchend','keydown'];
  var btn=document.createElement('button');
  btn.textContent='🎵 Putar lagu';
  btn.style.position='fixed';
  btn.style.bottom='16px';
  btn.style.right='16px';
  btn.style.zIndex='99999';
  btn.style.padding='10px 16px';
  btn.style.border='0';
  btn.style.borderRadius='999px';
  btn.style.background='rgba(0,0,0,.6)';
  btn.style.color='#fff';
  btn.style.fontSize='14px';
  btn.style.cursor='pointer';
  function off(){
    ev.forEach(function(e){document.removeEventListener(e,go,true)});
    if(btn.parentNode) btn.parentNode.removeChild(btn);
  }
  function go(){ a.play().then(off).catch(function(){}); }
  ev.forEach(function(e){document.addEventListener(e,go,true)});
  btn.addEventListener('click',function(e){e.stopPropagation();go();});
  a.addEventListener('playing',off);
  document.body.appendChild(btn);
  a.addEventListener('ended',function(){a.currentTime=0;a.play();});
  document.addEventListener('visibilitychange',function(){
    if(!document.hidden && !a.paused===false && btn.parentNode===null) a.play().catch(function(){});
  });
})();
