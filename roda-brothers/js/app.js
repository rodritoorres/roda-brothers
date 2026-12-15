// Idioma (gallego por defecto) y menú móvil
(function(){
  var h=document.documentElement;
  function setLang(l){
    h.setAttribute('data-lang',l); h.setAttribute('lang',l);
    try{localStorage.setItem('rb-lang',l)}catch(e){}
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l)});
  }
  var g='gl'; try{g=localStorage.getItem('rb-lang')||'gl'}catch(e){}
  setLang(g);
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l)})});
  var bg=document.querySelector('.burger'),nav=document.querySelector('.nav');
  if(bg){bg.addEventListener('click',function(){nav.classList.toggle('open')})}
})();
