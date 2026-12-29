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
const descriptions=['','Escriviu consignes que l’alumnat pugui seguir sense ajuda.','Trieu la lletra, els colors i les imatges segons què vulgueu explicar.','Agrupeu les dades i les preguntes que cal consultar alhora.','Feu que l’alumnat sàpiga com avançar o corregir una resposta.','Presenteu les mesures de manera que es puguin comparar.']
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,'')
lessons.sort((a,b)=>a[1]-b[1])
let saved=new Set(),only=false,current,items=[]
try{saved=new Set(JSON.parse(localStorage.aula||'[]'))}catch{}
document.querySelectorAll('[data-icon]').forEach(x=>x.insertAdjacentHTML('afterbegin',icon(x.dataset.icon)))
topic.innerHTML=topics.map(t=>'<option>'+t+'</option>').join('')
$('about').onclick=()=>document.querySelector('dialog[aria-labelledby=info]').showModal()
function menuState(open){
 if(open&&document.body.classList.contains('catalog'))return
 document.body.classList.toggle('show',open)
 $('open').setAttribute('aria-expanded',open)
 $('open').innerHTML=icon(open?'X':'Menu')+(open?'Tanqueu':'Índex')
 if(open)q.focus()
}
$('open').onclick=()=>{menuState(!document.body.classList.contains('show'));if(!document.body.classList.contains('show'))reader.querySelector('h1')?.focus()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('show')&&!document.querySelector('dialog[open]')&&!q.value){menuState(false);$('open').focus()}})
function address(push){
 const u=new URL(location.href)
 u.search=''
 if(current)u.searchParams.set('consell',current)
 if(topic.selectedIndex)u.searchParams.set('tema',topic.value)
 const term=q.value.trim()
 if(term&&[...topics,...lessons.map(l=>l[2])].some(x=>clean(x)===clean(term)))u.searchParams.set('q',term)
 if(only)u.searchParams.set('desats','1')
 try{history[push?'pushState':'replaceState']({search:q.value},'',u)}catch{}
}
function restore(){
 const p=new URLSearchParams(location.search)
 q.value=history.state?.search??p.get('q')??''
 topic.selectedIndex=Math.max(0,topics.indexOf(p.get('tema')))
 only=p.has('desats')
 current=p.get('consell')
 if(current&&!topic.selectedIndex&&!q.value&&!only)topic.selectedIndex=Number(lessons.find(x=>x[0]===current)?.[1]||0)
 menuState(false)
 reload()
}
function reload(push=false){
 const words=clean(q.value).trim().split(/\s+/)
 items=lessons.filter(([id,t,name,desc])=>(!only||saved.has(id))&&(!topic.selectedIndex||topic.selectedIndex==t)&&words.every(w=>clean([name,desc,topics[t]].join(' ')).includes(w)))
 if(!items.some(x=>x[0]===current))current=null
 const home=!current&&!topic.selectedIndex&&!only&&!q.value.trim()
 $('index').setAttribute('role',current?'complementary':'main')
 reader.setAttribute('role',current?'main':'presentation')
 $('matches').textContent=!current&&!home?items.length+(items.length===1?' consell':' consells'):''
 document.body.classList.toggle('catalog',!current)
 document.body.classList.toggle('categories',home)
 $('catalogTitle').textContent=home?'62 consells per categories':only?'Consells desats':topic.selectedIndex?topic.value:'Resultats de la cerca'
 $('backTopics').hidden=home
 topic.hidden=home
 const section=topic.selectedIndex
 document.body.dataset.section=section
 $('catalogTitle').innerHTML=(section&&!only?icon(category[section]):'')+$('catalogTitle').textContent
 $('summary').hidden=only||!!q.value.trim()
 $('summary').textContent=home?'Trieu quin aspecte del material voleu revisar.':descriptions[section]
 $('saved').setAttribute('aria-pressed',only)
 listBox.innerHTML=home?topics.slice(1).map((name,k)=>{
  const i=k+1,count=lessons.filter(x=>+x[1]===i).length
  return '<button data-category="'+i+'">'+icon(category[i])+'<span><strong>'+name+'</strong><span>'+descriptions[i]+'</span></span><small>'+count+' consells</small>'+icon("ChevronRight")+'</button>'
 }).join(""):topics.map((topic,i)=>{
  const group=items.filter(x=>+x[1]===i)
  if(!group.length)return ''
  return (current||!$('topic').selectedIndex||only?'<h2>'+icon(category[i])+topic+'</h2>':'')+group.map(([id,t,name])=>{
    const [glyph]=lessonMeta[id]
    return '<button data-id="'+id+'" data-section="'+t+'">'+icon(glyph)+'<span>'+name+'</span>'+(current?'':icon('ChevronRight'))+'</button>'
  }).join('')
 }).join('')||empty()
 if(current)show()
 else{reader.innerHTML='';document.title=$('catalogTitle').textContent+' | Disseny d’aula'}
 address(push)
}
function empty(){
 return '<div class="empty"><h2>'+(only&&!saved.size?'Encara no teniu consells desats':'No s’ha trobat cap consell')+'</h2><p>'+(only&&!saved.size?'Obriu un consell i premeu "Deseu" per trobar-lo aquí.':'Cerqueu una altra paraula o traieu els filtres.')+'</p><button class="primary" data-reset>Torneu a les categories</button></div>'
}
function choose(id){
 current=id
 menuState(false)
 reload(true)
 reader.querySelector('h1')?.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function updateSave(){
 const on=saved.has(current)
 $('save').setAttribute('aria-pressed',on)
 $('save').innerHTML=icon('Bookmark')+(on?'Desat':'Deseu')
 $('save').setAttribute('aria-label',on?'Traieu dels desats':'Deseu el consell')
 $('save').title=on?'Traieu dels desats':'Deseu el consell'
}
function samples(){
 $('pair').innerHTML=[false,true].map(g=>`<figure aria-labelledby="sample${+g}" class="${g?'good':'bad'}">
 <figcaption id="sample${+g}">${icon(g?'CircleCheck':'CircleX')}${g?'Millor així':'Eviteu-ho'}</figcaption>
 <div class="stage"><div class="mock ex${current}">${demo(current,g)}</div></div>
 <p>${items.find(x=>x[0]===current)[g?5:4]}</p></figure>`).join('')
 document.querySelectorAll('#pair .mock').forEach((m,i)=>practice(m,current,!!i))
 watchExamples()
}
const contextIA={course:'',subject:'',goal:''}
function preparePrompt(id,template){
 const box=$('promptOptions')
 const controls=[...box.querySelectorAll('input,select')]
 function compose(){
  const {course,subject,goal}=contextIA
  const lines=[template.replace('{curs}',course||tasks[id][0])]
  if(subject.trim())lines.push('El tema que treballarem és "'+subject.trim()+'".')
  if(goal.trim())lines.push('L’objectiu d’aprenentatge és "'+goal.trim()+'".')
  lines.push(subject.trim()?'Escriviu el material en català.':'Escriviu el material en català. Si falta el tema, demaneu-me’l abans de començar.')
  $('request').textContent=lines.join(' ')
 }
 for(const field of controls){
  field.value=contextIA[field.name]
  field.oninput=()=>{contextIA[field.name]=field.value;compose()}
 }
 $('resetPrompt').onclick=()=>{
  for(const field of controls)contextIA[field.name]=field.value=''
  compose()
  controls[0].focus()
 }
 compose()
}
function show(){
 listBox.querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-current',b.dataset.id===current))
 const active=listBox.querySelector('[aria-current=true]')
 if(active&&active.offsetWidth)active.scrollIntoView({block:'nearest'})
 reader.scrollTop=0
 if(!current){reader.innerHTML=empty();document.title='Disseny d’aula';return}
 const idx=items.findIndex(x=>x[0]===current)
 const [id,t,name,desc,,,template]=items[idx]
 document.title=name+' | Disseny d’aula'
 reader.innerHTML=`<article>
 <div class="top"><button class="return" data-section="${t}" data-category="${t}">${icon('ArrowLeft')}${icon(category[t])}Torneu a ${topics[t]}</button><button id="save"></button></div>
 <h1 tabindex="-1">${name}</h1>
 <p class="intro">${desc}</p>
 <section class="prompt"><div><h2>Indicació per a la IA</h2><details id="promptOptions"><summary>Personalitzeu el curs, el tema i l’objectiu</summary>
 <div class="promptFields">
 <label>Curs<select name="course"><option value="">Curs proposat (${tasks[id][0]})</option>${['1r','2n','3r','4t','5è','6è'].map(year=>'<option>'+year+' de primària</option>').join('')}</select></label>
 <label>Tema<input name="subject" maxlength="160" autocomplete="off"></label>
 <label>Objectiu d’aprenentatge<input name="goal" maxlength="320" autocomplete="off"></label>
 </div><button id="resetPrompt">Restabliu la proposta inicial</button>
 </details><p id="request"></p></div><button id="copy" class="primary">${icon('Copy')}Copieu</button></section>
 <div id="status" role="status"></div>

 <details class="tryDesign"><summary>Proveu el consell en una activitat de primària</summary>
 <div class="challenge"><strong>${tasks[id][0]}, ${tasks[id][1]}</strong><p>${tasks[id][2]}</p></div>
 <div class="guides"><button id="again">${icon("RefreshCw")}Reinicieu les dues versions</button><button id="trace" aria-pressed="false">${icon("Focus")}Mostreu les guies</button></div>
 <div id="pair"></div>

 ${credit(id)}
 </details>
 <footer><span>${id.startsWith("D")?extraSource(id):`Font: <a href="https://x.com/gkurttech/">@gkurttech</a>, part ${id[0]}, consell ${parseInt(id[1],16)}`}</span>
 <div>${idx?'<button data-id="'+items[idx-1][0]+'">'+icon('ChevronLeft')+'Anterior</button>':''}
 ${idx<items.length-1?'<button data-id="'+items[idx+1][0]+'">Següent'+icon('ChevronRight')+'</button>':''}</div></footer></article>`
 preparePrompt(id,template)
 samples()

 updateSave()
 $('save').onclick=()=>{
 if(saved.has(id))saved.delete(id);else saved.add(id)
 try{localStorage.aula=JSON.stringify([...saved])}catch{$('status').textContent='El navegador només conservarà els desats durant aquesta sessió.'}
 if(only){current=null;reload();$('saved').focus()}else updateSave()
 }
 $('copy').onclick=async e=>{
 const b=e.currentTarget,txt=$('request')
 try{await navigator.clipboard.writeText(txt.textContent)}
 catch{getSelection().selectAllChildren(txt);if(!document.execCommand('copy')){$('status').textContent='Copieu el text seleccionat amb el menú del dispositiu.';return}getSelection().removeAllRanges()}
 b.innerHTML=icon('Check')+'Copiat'
 setTimeout(()=>b.innerHTML=icon('Copy')+'Copieu',2000)
 }
 $('again').onclick=()=>{samples();$('status').textContent=''}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.id)choose(b.dataset.id)
 if(b.dataset.category){
  q.value="";only=false;menuState(false)
  topic.selectedIndex=+b.dataset.category
  current=null
  reload(true)
  $('catalogTitle').focus()
  window.scrollTo(0,0)
 }
 if(b.hasAttribute('data-reset')||b.id==='backTopics'){q.value='';topic.selectedIndex=0;only=false;current=null;menuState(false);reload(true);$('catalogTitle').focus();window.scrollTo(0,0)}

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
 m.querySelector('.art').outerHTML=mapLayers(states);trace()
}
reader.onchange=e=>{
 if(!e.target.closest('.mock'))return
 if(current==='2A')return renderMap(e.target.closest('.mock'))
 if(current!=='53')return
 const m=e.target.closest('.mock'),v=e.target.value
 m.querySelectorAll('.row').forEach(r=>r.hidden=!!v&&!r.textContent.includes(v))
 if(m.closest('.good'))m.querySelector('.url span').textContent='materials.example/'+(v?'?habitat='+v:'')
 m.parentElement.querySelector(':scope > [role=status]').textContent=''
}
q.oninput=()=>{current=null;menuState(false);reload()}
topic.onchange=()=>{current=null;menuState(false);reload(true);if(topic.hidden)$('catalogTitle').focus()}
$('saved').onclick=()=>{only=!only;current=null;menuState(false);reload(true)}
window.onpopstate=restore
restore()
