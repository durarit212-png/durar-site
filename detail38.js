const toc=document.querySelector('.toc'), ar=document.documentElement.lang==='ar'
const bar=document.createElement('div')
bar.className='pick38'
const picker=document.createElement('select')
picker.setAttribute('aria-label',ar?'انتقل إلى قسم':'Jump to section')
picker.add(new Option(ar?'اختاروا قسمًا':'Jump to a section',''))
for(const a of toc.querySelectorAll('a'))picker.add(new Option(a.textContent.slice(2),a.hash))
picker.onchange=()=>{if(picker.value){location.hash=picker.value;document.querySelector(picker.value).scrollIntoView()}}
bar.append(picker)
const contact=document.querySelector('header .outline').cloneNode(true);contact.classList.add('pick-contact');bar.append(contact)
document.querySelector('.cover').after(bar)
function sync38(){
 const a=document.querySelector('.toc a[aria-current=location]')
 picker.value=a?.hash||''
 const activeArticle=a?document.getElementById(a.hash.slice(1)):null
 contact.href=activeArticle?.querySelector('.demo-cta, .next .button')?.href||document.querySelector('header .outline').href
 if(a && toc.clientHeight && (a.offsetTop<toc.scrollTop||a.offsetTop+a.offsetHeight>toc.scrollTop+toc.clientHeight))toc.scrollTop=a.offsetTop-toc.clientHeight/2
}
addEventListener('load',sync38);addEventListener('scroll',sync38,{passive:true});sync38()

// v39-B: the two illustrative experiences; no real records are created.
for(const demo of document.querySelectorAll('.purchase-demo')){
 const choices=[...demo.querySelectorAll('[data-show-flow]')]
 const panels=[...demo.querySelectorAll('[data-flow]')]
 function selectFlow(state){
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.showFlow===state)))
  panels.forEach(p=>p.hidden=p.dataset.flow!==state)
 }
 demo.querySelector('.demo-switch').hidden=false
 choices.forEach(b=>b.addEventListener('click',()=>selectFlow(b.dataset.showFlow)))
 selectFlow('before')
}
for(const demo of document.querySelectorAll('.inventory-demo')){
 const sale=demo.querySelector('[data-try-sale]'),reset=demo.querySelector('[data-reset-sale]')
 const count=demo.querySelector('[data-stock-count]'),balance=demo.querySelector('[data-stock-balance]')
 const live=demo.querySelector('[data-sale-live]')
 function update(sold,announce=false){
  demo.dataset.sold=String(sold)
  count.textContent=sold?'24':'25'
  balance.replaceChildren(...Array.from(demo.querySelector(sold?'[data-balance-sold]':'[data-balance-start]').childNodes,node=>node.cloneNode(true)))
  demo.querySelectorAll('[data-sale-state]').forEach(el=>el.hidden=el.dataset.saleState!==(sold?'sold':'start'))
  sale.disabled=sold; reset.disabled=!sold
  if(announce)live.textContent=demo.querySelector(sold?'[data-announcement-sold]':'[data-announcement-start]').textContent
 }
 demo.querySelector('.sale-actions').hidden=false
 sale.addEventListener('click',()=>{if(!sale.disabled){update(true,true);reset.focus({preventScroll:true})}})
 reset.addEventListener('click',()=>{update(false,true);sale.focus({preventScroll:true})})
 update(false)
}
