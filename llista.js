const find=s=>document.querySelector(s)
const groups=[...document.querySelectorAll('.groups details')]
const inputs=[...document.querySelectorAll('.rating')]
const filter=find('#filter'),copy=find('#pending'),reset=find('#restart')
const key='aula.valoracions69'
let legacy=new Set(),timer
find('#unfilter').onclick=()=>{filter.value='all';update();groups[0].open=true;filter.focus()}
function restore(){
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'null')
  if(saved)legacy=new Set(saved.legacy)
  else{
   const previous=['P0','P1','P2','P3','P4','P5','P6','D1','D2','D3','D4','D5','D6','D7','D8','D9','DA','DB','DC']
   legacy=new Set(JSON.parse(localStorage.revisio69||'null')||previous.filter((id,i)=>JSON.parse(localStorage.revisio19||'[]')[i]))
  }
  inputs.forEach(c=>c.dataset.value=saved?.values[c.dataset.key]||'')
 }catch{}
 update()
}
function save(){
 const values=Object.fromEntries(inputs.map(c=>[c.dataset.key,c.dataset.value]))
 try{localStorage.setItem(key,JSON.stringify({values,legacy:[...legacy]}))}
 catch{find('#notice').textContent='Aquest navegador no permet desar les valoracions.'}
}
const states=[
 ['yes','Es compleixen'],['no','No es compleixen'],['na','No s’apliquen'],['','Sense valorar']
]
const formatter=new Intl.NumberFormat('ca-ES',{maximumFractionDigits:1})
function percentage({yes,no}){
 return yes+no?formatter.format(100*yes/(yes+no))+' %':'Sense dades'
}
function tally(container,items){
 if(!container.children.length){
  for(const [state,label] of states){
   const item=document.createElement('span')
   item.dataset.kind=state
   const icon=state?inputs[0].querySelector('button[value="'+state+'"] svg').cloneNode(true):inputs[0].querySelector('svg').cloneNode(true)
   if(!state)icon.querySelectorAll('path').forEach(path=>path.remove())
   item.append(icon,label,document.createElement('b'))
   container.append(item)
  }
 }
 const counts={yes:0,no:0,na:0,'':0}
 for(const item of items)counts[item.dataset.value]++
 for(const node of container.children){
  const value=String(counts[node.dataset.kind])
  if(node.lastChild.textContent!==value)node.lastChild.textContent=value
 }
 return counts
}
for(const block of groups){
 const strip=document.createElement('span')
 strip.className='counts'
 block.querySelector('summary').append(strip)
}
function update(){
 const counts=tally(find('#count'),inputs)
 const reviewed=inputs.length-counts['']
 find('.tracker .percent').textContent=percentage(counts)
 find('progress').value=reviewed
 find('#total').textContent=reviewed+' de '+inputs.length+' criteris valorats'
 find('#legacy').hidden=!legacy.size
 find('#manual').hidden=true
 find('#manual').value=''
 copy.disabled=!counts.no
 reset.disabled=!reviewed&&!legacy.size
 clearTimeout(timer)
 copy.lastChild.textContent='Copia els pendents'
 for(const block of groups){
  const boxes=[...block.querySelectorAll('.rating')]
  const totals=tally(block.querySelector('.counts'),boxes)
  block.querySelector('.percent').textContent=percentage(totals)
  block.querySelector('small').textContent=(boxes.length-totals[''])+' de '+boxes.length+' valorats'
  block.hidden=filter.value!=='all'&&!boxes.some(c=>c.dataset.value===filter.value)
  boxes.forEach(c=>{
   for(const button of c.children)button.setAttribute('aria-pressed',String(button.value===c.dataset.value))
   c.closest('.criterion').hidden=filter.value!=='all'&&filter.value!==c.dataset.value
   c.previousElementSibling.querySelector('small').hidden=!legacy.has(c.dataset.key)
  })
 }
 find('#done').hidden=groups.some(g=>!g.hidden)
}
inputs.forEach((c,i)=>c.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 c.dataset.value=c.dataset.value===b.value?'':b.value
 legacy.delete(c.dataset.key)
 save()
 update()
 if(c.closest('.criterion').hidden){
  const visible=x=>!x.closest('.criterion').hidden&&x.closest('details').open
  const next=inputs.slice(i+1).find(visible)||inputs.find(visible)||filter
  if(next===filter)filter.focus();else next.querySelector("button").focus()
 }
})
filter.onchange=()=>{update();if(filter.value!=='all')groups.forEach(g=>g.open=!g.hidden)}
reset.onclick=()=>{
 if(!confirm('Si confirmes, s’esborraran totes les valoracions i podràs començar una altra revisió.'))return
 inputs.forEach(c=>c.dataset.value='')
 legacy.clear()
 filter.value='all'
 save()
 update()
 groups[0].open=true
 groups[0].querySelector('summary').focus()
}
copy.onclick=async()=>{
 const parts=groups.map(g=>{
  const rows=[...g.querySelectorAll('.rating')].filter(c=>c.dataset.value==='no').map(c=>'- '+c.previousElementSibling.querySelector('p').textContent)
  return rows.length?g.querySelector('.sectionName').firstChild.textContent+'\n'+rows.join('\n'):''
 }).filter(Boolean)
 if(!parts.length)return
 const text='Revisa el material que t’adjunto. Els criteris següents descriuen com hauria de ser el material. Per a cada criteri pendent, localitza la dificultat i explica com pot afectar l’alumnat. Proposa un canvi concret que mantingui l’objectiu d’aprenentatge.\n\n'+parts.join('\n\n')
 try{await navigator.clipboard.writeText(text)}
 catch{
  const area=find('#manual')
  area.hidden=false
  area.value=text
  area.select()
  if(!document.execCommand('copy')){find('#notice').textContent='Copia el text seleccionat.';return}
  area.hidden=true
  copy.focus()
 }
 copy.lastChild.textContent='Pendents copiats'
 timer=setTimeout(()=>copy.lastChild.textContent='Copia els pendents',1800)
}
restore()
addEventListener('pageshow',e=>{if(e.persisted)restore()})
addEventListener('storage',e=>{if(e.key===key)restore()})

