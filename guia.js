const credits={
 '31':['Mike Petrucci','mikepetrucci','https://unsplash.com/photos/full-moon-photography-uIf6H1or1nE'],
 '17':['Luca Bravo','lucabravo','https://unsplash.com/photos/brown-house-near-body-of-water-zAjdgNXsMeg']
}
credits['4A']=credits['17']
function credit(id){
 if(!credits[id])return ''
 const [author,profile,url]=credits[id]
 return '<p class="credit">Fotografia de <a href="https://unsplash.com/@'+profile+'">'+author+'</a> a <a href="'+url+'">Unsplash</a> (<a href="https://unsplash.com/license">llicència Unsplash</a>).</p>'
}
const $=id=>document.getElementById(id)
const reader=$('reader'),listBox=$('list'),q=$('q'),topic=$('topic')

const category=['','Type','Palette','PanelsTopLeft','MousePointer2','ChartColumn']
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,'')
lessons.sort((a,b)=>a[1]-b[1])
let saved=new Set(),only=false,current,items=[],alt=false
try{saved=new Set(JSON.parse(localStorage.aula||'[]'))}catch{}
document.querySelectorAll('[data-icon]').forEach(x=>x.insertAdjacentHTML('afterbegin',icon(x.dataset.icon)))
topic.innerHTML=topics.map(t=>'<option>'+t+'</option>').join('')
$('about').onclick=()=>document.querySelector('dialog').showModal()
function menuState(open){
 document.body.classList.toggle('show',open)
 $('open').setAttribute('aria-expanded',open)
 $('open').innerHTML=icon(open?'X':'Menu')+(open?'Tanqueu':'Índex')
 if(open){q.focus();listBox.querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'})}
}
$('open').onclick=()=>menuState(!document.body.classList.contains('show'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('show')&&!document.querySelector('dialog').open&&!q.value){menuState(false);$('open').focus()}})
function address(push){
 const u=new URL(location.href)
 u.search=''
 if(current)u.searchParams.set('consell',current)
 if(topic.selectedIndex)u.searchParams.set('tema',topic.value)
 if(q.value)u.searchParams.set('q',q.value)
 if(only)u.searchParams.set('desats','1')
 try{history[push?'pushState':'replaceState']({},'',u)}catch{}
}
function restore(){
 const p=new URLSearchParams(location.search)
 q.value=p.get('q')||''
 topic.selectedIndex=Math.max(0,topics.indexOf(p.get('tema')))
 only=p.has('desats')
 current=p.get('consell')
 reload()
}
function reload(){
 const words=clean(q.value).trim().split(/\s+/)
 items=lessons.filter(([id,t,...texts])=>(!only||saved.has(id))&&(!topic.selectedIndex||topic.selectedIndex==t)&&words.every(w=>clean([...texts,topics[t]].join(' ')).includes(w)))
 if(!items.some(x=>x[0]===current))current=items[0]?.[0]
 $('saved').setAttribute('aria-pressed',only)
 listBox.innerHTML=topics.map((topic,i)=>{
  const group=items.filter(x=>+x[1]===i)
  if(!group.length)return ''
  return '<h2>'+icon(category[i])+topic+'</h2>'+group.map(([id,t,name])=>'<button data-id="'+id+'">'+name+'</button>').join('')
 }).join('')||empty()
 show()
 address()
}
function empty(){
 return '<div class="empty"><h2>'+(only&&!saved.size?'Encara no teniu consells desats':'Cap consell coincideix amb la cerca')+'</h2><p>'+(only&&!saved.size?'Premeu «Deseu» al consell que vulgueu recuperar més endavant.':'Proveu una altra paraula o traieu els filtres.')+'</p><button class="primary" data-reset>Mostreu tots els consells</button></div>'
}
function choose(id){
 current=id
 menuState(false)
 show()
 address(true)
 reader.querySelector('h1')?.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function updateSave(){
 const on=saved.has(current)
 $('save').setAttribute('aria-pressed',on)
 $('save').innerHTML=icon('Bookmark')+(on?'Desat':'Deseu')
 $('save').title=on?'Traieu dels desats':'Deseu el consell'
}
function samples(){
 $('pair').innerHTML=[false,true].map(g=>`<figure class="${g?'good':'bad'}">
 <figcaption>${icon(g?'CircleCheck':'CircleX')}${g?'Millor així':'Eviteu-ho'}</figcaption>
 <div class="stage"><div class="mock ex${current}">${demo(current,g,alt)}</div></div>
 <p>${items.find(x=>x[0]===current)[g?5:4]}</p></figure>`).join('')
}
function show(){
 alt=false
 listBox.querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-current',b.dataset.id===current))
 const active=listBox.querySelector('[aria-current=true]')
 if(active&&active.offsetWidth)active.scrollIntoView({block:'nearest'})
 reader.scrollTop=0
 if(!current){reader.innerHTML=empty();document.title='Disseny d’aula';return}
 const idx=items.findIndex(x=>x[0]===current)
 const [id,t,name,desc,,,prompt]=items[idx]
 document.title=name+' – Disseny d’aula'
 reader.innerHTML=`<article>
 <div class="top"><h1 tabindex="-1">${name}</h1><button id="save"></button></div>
 <p class="intro">${desc}</p>
 <div id="pair"></div>
 ${changes[id]?'<button id="again">'+icon('RefreshCw')+changes[id]+'</button>':''}
 ${credit(id)}
 <section class="prompt"><div><h2>Indicació per a la IA</h2><p id="request">Cal revisar el material amb aquests criteris. ${prompt}</p></div><button id="copy" class="primary">${icon('Copy')}Copieu</button></section>
 <div id="status" role="status"></div>
 <footer><span>Font: <a href="https://x.com/gkurttech/">@gkurttech</a>, part ${id[0]}, consell ${parseInt(id[1],16)}</span>
 <div>${idx?'<button data-id="'+items[idx-1][0]+'">'+icon('ChevronLeft')+'Anterior</button>':''}
 ${idx<items.length-1?'<button data-id="'+items[idx+1][0]+'">Següent'+icon('ChevronRight')+'</button>':''}</div></footer></article>`
 samples()
 updateSave()
 $('save').onclick=()=>{
 if(saved.has(id))saved.delete(id);else saved.add(id)
 try{localStorage.aula=JSON.stringify([...saved])}catch{$('status').textContent='El navegador només conservarà els desats durant aquesta sessió.'}
 if(only)reload();else updateSave()
 }
 $('copy').onclick=async e=>{
 const b=e.currentTarget,txt=$('request')
 try{await navigator.clipboard.writeText(txt.textContent)}
 catch{getSelection().selectAllChildren(txt);if(!document.execCommand('copy')){$('status').textContent='Copieu el text seleccionat amb el menú del dispositiu.';return}getSelection().removeAllRanges()}
 b.innerHTML=icon('Check')+'Copiat'
 setTimeout(()=>b.innerHTML=icon('Copy')+'Copieu',2000)
 }
 if($('again'))$('again').onclick=()=>{alt=!alt;samples()}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.id)choose(b.dataset.id)
 if(b.hasAttribute('data-reset')){q.value='';topic.selectedIndex=0;only=false;reload()}
 if(b.dataset.read!==undefined)b.closest('.mock').querySelector('[role=status]').textContent='Heu obert «'+books[b.dataset.read]+'».'
 if(b.getAttribute('role')==='switch'){
 const on=b.getAttribute('aria-checked')!=='true'
 b.setAttribute('aria-checked',on)
 if(current==='42'){
  b.closest('.mock').querySelector('.hint').hidden=!on
  if(b.closest('.bad'))b.closest('.mock').querySelector('[role=status]').textContent=on?'Heu activat la pista.':'Heu desactivat la pista.'
 }
 if(current==='2A')renderMap(b.closest('.mock'))
 }
})
function renderMap(m){
 const states=[...m.querySelectorAll('button,input,select')].map(e=>e.tagName==='SELECT'?e.value==='Sí':e.tagName==='INPUT'?e.checked:e.getAttribute('aria-checked')==='true')
 m.querySelector('.art').outerHTML=mapLayers(states)
}
reader.onchange=e=>{
 if(current==='2A')return renderMap(e.target.closest('.mock'))
 if(current!=='53')return
 const m=e.target.closest('.mock'),v=e.target.value
 m.querySelectorAll('.row').forEach(r=>r.hidden=!!v&&!r.textContent.includes(v))
 if(m.closest('.good'))m.querySelector('.url span').textContent='materials.example/'+(v?'?habitat='+v:'')
}
q.oninput=topic.onchange=()=>{current=null;reload()}
$('saved').onclick=()=>{only=!only;reload()}
window.onpopstate=restore
restore()
