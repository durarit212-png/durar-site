(()=>{const menu=document.getElementById('menu'),nav=document.getElementById('main-nav');if(!menu||!nav)return;document.documentElement.classList.add('nav-enhanced');
function close(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))close();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.textContent='×'}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}});
matchMedia('(min-width:951px)').addEventListener('change',e=>{if(e.matches)close()});
})();