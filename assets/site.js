// Shared interactions for project pages
(function(){
  const nav=document.getElementById('nav'), prog=document.getElementById('progress');
  const orbs=document.querySelectorAll('[data-par]');
  function onScroll(){
    const y=window.scrollY, h=document.documentElement.scrollHeight-window.innerHeight;
    if(prog) prog.style.width=(h>0?(y/h*100):0)+'%';
    if(nav) nav.classList.toggle('scrolled', y>40);
    orbs.forEach(o=>{const s=parseFloat(o.dataset.par); o.style.transform=`translateY(${y*s}px)`;});
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // mobile nav
  const tgl=document.getElementById('navToggle'), links=document.getElementById('navLinks');
  if(tgl&&links&&nav){
    const setMenu=(open)=>{
      links.classList.toggle('open',open);
      nav.classList.toggle('menu-open',open);
      tgl.setAttribute('aria-expanded',open);
      document.body.style.overflow=open?'hidden':'';
    };
    tgl.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
    window.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
  }

  const glow=document.getElementById('glow');
  if(glow){
    if(window.matchMedia('(pointer:fine)').matches){
      window.addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';});
    } else { glow.style.display='none'; }
  }

  const io=new IntersectionObserver((es)=>{
    es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }});
  },{threshold:.14,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
})();
