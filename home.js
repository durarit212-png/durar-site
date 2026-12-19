const topics={"services-consulting": ["تحليل الأعمال والاستشارات", "Business Analysis & Consulting"], "services-projects": ["إدارة المشاريع التقنية", "IT Project Management"], "services-digital": ["التحوّل الرقمي", "Digital Transformation"], "services-erp": ["أنظمة المؤسسات وOdoo", "Enterprise Systems & ERP"], "services-development": ["تطوير البرمجيات المخصّصة", "Custom Software Development"], "services-support": ["الدعم الفني والصيانة", "Technical Support & Maintenance"], "services-partners": ["خدمات الشركاء التقنيين", "Technology Partner Services"], "solutions-crm": ["إدارة علاقات العملاء", "Customer Relationship Management (CRM)"], "solutions-sales": ["إدارة المبيعات", "Sales Management"], "solutions-subscriptions": ["إدارة الاشتراكات", "Subscription Management"], "solutions-inventory": ["إدارة المخزون والمستودعات", "Inventory & Warehouse Management"], "solutions-purchasing": ["إدارة المشتريات", "Purchase Management"], "solutions-finance": ["الإدارة المالية والمحاسبية", "Finance & Accounting"], "solutions-hr": ["إدارة الموارد البشرية", "Human Resources Management"], "solutions-projects": ["إدارة المشاريع", "Project Management"], "solutions-ecommerce": ["التجارة الإلكترونية", "eCommerce"], "solutions-pos": ["نقاط البيع", "Point of Sale"], "solutions-manufacturing": ["التصنيع", "Manufacturing"], "solutions-helpdesk": ["خدمة العملاء والدعم", "Customer Service & Helpdesk"], "solutions-reporting": ["ذكاء الأعمال والتقارير", "Business Intelligence & Reporting"], "solutions-approvals": ["إدارة المستندات والموافقات", "Documents & Approvals"], "solutions-integration": ["تكامل الأنظمة", "Systems Integration"], "industries-telecommunications": ["الاتصالات", "Telecommunications"], "industries-veterinary": ["العيادات البيطرية", "Veterinary clinics"], "industries-trade": ["التجارة وقطع الغيار", "Trade & spare parts"], "industries-insurance": ["التأمين", "Insurance"], "industries-repairs": ["الصيانة والتجزئة", "Repair & retail"], "industries-manufacturing": ["التصنيع", "Manufacturing"]};
'use strict';
const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a;
const $=s=>document.querySelector(s);
document.documentElement.classList.add('enhanced');
const menu=$('#menu'), nav=$('header nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.textContent='×'}})
nav.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();menu.focus()}});
function selected(box, i){const tabs=[...box.querySelectorAll('[data-tab]')].filter(x=>x.closest('#process,#explore,#continuity')===box);const panels=[...box.querySelectorAll('[data-panel]')];tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));panels.forEach((p,j)=>p.hidden=i!==j);box.querySelectorAll('[data-rail]').forEach((p,j)=>p.classList.toggle('chosen',i===j));}
for(const box of [$('#process'),$('#explore'),$('#continuity')]){const tabs=box.querySelectorAll('[data-tab]');tabs.forEach((b,i)=>b.addEventListener('click',()=>selected(box,i)));selected(box,0)}
/* Visible, local-only inventory example on the homepage. */
const homeStock=$('[data-home-stock]');
if(homeStock){
  const sell=homeStock.querySelector('[data-home-sell]'),reset=homeStock.querySelector('[data-home-reset]');
  const balance=homeStock.querySelector('[data-home-balance]'),count=homeStock.querySelector('[data-home-count]'),live=homeStock.querySelector('[data-home-live]');
  let sold=false;
  function setHomeSale(value,announce){
    sold=value;
    homeStock.classList.toggle('sold',sold);
    count.textContent=sold?'24':'25';
    balance.textContent=homeStock.querySelector(sold?'[data-home-after]':'[data-home-before]').textContent;
    homeStock.querySelectorAll('[data-home-state]').forEach(el=>el.hidden=el.dataset.homeState!==(sold?'sold':'start'));
    sell.disabled=sold;
    reset.disabled=!sold;
    if(announce)live.textContent=homeStock.querySelector(sold?'[data-home-sold-ann]':'[data-home-start-ann]').textContent;
  }
  homeStock.querySelector('.home-stock-actions').hidden=false;
  sell.addEventListener('click',()=>{if(!sold){setHomeSale(true,true);reset.focus();}});
  reset.addEventListener('click',()=>{if(sold){setHomeSale(false,true);sell.focus();}});
  setHomeSale(false,false);
}
const services=$('#services'), previews=[...services.querySelectorAll('[data-preview]')],panels=[...services.querySelectorAll('[data-panel]')];
function preview(i){previews.forEach((el,j)=>el.classList.toggle('active',i===j));panels.forEach((el,j)=>el.hidden=i!==j)}
previews.forEach((el,i)=>{el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview(i)});el.addEventListener('focus',()=>preview(i))});preview(0);document.documentElement.classList.add("interactive-ready");
const sections=['home','founderProof','needs','services','explore','industries','work','testimonials','process','theatre','about','contact'];
function currentSection(){if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)return 'contact';return sections.filter(id=>document.getElementById(id).getBoundingClientRect().top<innerHeight*.38).pop()||'home'}
let scheduled=false;
function highlight(){scheduled=false;const id=currentSection();nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(id==='testimonials'?'work':id)));const lang=$('#lang');lang.href=(en?'index.html':'en.html')+location.search+'#'+id}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(highlight)}},{passive:true});highlight();
const video=$('.movie video'),transport=$('.transport'),play=$('.playFilm'),sound=$('.sound'),seek=transport.querySelector('input'),stamp=transport.querySelector('bdi'),cues=[...document.querySelectorAll('[data-start]')];
video.controls=false;transport.hidden=false;video.muted=true;
function sync(){const seconds=video.currentTime||0;seek.value=seconds;stamp.textContent='0:'+String(Math.floor(seconds)).padStart(2,'0')+' / 0:29';let active=cues.filter(el=>Number(el.dataset.start)<=seconds).pop();cues.forEach(el=>el.hidden=el!==active);play.textContent=video.paused?'▶':'❚❚';play.setAttribute('aria-label',video.paused?t('تشغيل الفيلم','Play film'):t('إيقاف مؤقت','Pause film'));sound.textContent=video.muted?t('♫ تشغيل الموسيقى','♫ Music on'):t('كتم الصوت','Mute');sound.setAttribute('aria-pressed',String(!video.muted))}
function playVideo(){video.play().catch(()=>{});sync()}
play.addEventListener('click',()=>video.paused?playVideo():video.pause());sound.addEventListener('click',()=>{video.muted=!video.muted;if(!video.muted)playVideo();sync()});seek.addEventListener('input',()=>video.currentTime=+seek.value);
$('.guide').addEventListener('click',()=>{video.muted=false;playVideo()});
$('.expand').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('.hall').requestFullscreen()}catch{}});
['timeupdate','seeked','play','pause','volumechange'].forEach(ev=>video.addEventListener(ev,sync));sync();
if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)video.pause()},{threshold:0.1}).observe($('.hall'))}
const form=$('#enquiry'),mobile=$('#mobile'),person=$('#person'),message=$('#message');
const topic=topics[new URLSearchParams(location.search).get('topic')],context=Array.isArray(topic)?topic[+en]:'';
if(context){$('#context').hidden=false;$('#context').textContent=t('استفسار عن ','Enquiry about ')+context}
form.addEventListener('input',e=>e.target.setCustomValidity?.(''));
form.addEventListener('submit',e=>{
e.preventDefault();
for(const el of [person,message])if(!el.value.trim()){el.setCustomValidity(t('اكتبوا نصًا في الحقل','Enter text in this field'));el.reportValidity();return}
const number=mobile.value.trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[ ()-]/g,'');
if(!/^\+?\d{7,15}$/.test(number)){mobile.setCustomValidity(t('راجعوا رقم الجوال','Check the mobile number'));mobile.reportValidity();return}
const subject=context||t('استفسار عن مشروع','Project enquiry');
const body=[subject,person.value.trim(),$('#company').value.trim(),number,message.value.trim()].filter(Boolean).join('\n');
if(e.submitter?.value==='email')location.href='mailto:hello@durar.tech?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);else window.open('https://wa.me/96898952634?text='+encodeURIComponent(body),'_blank','noopener,noreferrer');
});

/* Existing deep links remain usable after consolidation. */
const aliases={telecom:'b2b',topvet:'alqimma',sector38:'industries',crm:'explore'};
const legacy=aliases[location.hash.slice(1)];
if(legacy){const target=document.getElementById(legacy);if(target){if(target.tagName==='DETAILS')target.open=true;history.replaceState(null,'','#'+legacy);target.scrollIntoView()}}
