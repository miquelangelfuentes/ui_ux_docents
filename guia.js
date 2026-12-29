const icon=n=>icons[n], $=id=>document.getElementById(id)
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.i)))
const dialog=document.querySelector('dialog')
$('about').onclick=()=>dialog.showModal()
$('closeAbout').onclick=()=>dialog.close()
let marks=new Set()
try{marks=new Set(JSON.parse(localStorage.aula||'[]'))}catch{}
const params=new URLSearchParams(location.search)
let topic=topics.indexOf(params.get('tema')), only=params.has('desats')
if(topic<0)topic=0
$('query').value=params.get('q')||''
const symbols=['LayoutGrid','Type','Palette','PanelsTopLeft','MousePointer2','ChartColumn']
const drawings={
mount:'<path fill="#b9ddfa" d="M0 0h150v60H0z"/><path fill="#42786e" d="M0 60 49 5l30 32 23-19 48 42"/>',
moon:'<rect width="150" height="60" rx="8" fill="#19243d"/><circle cx="75" cy="30" r="24" fill="#ffda71"/><circle cx="81" cy="27" r="22" fill="#19243d"/>',
logo:'<path fill="#17846b" d="M46 54 75 4l29 50H86L75 35 64 54Z"/>'}
function demo(s){
return s.replace(/↵/g,"<br>").replace(/~(\w+)~/g,(_,n)=>'<svg viewBox="0 0 150 60" width="130">'+drawings[n]+'</svg>')
.replace(/\[(.*?)\]/g,'<b>$1</b>').replace(/\((.*?)\)/g,'<b class="light">$1</b>').replace(/\{(.*?)\}/g,'<b class="plain">$1</b>').replace(/!(.*?)!/g,'<small class="alert">$1</small>').replace(/@([A-Z]\w*)/g,(_,n)=>icon(n))
.split(/<br>(?![^<]*<\/div>)/).map((l,i)=>l.includes('   ')?'<div class="line"><span>'+l.split('   ').join('</span><span>')+'</span></div>':'<div>'+l+'</div>').join('')
}
function sample(s,ok){return '<div class="sample '+(ok?'good':'bad')+'"><strong>'+icon(ok?'CircleCheck':'CircleX')+(ok?'Millor així':'Evita-ho')+'</strong><div class="paper">'+demo(s)+'</div></div>'}
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function saveIcon(id){return '<button class="save" aria-pressed="'+marks.has(id)+'" aria-label="'+(marks.has(id)?'Treu dels desats':'Desa el consell')+'" data-save="'+id+'">'+icon('Bookmark')+'</button>'}
function draw(update=true){
const q=$('query').value.trim()
if(update){let p=new URLSearchParams()
if(topic)p.set('tema',topics[topic])
if(q)p.set('q',q)
if(only)p.set('desats','1')
try{history.replaceState(null,'',location.pathname+(p.size?'?'+p:''))}catch{}}
$('saved').setAttribute('aria-pressed',only)
$('saved').innerHTML=icon('Bookmark')+'Desats'+(marks.size?' ('+marks.size+')':'')
$('filters').innerHTML=topics.map((t,i)=>'<button aria-pressed="'+(i===topic)+'" data-topic="'+i+'">'+icon(symbols[i])+t+'</button>').join('')
let n=0
$('cards').innerHTML=lessons.map(([id,t,title,desc,a,b],i)=>{
if((only&&!marks.has(id))||(topic&&topic!=t)||!clean([title,desc,a,b,topics[t]].join(' ').replace(/<[^>]*>|@[A-Z]\w+|~\w+~/g,' ')).includes(clean(q)))return ''
n++
return `<article><div class="heading"><span class="num">${String(i+1).padStart(2,'0')}</span><h2>${title}</h2>${saveIcon(id)}</div><p>${desc}</p><div class="pair">${sample(a,false)}${sample(b,true)}</div><details><summary>${icon('MessageSquareText')}Com demanar-ho a la IA ${icon('ChevronDown')}</summary><div class="prompt"><span>Revisa el material que estem creant per a classe. ${title}. ${desc} Conserva el contingut didàctic. Mostra’m la versió revisada i com puc comprovar la millora.</span><button class="copy">${icon('Copy')}Copia</button></div></details><small class="source"><a href="https://x.com/gkurttech/">@gkurttech</a> · Part ${id[0]}, consell ${parseInt(id[1],16)}</small></article>`
}).join('')||'<article><h2>'+(only&&!marks.size?'Encara no has desat cap consell':'Cap coincidència')+'</h2><p>Prem la icona de marcador per desar els consells que vulguis revisar.</p><button id="reset">Mostra tots els consells</button></article>'
$('count').textContent=n+(n===1?' consell':' consells')+(only?(n===1?' desat':' desats'):'')
}
$('filters').onclick=e=>{let b=e.target.closest('button');if(b){topic=+b.dataset.topic;draw();$('filters').children[topic].focus()}}
$('saved').onclick=()=>{only=!only;topic=0;$('query').value='';draw()}
$('query').oninput=()=>draw()
$('cards').onclick=async e=>{
let b=e.target.closest('button');if(!b)return
if(b.id==='reset'){only=false;topic=0;$('query').value='';draw();return}
let id=b.dataset.save
if(id){
marks.has(id)?marks.delete(id):marks.add(id)
try{localStorage.aula=JSON.stringify([...marks])}catch{}
if(only)draw()
else{b.setAttribute('aria-pressed',marks.has(id));b.setAttribute('aria-label',marks.has(id)?'Treu dels desats':'Desa el consell');$('saved').innerHTML=icon('Bookmark')+'Desats'+(marks.size?' ('+marks.size+')':'')}
}else{
let s=b.previousElementSibling
try{await navigator.clipboard.writeText(s.innerText);b.innerHTML=icon('Check')+'Copiat'}catch{getSelection().selectAllChildren(s);b.textContent=document.execCommand('copy')?'Copiat':'Copia manualment'}
}}
draw(false)


