(function(){
  var top=document.getElementById('top');
  function s(){top.classList.toggle('scrolled',window.scrollY>10)}
  window.addEventListener('scroll',s,{passive:true});s();
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
