(function(){
  var a=document.getElementById('bgm');
  if(!a) return;
  a.volume=0.6;
  var events=['click','touchstart','keydown','scroll','pointerdown'];
  function start(){
    a.play().then(function(){
      events.forEach(function(e){document.removeEventListener(e,start,true)});
    }).catch(function(){});
  }
  events.forEach(function(e){document.addEventListener(e,start,true)});
  a.play().catch(function(){});
  document.addEventListener('visibilitychange',function(){
    if(!document.hidden && a.paused) a.play().catch(function(){});
  });
  a.addEventListener('ended',function(){a.currentTime=0;a.play()});
})();
